import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, RefreshCw, SlidersHorizontal, Trash2, Users } from 'lucide-react';
import { cateringPackages } from '@/data/packages';
import { dishById, dishes } from '@/data/dishes';
import { useCateringStore } from '@/stores/useCateringStore';
import { useTranslation } from '@/hooks/useTranslation';
import { OrnamentalHeading } from '@/components/ui/OrnamentalHeading';
import { SmartImage } from '@/components/ui/SmartImage';
import { DietaryBadge } from '@/components/ui/DietaryBadge';
import { formatUnitPrice } from '@/utils/pricing';
import { cn } from '@/utils/cn';
import type { CateringPackage } from '@/types/catering';

export const PackagesPage: React.FC = () => {
  const { t } = useTranslation();
  const guestCount = useCateringStore((s) => s.guestCount);
  const selectedPackageId = useCateringStore((s) => s.selectedPackageId);
  const packageCustomization = useCateringStore((s) => s.packageCustomization);
  const selectPackage = useCateringStore((s) => s.selectPackage);
  const toggleRemovePackageDish = useCateringStore((s) => s.toggleRemovePackageDish);
  const replacePackageDish = useCateringStore((s) => s.replacePackageDish);
  const togglePackageExtraDish = useCateringStore((s) => s.togglePackageExtraDish);
  const resetPackageCustomization = useCateringStore((s) => s.resetPackageCustomization);
  const setCartDrawerOpen = useCateringStore((s) => s.setCartDrawerOpen);

  const [customizingPkg, setCustomizingPkg] = useState<CateringPackage | null>(null);

  const handleOpenCustomize = (pkg: CateringPackage) => {
    if (selectedPackageId !== pkg.id) {
      selectPackage(pkg.id);
    }
    setCustomizingPkg(pkg);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <OrnamentalHeading
        as="h1"
        eyebrow={t.packages.eyebrow}
        title={t.packages.title}
        subtitle={t.packages.subtitle}
      />

      <div className="mt-12 grid gap-7 lg:grid-cols-2">
        {cateringPackages.map((pkg) => {
          const isSelected = selectedPackageId === pkg.id;
          const outOfRange = guestCount < pkg.minGuests || guestCount > pkg.maxGuests;

          return (
            <article
              key={pkg.id}
              className={cn(
                'royal-surface flex flex-col overflow-hidden rounded-xl transition-all duration-300',
                isSelected && 'ring-2 ring-gold/75'
              )}
            >
              <div className="grid sm:grid-cols-5">
                <div className="relative aspect-[4/3] sm:col-span-2 sm:aspect-auto">
                  <SmartImage src={pkg.image} alt={pkg.name} className="h-full w-full" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
                  <span className="absolute left-3 top-3 rounded-lg border border-gold/45 bg-charcoal/85 px-2.5 py-0.5 text-[10px] font-medium text-gold-light">
                    {pkg.dietaryBadge}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-6 sm:col-span-3">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="font-ornament text-sm text-gold">{pkg.tagline}</p>
                      <h2 className="mt-0.5 font-display text-2xl font-semibold text-ivory">
                        {pkg.name}
                      </h2>
                    </div>
                    {isSelected && (
                      <span className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-gold px-2.5 py-1 text-[10px] font-bold uppercase text-charcoal">
                        <Check className="h-3 w-3" /> {t.packages.selectedBadge}
                      </span>
                    )}
                  </div>

                  <p className="mt-2.5 text-sm leading-relaxed text-ivory-muted/80">
                    {pkg.description}
                  </p>

                  <ul className="mt-4 space-y-1.5 text-xs text-ivory-muted/85">
                    {pkg.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-lg bg-gold" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-4 flex flex-wrap items-center gap-3 border-t border-gold/10 pt-3 text-xs">
                    <span className="inline-flex items-center gap-1.5 text-ivory-muted/75">
                      <Users className="h-3.5 w-3.5 text-gold" />
                      {pkg.minGuests}–{pkg.maxGuests.toLocaleString('en-IN')} {t.packages.guestsRange}
                    </span>
                    <span className="font-semibold text-gold-light">
                      {formatUnitPrice(pkg.pricePerGuest, 'guest')}
                    </span>
                  </div>

                  {outOfRange && (
                    <p className="mt-2 text-[11px] text-saffron-warm">
                      Note: Your current guest count ({guestCount}) is outside this package&apos;s
                      typical range ({pkg.minGuests}–{pkg.maxGuests}). Confirm feasibility via
                      WhatsApp.
                    </p>
                  )}

                  <div className="mt-5 flex flex-wrap gap-2.5">
                    <button
                      type="button"
                      onClick={() => {
                        selectPackage(pkg.id);
                        setCartDrawerOpen(true);
                      }}
                      className="btn-royal-gold flex-1 py-2.5 text-xs"
                    >
                      {isSelected ? t.packages.selectedBtn : t.packages.choose}
                    </button>
                    <button
                      type="button"
                      onClick={() => handleOpenCustomize(pkg)}
                      className="btn-royal-outline py-2.5 text-xs"
                    >
                      <SlidersHorizontal className="h-3.5 w-3.5" />
                      {t.packages.customize}
                    </button>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Interactive Package Customization Modal */}
      {customizingPkg && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={`Customize ${customizingPkg.name}`}
          onClick={() => setCustomizingPkg(null)}
        >
          <div
            className="royal-surface max-h-[88vh] w-full max-w-3xl overflow-y-auto rounded-xl p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-gold/15 pb-4">
              <div>
                <p className="font-ornament text-sm uppercase tracking-[0.2em] text-gold">
                  Tailor Package
                </p>
                <h2 className="font-display text-3xl font-semibold text-ivory">
                  {customizingPkg.name}
                </h2>
                <p className="mt-1 text-xs text-ivory-muted/70">
                  {customizingPkg.customizationRules.extraDishNote}
                </p>
              </div>
              <button
                type="button"
                onClick={resetPackageCustomization}
                className="inline-flex items-center gap-1.5 rounded-lg border border-gold/30 px-3 py-1.5 text-xs text-ivory-muted hover:border-gold hover:text-gold"
              >
                <RefreshCw className="h-3.5 w-3.5" />
                Reset
              </button>
            </div>

            <div className="mt-6">
              <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
                Included Dishes (Swap or Remove)
              </h3>
              <div className="mt-3 space-y-2.5">
                {customizingPkg.includedDishIds.map((dishId) => {
                  const dish = dishById.get(dishId);
                  if (!dish) return null;
                  const removed = packageCustomization.removedDishIds.includes(dishId);
                  const replaced = packageCustomization.replacedDishes.find(
                    (r) => r.originalDishId === dishId
                  );
                  const sameCourseOptions = dishes.filter(
                    (d) => d.courseGroup === dish.courseGroup && d.id !== dish.id
                  );

                  return (
                    <div
                      key={dishId}
                      className={cn(
                        'flex flex-col gap-3 rounded-xl border p-3.5 sm:flex-row sm:items-center sm:justify-between',
                        removed
                          ? 'border-ivory/10 bg-charcoal-deep/40 opacity-55'
                          : 'border-gold/15 bg-charcoal-card'
                      )}
                    >
                      <div>
                        <p className={cn('text-sm font-medium text-ivory', removed && 'line-through')}>
                          {dish.name}
                        </p>
                        <div className="mt-1">
                          <DietaryBadge dietary={dish.dietary} compact />
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        {customizingPkg.customizationRules.allowReplaceEligible && (
                          <select
                            aria-label={`Replace ${dish.name}`}
                            value={replaced?.replacementDishId ?? ''}
                            onChange={(e) => replacePackageDish(dishId, e.target.value)}
                            disabled={removed}
                            className="rounded-xl border border-gold/25 bg-charcoal-deep px-3 py-1.5 text-xs text-ivory focus:border-gold focus:outline-none"
                          >
                            <option value="">Keep original</option>
                            {sameCourseOptions.map((alt) => (
                              <option key={alt.id} value={alt.id}>
                                Swap → {alt.name}
                              </option>
                            ))}
                          </select>
                        )}
                        {customizingPkg.customizationRules.allowRemoveEligible && (
                          <button
                            type="button"
                            onClick={() => toggleRemovePackageDish(dishId)}
                            className="inline-flex items-center gap-1 rounded-lg border border-ivory/20 px-3 py-1.5 text-xs text-ivory-muted hover:border-rose-400/60 hover:text-rose-600 dark:hover:text-rose-600 dark:hover:text-rose-300"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                            {removed ? 'Restore' : 'Remove'}
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {customizingPkg.customizationRules.allowAddDishes && (
              <div className="mt-8">
                <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
                  Optional Add-On Starters, Counters & Desserts
                </h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {dishes
                    .filter(
                      (d) =>
                        !customizingPkg.includedDishIds.includes(d.id) &&
                        ['starter', 'chaat-live', 'dessert', 'beverage'].includes(d.courseGroup)
                    )
                    .slice(0, 18)
                    .map((dish) => {
                      const added = packageCustomization.addedDishIds.includes(dish.id);
                      return (
                        <button
                          key={dish.id}
                          type="button"
                          onClick={() => togglePackageExtraDish(dish.id)}
                          className={cn(
                            'rounded-lg border px-3 py-1.5 text-xs transition',
                            added
                              ? 'border-gold bg-gold text-[#101827] dark:text-[#0B1F1B] font-semibold'
                              : 'border-gold/25 bg-charcoal-deep text-ivory-muted hover:border-gold/60'
                          )}
                        >
                          {added ? '✓ ' : '+ '}
                          {dish.name}
                        </button>
                      );
                    })}
                </div>
              </div>
            )}

            <div className="mt-8 flex flex-wrap justify-end gap-3 border-t border-gold/15 pt-5">
              <button
                type="button"
                onClick={() => setCustomizingPkg(null)}
                className="btn-royal-outline py-2.5 text-xs"
              >
                Done Customizing
              </button>
              <Link
                to="/enquiry"
                onClick={() => setCustomizingPkg(null)}
                className="btn-royal-gold py-2.5 text-xs"
              >
                Proceed to WhatsApp Enquiry
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
