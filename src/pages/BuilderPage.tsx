import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  MessageCircle,
  Sparkles,
  Users,
} from 'lucide-react';
import { eventTypes, foodPreferences, serviceStyles } from '@/config/guestSettings';
import { dishes } from '@/data/dishes';
import { cateringPackages } from '@/data/packages';
import { optionalServices } from '@/data/services';
import { useCateringStore } from '@/stores/useCateringStore';
import { useCartCalculations } from '@/hooks/useCartCalculations';
import { useTranslation } from '@/hooks/useTranslation';
import { OrnamentalHeading } from '@/components/ui/OrnamentalHeading';
import { GuestVolumeMeter } from '@/components/ui/GuestVolumeMeter';
import { DietaryBadge } from '@/components/ui/DietaryBadge';
import { pricingSettings } from '@/config/pricingSettings';
import { formatUnitPrice } from '@/utils/pricing';
import { cn } from '@/utils/cn';

export const BuilderPage: React.FC = () => {
  const { t } = useTranslation();
  const STEPS = t.builder.stepTitles;
  const [step, setStep] = useState(0);
  const [menuMode, setMenuMode] = useState<'package' | 'alacarte'>('package');

  const guestCount = useCateringStore((s) => s.guestCount);
  const setGuestCount = useCateringStore((s) => s.setGuestCount);
  const eventDraft = useCateringStore((s) => s.eventDraft);
  const setEventType = useCateringStore((s) => s.setEventType);
  const setFoodPreference = useCateringStore((s) => s.setFoodPreference);
  const setServiceStyle = useCateringStore((s) => s.setServiceStyle);
  const selectedPackageId = useCateringStore((s) => s.selectedPackageId);
  const selectPackage = useCateringStore((s) => s.selectPackage);
  const aLaCarteItems = useCateringStore((s) => s.aLaCarteItems);
  const addDish = useCateringStore((s) => s.addDish);
  const removeDish = useCateringStore((s) => s.removeDish);
  const selectedServiceIds = useCateringStore((s) => s.selectedServiceIds);
  const toggleService = useCateringStore((s) => s.toggleService);

  const calc = useCartCalculations();

  const preferenceFilteredDishes = useMemo(() => {
    if (eventDraft.foodPreference === 'pure-veg') {
      return dishes.filter((d) => d.dietary === 'veg');
    }
    if (eventDraft.foodPreference === 'jain-friendly') {
      return dishes.filter((d) => d.jainOptionAvailable);
    }
    return dishes;
  }, [eventDraft.foodPreference]);

  const toggleDish = (dishId: string) => {
    if (aLaCarteItems.some((i) => i.dishId === dishId)) {
      removeDish(dishId);
    } else {
      addDish(dishId, 1);
    }
  };

  const eventLabel = eventTypes.find((e) => e.id === eventDraft.eventType)?.label ?? '';
  const prefLabel = foodPreferences.find((p) => p.id === eventDraft.foodPreference)?.label ?? '';
  const serviceLabel = serviceStyles.find((s) => s.id === eventDraft.serviceStyle)?.label ?? '';

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <OrnamentalHeading
        as="h1"
        eyebrow={t.builder.eyebrow}
        title={t.builder.title}
        subtitle={t.builder.subtitle}
      />

      {/* Stepper */}
      <nav
        className="mt-10 overflow-x-auto pb-2"
        aria-label="Menu builder steps"
      >
        <ol className="flex min-w-max items-center justify-between gap-2 rounded-lg border border-gold/20 bg-charcoal-deep/80 p-2">
          {STEPS.map((label, idx) => {
            const active = idx === step;
            const done = idx < step;
            return (
              <li key={label}>
                <button
                  type="button"
                  onClick={() => setStep(idx)}
                  className={cn(
                    'flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-medium transition',
                    active
                      ? 'bg-gold text-white dark:text-[#0B1F1B] font-semibold'
                      : done
                        ? 'bg-maroon text-[#FBF8F1] hover:bg-maroon-rich'
                        : 'text-ivory-muted/70 hover:text-ivory'
                  )}
                >
                  <span
                    className={cn(
                      'flex h-5 w-5 items-center justify-center rounded-lg text-[10px] font-bold',
                      active
                        ? 'bg-charcoal text-gold'
                        : done
                          ? 'bg-gold/25 text-gold-light'
                          : 'bg-ivory/10 text-ivory-muted'
                    )}
                  >
                    {done ? <Check className="h-3 w-3" /> : idx + 1}
                  </span>
                  <span>{label}</span>
                </button>
              </li>
            );
          })}
        </ol>
      </nav>

      {/* Step Body */}
      <div className="royal-surface mt-6 rounded-xl p-6 sm:p-8 lg:p-10">
        {step === 0 && (
          <div>
            <h2 className="font-display text-2xl font-semibold text-ivory sm:text-3xl">
              Step 1: What celebration are we crafting?
            </h2>
            <p className="mt-2 text-sm text-ivory-muted/75">
              Select your event type so we tailor recommendations and your enquiry brief.
            </p>
            <div className="mt-6 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
              {eventTypes.map((ev) => {
                const active = eventDraft.eventType === ev.id;
                return (
                  <button
                    key={ev.id}
                    type="button"
                    onClick={() => setEventType(ev.id)}
                    className={cn(
                      'rounded-xl border p-4 text-left transition',
                      active
                        ? 'border-gold bg-maroon-deep emerald-band-scope text-[#FBF8F1] ring-1 ring-gold/50'
                        : 'border-gold/15 bg-charcoal-deep/65 hover:border-gold/45'
                    )}
                  >
                    <p className="font-display text-lg font-semibold text-ivory">{ev.label}</p>
                    <p className="mt-1 text-xs text-ivory-muted/70">{ev.subtitle}</p>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {step === 1 && (
          <div>
            <h2 className="font-display text-2xl font-semibold text-ivory sm:text-3xl">
              Step 2: Estimate your guest count
            </h2>
            <p className="mt-2 text-sm text-ivory-muted/75">
              Slide, tap +/-, or enter your number directly. All quantity calculations update live.
            </p>
            <div className="mt-6">
              <GuestVolumeMeter value={guestCount} onChange={setGuestCount} />
            </div>
          </div>
        )}

        {step === 2 && (
          <div>
            <h2 className="font-display text-2xl font-semibold text-ivory sm:text-3xl">
              Step 3: Choose food preference
            </h2>
            <p className="mt-2 text-sm text-ivory-muted/75">
              Always confirm strict Jain, sattvik, and allergen rules directly with our kitchen.
            </p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {foodPreferences.map((pref) => {
                const active = eventDraft.foodPreference === pref.id;
                return (
                  <button
                    key={pref.id}
                    type="button"
                    onClick={() => setFoodPreference(pref.id)}
                    className={cn(
                      'rounded-xl border p-5 text-left transition',
                      active
                        ? 'border-gold bg-maroon-deep emerald-band-scope text-[#FBF8F1] ring-1 ring-gold/50'
                        : 'border-gold/15 bg-charcoal-deep/65 hover:border-gold/45'
                    )}
                  >
                    <p className="font-display text-xl font-semibold text-ivory">{pref.label}</p>
                    <p className="mt-2 text-xs leading-relaxed text-ivory-muted/75">
                      {pref.description}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {step === 3 && (
          <div>
            <h2 className="font-display text-2xl font-semibold text-ivory sm:text-3xl">
              Step 4: Select your service style
            </h2>
            <p className="mt-2 text-sm text-ivory-muted/75">
              Each style applies its own portion multiplier and safety buffer in our calculator.
            </p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {serviceStyles.map((srv) => {
                const active = eventDraft.serviceStyle === srv.id;
                return (
                  <button
                    key={srv.id}
                    type="button"
                    onClick={() => setServiceStyle(srv.id)}
                    className={cn(
                      'rounded-xl border p-5 text-left transition',
                      active
                        ? 'border-gold bg-maroon-deep emerald-band-scope text-[#FBF8F1] ring-1 ring-gold/50'
                        : 'border-gold/15 bg-charcoal-deep/65 hover:border-gold/45'
                    )}
                  >
                    <p className="font-display text-lg font-semibold text-ivory">{srv.label}</p>
                    <p className="mt-2 text-xs leading-relaxed text-ivory-muted/75">
                      {srv.description}
                    </p>
                    <p className="mt-3 text-[11px] font-medium text-gold">
                      Suggested buffer: +{srv.bufferPct}%
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {step === 4 && (
          <div>
            <h2 className="font-display text-2xl font-semibold text-ivory sm:text-3xl">
              Step 5: Choose a package or build à la carte
            </h2>
            <div className="mt-5 inline-flex rounded-lg border border-gold/25 bg-charcoal-deep p-1">
              <button
                type="button"
                onClick={() => setMenuMode('package')}
                className={cn(
                  'rounded-lg px-5 py-2 text-xs font-semibold transition',
                  menuMode === 'package' ? 'bg-gold text-white dark:text-[#0B1F1B]' : 'text-ivory-muted'
                )}
              >
                Catering Packages
              </button>
              <button
                type="button"
                onClick={() => setMenuMode('alacarte')}
                className={cn(
                  'rounded-lg px-5 py-2 text-xs font-semibold transition',
                  menuMode === 'alacarte' ? 'bg-gold text-white dark:text-[#0B1F1B]' : 'text-ivory-muted'
                )}
              >
                À La Carte Selection
              </button>
            </div>

            {menuMode === 'package' ? (
              <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {cateringPackages.map((pkg) => {
                  const active = selectedPackageId === pkg.id;
                  return (
                    <button
                      key={pkg.id}
                      type="button"
                      onClick={() => selectPackage(active ? null : pkg.id)}
                      className={cn(
                        'rounded-xl border p-4 text-left transition',
                        active
                          ? 'border-gold bg-maroon-deep emerald-band-scope text-[#FBF8F1] ring-1 ring-gold/60'
                          : 'border-gold/15 bg-charcoal-deep/65 hover:border-gold/45'
                      )}
                    >
                      <p className="text-[10px] uppercase tracking-[0.2em] text-gold">
                        {pkg.dietaryBadge}
                      </p>
                      <p className="mt-1 font-display text-xl font-semibold text-ivory">
                        {pkg.name}
                      </p>
                      <p className="mt-1.5 text-xs text-ivory-muted/75">{pkg.tagline}</p>
                      <p className="mt-3 text-xs font-semibold text-gold-light">
                        {formatUnitPrice(pkg.pricePerGuest, 'guest')}
                      </p>
                    </button>
                  );
                })}
              </div>
            ) : (
              <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {preferenceFilteredDishes.map((dish) => {
                  const selected = aLaCarteItems.some((i) => i.dishId === dish.id);
                  return (
                    <button
                      key={dish.id}
                      type="button"
                      onClick={() => toggleDish(dish.id)}
                      className={cn(
                        'flex flex-col items-start gap-2 rounded-xl border p-4 text-left transition',
                        selected
                          ? 'border-gold bg-maroon-deep emerald-band-scope text-[#FBF8F1]'
                          : 'border-gold/15 bg-charcoal-deep/65 hover:border-gold/45'
                      )}
                    >
                      <div className="flex w-full items-center justify-between gap-2">
                        <span className="font-medium text-ivory">{dish.name}</span>
                        {selected && <Check className="h-4 w-4 text-gold" />}
                      </div>
                      <DietaryBadge dietary={dish.dietary} compact />
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {step === 5 && (
          <div className="space-y-8">
            <div>
              <h2 className="font-display text-2xl font-semibold text-ivory sm:text-3xl">
                Step 6: Add desserts, counters & optional services
              </h2>
              <p className="mt-2 text-sm text-ivory-muted/75">
                Enhance your feast with live chaat, tandoor stations, royal brass displays, or
                extra sweet selections.
              </p>
            </div>

            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
                Popular Add-On Dishes & Counters
              </h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {dishes
                  .filter((d) => ['chaat-live', 'dessert', 'beverage'].includes(d.courseGroup))
                  .map((d) => {
                    const active = aLaCarteItems.some((i) => i.dishId === d.id);
                    return (
                      <button
                        key={d.id}
                        type="button"
                        onClick={() => toggleDish(d.id)}
                        className={cn(
                          'rounded-lg border px-3.5 py-1.5 text-xs transition',
                          active
                            ? 'border-gold bg-gold font-semibold text-white dark:text-[#0B1F1B]'
                            : 'border-gold/25 bg-charcoal-deep text-ivory-muted hover:border-gold/60'
                        )}
                      >
                        {active ? '✓ ' : '+ '}
                        {d.name}
                      </button>
                    );
                  })}
              </div>
            </div>

            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
                Optional Catering Services
              </h3>
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                {optionalServices.map((srv) => {
                  const active = selectedServiceIds.includes(srv.id);
                  return (
                    <button
                      key={srv.id}
                      type="button"
                      onClick={() => toggleService(srv.id)}
                      className={cn(
                        'rounded-xl border p-4 text-left transition',
                        active
                          ? 'border-gold bg-maroon-deep emerald-band-scope text-[#FBF8F1]'
                          : 'border-gold/15 bg-charcoal-deep/65 hover:border-gold/45'
                      )}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-medium text-ivory">{srv.name}</span>
                        {active && <Check className="h-4 w-4 text-gold" />}
                      </div>
                      <p className="mt-1 text-xs text-ivory-muted/70">{srv.description}</p>
                      <p className="mt-2 text-xs font-semibold text-gold-light">
                        {formatUnitPrice(srv.price, srv.pricingBasis)}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {step === 6 && (
          <div className="space-y-6">
            <div>
              <h2 className="font-display text-2xl font-semibold text-ivory sm:text-3xl">
                Step 7: Review your feast estimate
              </h2>
              <p className="mt-2 text-sm text-ivory-muted/75">
                Quantities automatically apply course-sharing dilution across dishes in the same
                course.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div className="rounded-xl border border-gold/15 bg-charcoal-deep p-4">
                <p className="text-[10px] uppercase tracking-[0.2em] text-gold">Event</p>
                <p className="mt-1 font-display text-lg text-ivory">{eventLabel}</p>
              </div>
              <div className="rounded-xl border border-gold/15 bg-charcoal-deep p-4">
                <p className="text-[10px] uppercase tracking-[0.2em] text-gold">Guests</p>
                <p className="mt-1 inline-flex items-center gap-1.5 font-display text-lg text-ivory">
                  <Users className="h-4 w-4 text-gold" />
                  {guestCount}
                </p>
              </div>
              <div className="rounded-xl border border-gold/15 bg-charcoal-deep p-4">
                <p className="text-[10px] uppercase tracking-[0.2em] text-gold">Preference</p>
                <p className="mt-1 font-display text-lg text-ivory">{prefLabel}</p>
              </div>
              <div className="rounded-xl border border-gold/15 bg-charcoal-deep p-4">
                <p className="text-[10px] uppercase tracking-[0.2em] text-gold">Service Style</p>
                <p className="mt-1 font-display text-lg text-ivory">{serviceLabel}</p>
              </div>
            </div>

            {calc.selectedPackage && (
              <div className="rounded-xl border border-gold/30 bg-charcoal-soft p-4">
                <p className="text-[10px] uppercase tracking-[0.2em] text-gold">
                  Selected Package
                </p>
                <p className="font-display text-xl text-ivory">{calc.selectedPackage.name}</p>
              </div>
            )}

            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
                Estimated Food Quantities ({calc.estimatedQuantities.length} dishes)
              </h3>
              {calc.estimatedQuantities.length === 0 ? (
                <p className="mt-3 text-sm text-ivory-muted/70">
                  No package or dishes selected yet. Go back to Step 5 to choose your feast.
                </p>
              ) : (
                <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
                  {calc.estimatedQuantities.map((q) => (
                    <div
                      key={q.dishId}
                      className="flex items-start justify-between gap-3 rounded-xl border border-gold/15 bg-charcoal-deep/75 px-4 py-3 text-xs"
                    >
                      <div>
                        <p className="font-medium text-ivory">{q.dishName}</p>
                        {q.note && <p className="mt-0.5 text-[10px] text-ivory-muted/55">{q.note}</p>}
                      </div>
                      <span className="shrink-0 font-semibold text-saffron-warm">
                        {q.displayText}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="rounded-xl border border-gold/30 bg-charcoal-deep p-5">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <span className="text-xs uppercase tracking-[0.2em] text-ivory-muted/75">
                  Estimated Total
                </span>
                <span className="font-display text-2xl font-semibold text-gold-light">
                  {calc.totals.displayTotal}
                </span>
              </div>
              <p className="mt-2 text-[11px] leading-relaxed text-ivory-muted/60">
                {pricingSettings.estimateDisclaimer}
              </p>
            </div>
          </div>
        )}

        {step === 7 && (
          <div className="py-6 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-lg border border-gold/40 bg-maroon text-[#F2B89C]">
              <Sparkles className="h-7 w-7" />
            </div>
            <h2 className="mt-5 font-display text-3xl font-semibold text-ivory">
              Step 8: Ready to send your WhatsApp enquiry
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-ivory-muted/80">
              Complete your event date, venue, and contact information on the next screen to
              generate your pre-formatted WhatsApp message with all selected items and estimated
              quantities.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link to="/enquiry" className="btn-royal-gold">
                <MessageCircle className="h-4 w-4" />
                Open Event Enquiry Form
              </Link>
              <Link to="/cart" className="btn-royal-outline">
                Review Full Cart
              </Link>
            </div>
          </div>
        )}

        {/* Navigation Footer */}
        <div className="mt-10 flex items-center justify-between border-t border-gold/15 pt-6">
          <button
            type="button"
            onClick={() => setStep((s) => Math.max(0, s - 1))}
            disabled={step === 0}
            className="btn-royal-outline py-2.5 text-xs disabled:opacity-35"
          >
            <ArrowLeft className="h-4 w-4" />
            Previous
          </button>

          <span className="text-xs text-ivory-muted/60">
            Step {step + 1} of {STEPS.length}
          </span>

          {step < STEPS.length - 1 ? (
            <button
              type="button"
              onClick={() => setStep((s) => Math.min(STEPS.length - 1, s + 1))}
              className="btn-royal-gold py-2.5 text-xs"
            >
              Next Step
              <ArrowRight className="h-4 w-4" />
            </button>
          ) : (
            <Link to="/enquiry" className="btn-royal-gold py-2.5 text-xs">
              Final Enquiry
              <ArrowRight className="h-4 w-4" />
            </Link>
          )}
        </div>
      </div>
    </div>
  );
};
