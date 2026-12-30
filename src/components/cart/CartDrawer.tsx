import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, MessageCircle, ShoppingBag, Trash2, Users, X } from 'lucide-react';
import { useCateringStore } from '@/stores/useCateringStore';
import { useCartCalculations } from '@/hooks/useCartCalculations';
import { useTranslation } from '@/hooks/useTranslation';
import { pricingSettings } from '@/config/pricingSettings';
import { formatUnitPrice } from '@/utils/pricing';
import { DietaryBadge } from '@/components/ui/DietaryBadge';

export const CartDrawer: React.FC = () => {
  const { t } = useTranslation();
  const open = useCateringStore((s) => s.cartDrawerOpen);
  const setOpen = useCateringStore((s) => s.setCartDrawerOpen);
  const setGuestCount = useCateringStore((s) => s.setGuestCount);
  const selectPackage = useCateringStore((s) => s.selectPackage);
  const removeDish = useCateringStore((s) => s.removeDish);
  const toggleService = useCateringStore((s) => s.toggleService);
  const clearCart = useCateringStore((s) => s.clearCart);
  const totalCount = useCateringStore((s) => s.getTotalItemCount());

  const {
    guestCount,
    selectedPackage,
    aLaCarteDishes,
    selectedServices,
    estimatedQuantities,
    totals,
    customizationNotes,
  } = useCartCalculations();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, setOpen]);

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Catering cart summary"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-[#101827]/70 backdrop-blur-sm"
            onClick={() => setOpen(false)}
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 34 }}
            className="relative z-10 flex h-full w-full max-w-md flex-col border-l border-charcoal-border/20 bg-charcoal-card shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-charcoal-border/15 px-5 py-4">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-maroon text-[#E6C78B]">
                  <ShoppingBag className="h-4 w-4" />
                </div>
                <div>
                  <h2 className="font-display text-xl font-semibold text-ivory">
                    {t.cart.drawerTitle}
                  </h2>
                  <p className="text-xs text-ivory-muted">
                    {totalCount} {t.cart.selectedItems}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close cart drawer"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-charcoal-border/25 text-ivory-muted transition hover:border-gold hover:text-gold"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex items-center justify-between border-b border-charcoal-border/15 bg-charcoal-soft px-5 py-3">
              <span className="inline-flex items-center gap-2 text-xs font-semibold text-ivory">
                <Users className="h-4 w-4 text-maroon dark:text-gold-light" />
                {t.cart.guestsForEstimate}
              </span>
              <input
                type="number"
                min={10}
                max={2000}
                step={10}
                value={guestCount}
                onChange={(e) => {
                  const val = parseInt(e.target.value, 10);
                  if (!Number.isNaN(val)) setGuestCount(val);
                }}
                aria-label="Update guest count in cart"
                className="w-20 rounded-lg border border-charcoal-border/30 bg-charcoal-card px-2.5 py-1 text-center font-ornament text-sm font-bold text-maroon focus:border-gold focus:outline-none dark:text-gold-light"
              />
            </div>

            <div className="flex-1 space-y-5 overflow-y-auto px-5 py-5">
              {totalCount === 0 ? (
                <div className="flex h-full flex-col items-center justify-center py-12 text-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-xl border border-charcoal-border/20 bg-charcoal-soft text-maroon dark:text-gold-light">
                    <ShoppingBag className="h-7 w-7" />
                  </div>
                  <h3 className="mt-4 font-display text-xl text-ivory">{t.cart.emptyTitle}</h3>
                  <p className="mt-2 max-w-xs text-sm text-ivory-muted">{t.cart.emptyDesc}</p>
                  <div className="mt-6 flex flex-wrap justify-center gap-3">
                    <Link
                      to="/menu"
                      onClick={() => setOpen(false)}
                      className="btn-royal-gold py-2.5 text-xs"
                    >
                      {t.nav.menu}
                    </Link>
                    <Link
                      to="/builder"
                      onClick={() => setOpen(false)}
                      className="btn-royal-outline py-2.5 text-xs"
                    >
                      {t.nav.builder}
                    </Link>
                  </div>
                </div>
              ) : (
                <>
                  {selectedPackage && (
                    <div className="rounded-xl border border-maroon/25 bg-charcoal-soft p-4 dark:border-gold/30">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="font-ornament text-[10px] font-semibold uppercase tracking-[0.2em] text-gold">
                            Package
                          </p>
                          <h3 className="font-display text-lg font-semibold text-ivory">
                            {selectedPackage.name}
                          </h3>
                          <p className="mt-0.5 text-xs font-semibold text-maroon dark:text-gold-light">
                            {formatUnitPrice(selectedPackage.pricePerGuest, 'guest')}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => selectPackage(null)}
                          aria-label={`Remove ${selectedPackage.name}`}
                          className="rounded-md p-1 text-ivory-muted hover:text-rose-600 dark:hover:text-rose-300"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                      {customizationNotes.length > 0 && (
                        <ul className="mt-2.5 space-y-1 border-t border-charcoal-border/15 pt-2 text-[11px] text-ivory-muted">
                          {customizationNotes.slice(0, 4).map((note) => (
                            <li key={note}>• {note}</li>
                          ))}
                        </ul>
                      )}
                    </div>
                  )}

                  {aLaCarteDishes.length > 0 && (
                    <div>
                      <p className="mb-2.5 font-ornament text-[11px] font-semibold uppercase tracking-[0.2em] text-gold">
                        À La Carte Dishes ({aLaCarteDishes.length})
                      </p>
                      <div className="space-y-2.5">
                        {aLaCarteDishes.map(({ dish }) => {
                          const qty = estimatedQuantities.find((q) => q.dishId === dish.id);
                          return (
                            <div
                              key={dish.id}
                              className="flex items-start justify-between gap-3 rounded-xl border border-charcoal-border/15 bg-charcoal p-3"
                            >
                              <div className="min-w-0 flex-1">
                                <p className="truncate text-sm font-semibold text-ivory">
                                  {dish.name}
                                </p>
                                <div className="mt-1">
                                  <DietaryBadge dietary={dish.dietary} compact />
                                </div>
                                <p className="mt-1.5 text-[11px] font-medium text-maroon dark:text-saffron-warm">
                                  {qty?.displayText ?? 'Quantity to Be Confirmed by Caterer'}
                                </p>
                              </div>
                              <div className="flex flex-col items-end gap-2">
                                <span className="text-[11px] font-bold text-gold">
                                  {formatUnitPrice(dish.price, dish.pricingBasis)}
                                </span>
                                <button
                                  type="button"
                                  onClick={() => removeDish(dish.id)}
                                  aria-label={`Remove ${dish.name}`}
                                  className="text-ivory-muted hover:text-rose-600 dark:hover:text-rose-300"
                                >
                                  <Trash2 className="h-3.5 w-3.5" />
                                </button>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {selectedServices.length > 0 && (
                    <div>
                      <p className="mb-2.5 font-ornament text-[11px] font-semibold uppercase tracking-[0.2em] text-gold">
                        Optional Services ({selectedServices.length})
                      </p>
                      <div className="space-y-2">
                        {selectedServices.map((srv) => (
                          <div
                            key={srv.id}
                            className="flex items-center justify-between gap-2 rounded-xl border border-charcoal-border/15 bg-charcoal px-3 py-2.5 text-xs"
                          >
                            <span className="font-medium text-ivory">{srv.name}</span>
                            <button
                              type="button"
                              onClick={() => toggleService(srv.id)}
                              className="text-ivory-muted hover:text-rose-600 dark:hover:text-rose-300"
                              aria-label={`Remove ${srv.name}`}
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </>
              )}
            </div>

            {totalCount > 0 && (
              <div className="border-t border-charcoal-border/20 bg-charcoal-soft px-5 py-4">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="font-ornament text-[11px] font-semibold uppercase tracking-[0.18em] text-ivory-muted">
                    {t.cart.estimatedTotal}
                  </span>
                  <span className="font-display text-xl font-semibold text-maroon dark:text-gold-light">
                    {totals.displayTotal}
                  </span>
                </div>
                <p className="mt-1.5 text-[10px] font-semibold text-gold">
                  {t.cart.whatsappEnglishNote}
                </p>
                <p className="mt-1 text-[10px] leading-relaxed text-ivory-muted">
                  {pricingSettings.estimateDisclaimer}
                </p>

                <div className="mt-4 flex flex-col gap-2">
                  <Link
                    to="/enquiry"
                    onClick={() => setOpen(false)}
                    className="btn-royal-gold w-full justify-center py-3"
                  >
                    <MessageCircle className="h-4 w-4" />
                    {t.cart.proceedWhatsapp}
                  </Link>
                  <div className="grid grid-cols-2 gap-2">
                    <Link
                      to="/cart"
                      onClick={() => setOpen(false)}
                      className="btn-royal-outline py-2 text-xs"
                    >
                      {t.cart.fullCart}
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                    <button
                      type="button"
                      onClick={clearCart}
                      className="rounded-lg border border-charcoal-border/25 bg-charcoal-card py-2 text-xs font-medium text-ivory-muted transition hover:border-rose-500/60 hover:text-rose-600 dark:hover:text-rose-300"
                    >
                      {t.cart.clearMenu}
                    </button>
                  </div>
                </div>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
};
