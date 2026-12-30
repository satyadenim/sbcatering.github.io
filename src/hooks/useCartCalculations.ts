import { useMemo } from 'react';
import { dishById } from '@/data/dishes';
import { packageById } from '@/data/packages';
import { optionalServices } from '@/data/services';
import { useCateringStore } from '@/stores/useCateringStore';
import { estimateMenuQuantities } from '@/utils/portions';
import { aggregatePricingLines, calculateLineTotal } from '@/utils/pricing';
import type { Dish, PricingLineSummary } from '@/types/catering';

export function useCartCalculations() {
  const guestCount = useCateringStore((s) => s.guestCount);
  const selectedPackageId = useCateringStore((s) => s.selectedPackageId);
  const packageCustomization = useCateringStore((s) => s.packageCustomization);
  const aLaCarteItems = useCateringStore((s) => s.aLaCarteItems);
  const selectedServiceIds = useCateringStore((s) => s.selectedServiceIds);
  const serviceStyle = useCateringStore((s) => s.eventDraft.serviceStyle);

  return useMemo(() => {
    const selectedPackage = selectedPackageId ? packageById.get(selectedPackageId) ?? null : null;

    // Resolve effective dishes included inside the selected package after customizations
    const effectivePackageDishes: Dish[] = [];
    const customizationNotes: string[] = [];

    if (selectedPackage) {
      const replacementMap = new Map(
        packageCustomization.replacedDishes.map((r) => [r.originalDishId, r.replacementDishId])
      );

      for (const dishId of selectedPackage.includedDishIds) {
        if (packageCustomization.removedDishIds.includes(dishId)) {
          const removed = dishById.get(dishId);
          if (removed) customizationNotes.push(`Removed: ${removed.name}`);
          continue;
        }
        const replacedId = replacementMap.get(dishId);
        if (replacedId) {
          const orig = dishById.get(dishId);
          const next = dishById.get(replacedId);
          if (next) {
            effectivePackageDishes.push(next);
            if (orig) customizationNotes.push(`Swapped: ${orig.name} → ${next.name}`);
          }
          continue;
        }
        const baseDish = dishById.get(dishId);
        if (baseDish) effectivePackageDishes.push(baseDish);
      }

      for (const extraId of packageCustomization.addedDishIds) {
        const extra = dishById.get(extraId);
        if (extra) {
          effectivePackageDishes.push(extra);
          customizationNotes.push(`Added to package: ${extra.name}`);
        }
      }
    }

    const aLaCarteDishes: Array<{ dish: Dish; multiplier: number }> = [];
    for (const item of aLaCarteItems) {
      const dish = dishById.get(item.dishId);
      if (dish) aLaCarteDishes.push({ dish, multiplier: item.quantityMultiplier });
    }

    const selectedServices = optionalServices.filter((s) =>
      selectedServiceIds.includes(s.id)
    );

    // Combine all unique dish instances for course-sharing portion estimation
    const multiplierMap: Record<string, number> = {};
    const combinedDishes: Dish[] = [...effectivePackageDishes];
    for (const { dish, multiplier } of aLaCarteDishes) {
      if (!combinedDishes.some((d) => d.id === dish.id)) {
        combinedDishes.push(dish);
      }
      multiplierMap[dish.id] = multiplier;
    }

    const estimatedQuantities = estimateMenuQuantities(
      combinedDishes,
      guestCount,
      serviceStyle,
      multiplierMap
    );

    // Build pricing lines without ever inventing ₹0 for missing pricing
    const pricingLines: PricingLineSummary[] = [];

    if (selectedPackage) {
      const res = calculateLineTotal(selectedPackage.pricePerGuest, 'guest', guestCount);
      pricingLines.push({
        label: `${selectedPackage.name} (${guestCount} guests)`,
        basis: 'guest',
        unitPrice: selectedPackage.pricePerGuest,
        multiplier: guestCount,
        total: res.total,
        isQuoteOnly: res.isQuoteOnly,
      });
      if (packageCustomization.addedDishIds.length > 0) {
        const count = packageCustomization.addedDishIds.length;
        const extraRes = calculateLineTotal(
          selectedPackage.additionalDishCharge,
          'dish',
          count * guestCount
        );
        pricingLines.push({
          label: `Package add-ons (${count} dish${count === 1 ? '' : 'es'})`,
          basis: 'dish',
          unitPrice: selectedPackage.additionalDishCharge,
          multiplier: count * guestCount,
          total: extraRes.total,
          isQuoteOnly: extraRes.isQuoteOnly,
        });
      }
    }

    for (const { dish, multiplier } of aLaCarteDishes) {
      const qtyObj = estimatedQuantities.find((q) => q.dishId === dish.id);
      const calcMultiplier =
        dish.pricingBasis === 'guest' || dish.pricingBasis === 'plate'
          ? guestCount * multiplier
          : dish.pricingBasis === 'counter' || dish.pricingBasis === 'fixed'
            ? multiplier
            : qtyObj?.quantity ?? multiplier;
      const res = calculateLineTotal(dish.price, dish.pricingBasis, calcMultiplier);
      pricingLines.push({
        label: dish.name,
        basis: dish.pricingBasis,
        unitPrice: dish.price,
        multiplier: calcMultiplier,
        total: res.total,
        isQuoteOnly: res.isQuoteOnly,
      });
    }

    for (const service of selectedServices) {
      const mult =
        service.pricingBasis === 'plate' || service.pricingBasis === 'guest'
          ? guestCount
          : 1;
      const res = calculateLineTotal(service.price, service.pricingBasis, mult);
      pricingLines.push({
        label: service.name,
        basis: service.pricingBasis,
        unitPrice: service.price,
        multiplier: mult,
        total: res.total,
        isQuoteOnly: res.isQuoteOnly,
      });
    }

    const totals = aggregatePricingLines(pricingLines);

    return {
      guestCount,
      serviceStyle,
      selectedPackage,
      effectivePackageDishes,
      customizationNotes,
      aLaCarteDishes,
      selectedServices,
      estimatedQuantities,
      pricingLines,
      totals,
    };
  }, [
    guestCount,
    selectedPackageId,
    packageCustomization,
    aLaCarteItems,
    selectedServiceIds,
    serviceStyle,
  ]);
}
