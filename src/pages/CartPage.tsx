import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
} from 'lucide-react';
import { useCateringStore } from '@/stores/useCateringStore';
import { useCartCalculations } from '@/hooks/useCartCalculations';
import { useTranslation } from '@/hooks/useTranslation';
import { optionalServices } from '@/data/services';
import { pricingSettings } from '@/config/pricingSettings';
import { OrnamentalHeading } from '@/components/ui/OrnamentalHeading';
import { GuestVolumeMeter } from '@/components/ui/GuestVolumeMeter';
import { DietaryBadge } from '@/components/ui/DietaryBadge';
import { formatUnitPrice } from '@/utils/pricing';
import { cn } from '@/utils/cn';

export const CartPage: React.FC = () => {
  const { t } = useTranslation();
  const setGuestCount = useCateringStore((s) => s.setGuestCount);
  const selectPackage = useCateringStore((s) => s.selectPackage);
  const removeDish = useCateringStore((s) => s.removeDish);
  const updateDishMultiplier = useCateringStore((s) => s.updateDishMultiplier);
  const selectedServiceIds = useCateringStore((s) => s.selectedServiceIds);
  const toggleService = useCateringStore((s) => s.toggleService);
  const clearCart = useCateringStore((s) => s.clearCart);
  const totalCount = useCateringStore((s) => s.getTotalItemCount());

  const calc = useCartCalculations();

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <OrnamentalHeading
        as="h1"
        eyebrow={t.cart.eyebrow}
        title={t.cart.title}
        subtitle={t.cart.subtitle}
      />

      <div className="mt-10">
        <GuestVolumeMeter value={calc.guestCount} onChange={setGuestCount} />
      </div>

      {totalCount === 0 ? (
        <div className="royal-surface mt-8 rounded-xl p-12 text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-lg border border-gold/25 bg-charcoal-soft text-maroon dark:text-gold-light">
            <ShoppingBag className="h-7 w-7" />
          </div>
          <h2 className="mt-4 font-display text-2xl text-ivory">{t.cart.emptyTitle}</h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-ivory-muted/75">{t.cart.emptyDesc}</p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link to="/builder" className="btn-royal-gold">
              {t.nav.builder}
            </Link>
            <Link to="/menu" className="btn-royal-outline">
              {t.nav.menu}
            </Link>
            <Link to="/packages" className="btn-royal-outline">
              {t.nav.packages}
            </Link>
          </div>
        </div>
      ) : (
        <div className="mt-8 grid gap-8 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-8">
            {/* Package */}
            {calc.selectedPackage && (
              <div className="royal-surface rounded-xl p-6">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.22em] text-gold">
                      Selected Catering Package
                    </p>
                    <h2 className="mt-1 font-display text-2xl font-semibold text-ivory">
                      {calc.selectedPackage.name}
                    </h2>
                    <p className="mt-1 text-xs text-ivory-muted/75">
                      {calc.selectedPackage.dietaryBadge} •{' '}
                      {calc.effectivePackageDishes.length} active dishes
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-semibold text-gold-light">
                      {formatUnitPrice(calc.selectedPackage.pricePerGuest, 'guest')}
                    </span>
                    <button
                      type="button"
                      onClick={() => selectPackage(null)}
                      aria-label="Remove selected package"
                      className="rounded-lg border border-ivory/15 p-2 text-ivory-muted/70 hover:border-rose-400/50 hover:text-rose-600 dark:hover:text-rose-600 dark:hover:text-rose-300"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
                {calc.customizationNotes.length > 0 && (
                  <div className="mt-4 rounded-xl border border-gold/15 bg-charcoal-deep/70 p-4 text-xs text-ivory-muted/85">
                    <p className="font-semibold text-gold">Customizations</p>
                    <ul className="mt-1.5 space-y-1">
                      {calc.customizationNotes.map((n) => (
                        <li key={n}>• {n}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}

            {/* À la carte dishes */}
            {calc.aLaCarteDishes.length > 0 && (
              <div className="royal-surface rounded-xl p-6">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="font-display text-2xl font-semibold text-ivory">
                    À La Carte Selection ({calc.aLaCarteDishes.length})
                  </h2>
                  <Link to="/menu" className="text-xs font-medium text-gold hover:underline">
                    + Add more dishes
                  </Link>
                </div>

                <div className="mt-5 divide-y divide-gold/10">
                  {calc.aLaCarteDishes.map(({ dish, multiplier }) => {
                    const est = calc.estimatedQuantities.find((q) => q.dishId === dish.id);
                    return (
                      <div
                        key={dish.id}
                        className="flex flex-col gap-4 py-4 sm:flex-row sm:items-center sm:justify-between"
                      >
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <h3 className="font-medium text-ivory">{dish.name}</h3>
                            <DietaryBadge dietary={dish.dietary} compact />
                          </div>
                          <p className="mt-1 text-xs text-saffron-warm">
                            Estimated: {est?.displayText ?? 'Quantity to Be Confirmed by Caterer'}
                          </p>
                          {est?.note && (
                            <p className="mt-0.5 text-[11px] text-ivory-muted/55">{est.note}</p>
                          )}
                        </div>

                        <div className="flex items-center gap-3">
                          <div className="flex items-center gap-1.5 rounded-lg border border-gold/25 bg-charcoal-deep px-2 py-1">
                            <button
                              type="button"
                              onClick={() => updateDishMultiplier(dish.id, multiplier - 0.5)}
                              aria-label={`Decrease scale for ${dish.name}`}
                              className="p-1 text-gold hover:text-gold-light"
                            >
                              <Minus className="h-3 w-3" />
                            </button>
                            <span className="w-8 text-center text-xs font-semibold text-ivory">
                              {multiplier}×
                            </span>
                            <button
                              type="button"
                              onClick={() => updateDishMultiplier(dish.id, multiplier + 0.5)}
                              aria-label={`Increase scale for ${dish.name}`}
                              className="p-1 text-gold hover:text-gold-light"
                            >
                              <Plus className="h-3 w-3" />
                            </button>
                          </div>

                          <span className="min-w-[88px] text-right text-xs font-semibold text-gold-light">
                            {formatUnitPrice(dish.price, dish.pricingBasis)}
                          </span>

                          <button
                            type="button"
                            onClick={() => removeDish(dish.id)}
                            aria-label={`Remove ${dish.name}`}
                            className="p-1.5 text-ivory-muted/55 hover:text-rose-600 dark:hover:text-rose-300"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Optional Services */}
            <div className="royal-surface rounded-xl p-6">
              <h2 className="font-display text-2xl font-semibold text-ivory">
                Add Optional Services
              </h2>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {optionalServices.map((srv) => {
                  const active = selectedServiceIds.includes(srv.id);
                  return (
                    <button
                      key={srv.id}
                      type="button"
                      onClick={() => toggleService(srv.id)}
                      className={cn(
                        'rounded-xl border p-3.5 text-left text-xs transition',
                        active
                          ? 'border-gold bg-charcoal-soft ring-1 ring-gold/40'
                          : 'border-gold/15 bg-charcoal-deep/70 hover:border-gold/45'
                      )}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-semibold text-ivory">{srv.name}</span>
                        <span className="text-[11px] font-medium text-gold-light">
                          {active ? 'Added' : '+ Add'}
                        </span>
                      </div>
                      <p className="mt-1 text-ivory-muted/70">
                        {formatUnitPrice(srv.price, srv.pricingBasis)}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Summary Sidebar */}
          <aside className="lg:col-span-4">
            <div className="royal-surface sticky top-24 rounded-xl p-6">
              <h2 className="font-display text-2xl font-semibold text-ivory">Enquiry Summary</h2>
              <p className="mt-1 text-xs text-ivory-muted/70">
                Estimates for <span className="font-semibold text-gold">{calc.guestCount}</span>{' '}
                guests
              </p>

              <div className="mt-5 space-y-2.5 border-y border-gold/15 py-4 text-xs">
                <div className="flex justify-between">
                  <span className="text-ivory-muted/75">Dishes Estimated</span>
                  <span className="font-semibold text-ivory">
                    {calc.estimatedQuantities.length}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-ivory-muted/75">Optional Services</span>
                  <span className="font-semibold text-ivory">{calc.selectedServices.length}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-ivory-muted/75">Quote-Based Items</span>
                  <span className="font-semibold text-saffron-warm">
                    {calc.totals.quoteOnlyCount}
                  </span>
                </div>
              </div>

              <div className="mt-5 flex items-baseline justify-between gap-2">
                <span className="text-xs uppercase tracking-[0.2em] text-ivory-muted/75">
                  Estimated Total
                </span>
                <span className="font-display text-2xl font-semibold text-gold-light">
                  {calc.totals.displayTotal}
                </span>
              </div>

              <p className="mt-3 text-[11px] leading-relaxed text-ivory-muted/60">
                {pricingSettings.estimateDisclaimer}
              </p>

              <div className="mt-6 flex flex-col gap-2.5">
                <Link to="/enquiry" className="btn-royal-gold w-full justify-center">
                  <MessageCircle className="h-4 w-4" />
                  Proceed to WhatsApp Enquiry
                </Link>
                <Link to="/builder" className="btn-royal-outline w-full justify-center text-xs">
                  Refine in Menu Builder
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <button
                  type="button"
                  onClick={clearCart}
                  className="mt-1 text-xs text-ivory-muted/60 transition hover:text-rose-600 dark:hover:text-rose-300"
                >
                  Clear entire cart
                </button>
              </div>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
};
