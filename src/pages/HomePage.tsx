import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowRight,
  Calculator,
  MessageCircle,
  Sparkles,
  UtensilsCrossed,
} from 'lucide-react';
import { dishes } from '@/data/dishes';
import { cateringPackages } from '@/data/packages';
import { cateringServiceOfferings } from '@/data/services';
import { useCateringStore } from '@/stores/useCateringStore';
import { useReducedMotion } from '@/hooks/useMotionAndWebGL';
import { useTranslation } from '@/hooks/useTranslation';
import { ShinyLogo3D } from '@/components/ui/ShinyLogo3D';
import { SpinningThaliShowcase } from '@/components/ui/SpinningThaliShowcase';
import { OrnamentalHeading } from '@/components/ui/OrnamentalHeading';
import { GuestVolumeMeter } from '@/components/ui/GuestVolumeMeter';
import { DishCard } from '@/components/menu/DishCard';
import { DishDetailModal } from '@/components/menu/DishDetailModal';
import { SmartImage } from '@/components/ui/SmartImage';
import { formatUnitPrice } from '@/utils/pricing';
import { cn } from '@/utils/cn';
import type { Dish } from '@/types/catering';

gsap.registerPlugin(ScrollTrigger);

export const HomePage: React.FC = () => {
  const { t } = useTranslation();
  const containerRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const [activeDish, setActiveDish] = useState<Dish | null>(null);

  const guestCount = useCateringStore((s) => s.guestCount);
  const setGuestCount = useCateringStore((s) => s.setGuestCount);
  const aLaCarteItems = useCateringStore((s) => s.aLaCarteItems);
  const addDish = useCateringStore((s) => s.addDish);
  const removeDish = useCateringStore((s) => s.removeDish);
  const selectPackage = useCateringStore((s) => s.selectPackage);
  const setCartDrawerOpen = useCateringStore((s) => s.setCartDrawerOpen);

  const featuredDishes = dishes.filter((d) => d.featured).slice(0, 6);
  const featuredPackages = cateringPackages.filter((p) => p.featured).slice(0, 3);

  useEffect(() => {
    if (reducedMotion || !containerRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from('.hero-reveal', {
        y: 26,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: 'power3.out',
      });

      gsap.utils.toArray<HTMLElement>('.gsap-reveal').forEach((el) => {
        gsap.from(el, {
          y: 32,
          opacity: 0,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 86%',
            once: true,
          },
        });
      });
    }, containerRef);
    return () => ctx.revert();
  }, [reducedMotion]);

  const handleToggleDish = (dish: Dish) => {
    if (aLaCarteItems.some((i) => i.dishId === dish.id)) {
      removeDish(dish.id);
    } else {
      addDish(dish.id, 1);
    }
  };

  return (
    <div ref={containerRef} className="-mt-[75px]">
      {/* =================================================================
          HERO — Flipped Editorial Courtyard Composition
          Jharokha Arch Thali Showcase (Left) | Crisp Editorial Copy (Right)
          ================================================================= */}
      <section className="relative overflow-hidden bg-royal-radial pt-28 pb-16 sm:pt-32 lg:pb-24">
        {/* Subtle decorative corner architectural frame rule */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 top-12 h-72 w-72 rounded-full bg-gold/10 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 bottom-8 h-80 w-80 rounded-full bg-saffron/10 blur-3xl"
        />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
          {/* Left Column: Jharokha Arch Interactive Thali Showcase */}
          <div className="order-2 flex items-center justify-center lg:order-1 lg:col-span-6">
            <SpinningThaliShowcase />
          </div>

          {/* Right Column: Editorial Headline, Copy, CTAs & Stats */}
          <div className="order-1 lg:order-2 lg:col-span-6">
            <div className="hero-reveal mb-6 flex items-center gap-4">
              <ShinyLogo3D size="md" />
              <div className="border-l-2 border-gold pl-3.5">
                <p className="font-ornament text-xs font-semibold uppercase tracking-[0.22em] text-gold">
                  {t.hero.eyebrow}
                </p>
                <p className="mt-0.5 text-xs text-ivory-muted">
                  Wedding • Pooja • Birthday • Corporate
                </p>
              </div>
            </div>

            <h1 className="hero-reveal font-display text-4xl font-semibold leading-[1.05] text-ivory sm:text-5xl lg:text-[3.6rem]">
              {t.hero.headline}
            </h1>

            <p className="hero-reveal mt-5 max-w-xl text-base leading-relaxed text-ivory-muted sm:text-[1.06rem]">
              {t.hero.subheadline}
            </p>

            <div className="hero-reveal mt-8 flex flex-wrap items-center gap-3.5">
              <Link to="/menu" className="btn-royal-gold">
                {t.hero.primaryCta}
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/builder" className="btn-royal-outline">
                <Sparkles className="h-4 w-4 text-gold" />
                {t.hero.secondaryCta}
              </Link>
            </div>

            {/* Clean Architectural Hairline Stats Strip */}
            <div className="hero-reveal mt-10 grid max-w-lg grid-cols-3 divide-x divide-charcoal-border/20 rounded-xl border border-charcoal-border/15 bg-charcoal-card/85 px-2 py-4 shadow-sm backdrop-blur-sm">
              <div className="px-3 text-center sm:text-left">
                <p className="font-ornament text-2xl font-bold text-maroon dark:text-gold-light">
                  {dishes.length}
                </p>
                <p className="mt-0.5 text-[11px] font-medium text-ivory-muted">
                  {t.hero.stat1Label}
                </p>
              </div>
              <div className="px-3 text-center sm:text-left">
                <p className="font-ornament text-2xl font-bold text-gold">6</p>
                <p className="mt-0.5 text-[11px] font-medium text-ivory-muted">
                  {t.hero.stat2Label}
                </p>
              </div>
              <div className="px-3 text-center sm:text-left">
                <p className="font-ornament text-2xl font-bold text-maroon dark:text-saffron-warm">
                  Kg / ₹
                </p>
                <p className="mt-0.5 text-[11px] font-medium text-ivory-muted">
                  {t.hero.stat3Label}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          STATEMENT BAND — Full-Bleed Peacock Emerald Guest Volume Meter
          ================================================================= */}
      <section className="gsap-reveal emerald-band-scope bg-emerald-band py-16 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <OrnamentalHeading
            eyebrow={t.meter.eyebrow}
            title={t.meter.title}
            subtitle={t.meter.subtitle}
          />

          <div className="mt-10">
            <GuestVolumeMeter value={guestCount} onChange={setGuestCount} />
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-4 text-xs text-[#D5E6DF]">
            <span className="inline-flex items-center gap-1.5">
              <Calculator className="h-3.5 w-3.5 text-[#F2B89C]" />
              {t.meter.sharingHint}
            </span>
            <Link
              to="/builder"
              className="font-semibold text-[#F2B89C] underline decoration-[#F2B89C]/50 underline-offset-4 hover:text-white"
            >
              {t.meter.launchBuilder}
            </Link>
          </div>
        </div>
      </section>

      {/* =================================================================
          SIGNATURE DISHES — Gallery Grid on Sunlit Porcelain
          ================================================================= */}
      <section className="gsap-reveal mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6 border-b border-charcoal-border/15 pb-8">
          <OrnamentalHeading
            align="left"
            eyebrow={t.home.dishesEyebrow}
            title={t.home.dishesTitle}
            subtitle={t.home.dishesSubtitle}
          />
          <Link to="/menu" className="btn-royal-outline shrink-0">
            {t.home.viewAllMenu}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featuredDishes.map((dish) => (
            <DishCard
              key={dish.id}
              dish={dish}
              isSelected={aLaCarteItems.some((i) => i.dishId === dish.id)}
              onAddOrToggle={handleToggleDish}
              onOpenDetail={setActiveDish}
            />
          ))}
        </div>
      </section>

      {/* =================================================================
          CATERING PACKAGES — Sandstone Linen Editorial Band
          ================================================================= */}
      <section className="gsap-reveal border-y border-charcoal-border/15 bg-ivory-warm py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <OrnamentalHeading
            eyebrow={t.home.pkgEyebrow}
            title={t.home.pkgTitle}
            subtitle={t.home.pkgSubtitle}
          />

          <div className="mt-12 grid gap-7 lg:grid-cols-3">
            {featuredPackages.map((pkg, idx) => (
              <article
                key={pkg.id}
                className="royal-surface flex flex-col overflow-hidden rounded-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-courtyard"
              >
                {/* Top crisp emerald/terracotta editorial rule */}
                <div
                  className={cn(
                    'h-1.5 w-full',
                    idx === 1 ? 'bg-gold' : 'bg-maroon'
                  )}
                />
                <div className="relative aspect-[16/10] overflow-hidden">
                  <SmartImage src={pkg.image} alt={pkg.name} className="h-full w-full" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#082E2A]/65 via-transparent to-transparent" />
                  <span className="dish-photo-chip absolute left-3.5 top-3.5 rounded-md border px-2.5 py-1 text-[11px] font-semibold backdrop-blur-sm">
                    {pkg.dietaryBadge}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <p className="font-ornament text-[11px] font-semibold uppercase tracking-[0.18em] text-gold">
                    {pkg.tagline}
                  </p>
                  <h3 className="mt-1.5 font-display text-2xl font-semibold text-ivory">
                    {pkg.name}
                  </h3>
                  <p className="mt-2 text-sm text-ivory-muted">{pkg.description}</p>

                  <ul className="mt-4 space-y-2 border-t border-charcoal-border/15 pt-4 text-xs text-ivory-muted">
                    {pkg.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-sm bg-gold" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex items-center justify-between gap-3 border-t border-charcoal-border/10 pt-4">
                    <div>
                      <p className="text-[11px] font-medium text-ivory-muted">
                        {pkg.minGuests}–{pkg.maxGuests.toLocaleString('en-IN')} {t.meter.guestsLabel}
                      </p>
                      <p className="text-sm font-bold text-maroon dark:text-gold-light">
                        {formatUnitPrice(pkg.pricePerGuest, 'guest')}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        selectPackage(pkg.id);
                        setCartDrawerOpen(true);
                      }}
                      className="btn-royal-gold px-4 py-2.5 text-xs"
                    >
                      {t.home.selectPackage}
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link to="/packages" className="btn-royal-outline">
              {t.home.comparePackages}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* =================================================================
          SERVICES — Asymmetric Editorial Courtyard Showcase
          ================================================================= */}
      <section className="gsap-reveal mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <OrnamentalHeading
          eyebrow={t.home.servicesEyebrow}
          title={t.home.servicesTitle}
          subtitle={t.home.servicesSubtitle}
        />

        <div className="mt-12 grid gap-5 lg:grid-cols-12">
          {cateringServiceOfferings.slice(0, 3).map((srv, idx) => (
            <Link
              key={srv.id}
              to="/services"
              className={cn(
                'group relative overflow-hidden rounded-xl border border-charcoal-border/15 bg-maroon-deep shadow-sm transition-transform duration-300 hover:-translate-y-1',
                idx === 0 ? 'lg:col-span-6' : 'lg:col-span-3'
              )}
            >
              <div className={cn('h-full w-full', idx === 0 ? 'aspect-[16/10] lg:aspect-[16/11]' : 'aspect-[4/3] lg:h-full lg:min-h-[280px]')}>
                <SmartImage
                  src={srv.image}
                  alt={srv.title}
                  className="h-full w-full transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#041A17]/95 via-[#062420]/80 via-50% to-[#062420]/20" />
              </div>
              <div className="photo-overlay-keep-light absolute inset-x-0 bottom-0 p-6">
                <span className="inline-block border-l-2 border-[#E08B66] pl-2.5 font-ornament text-[11px] font-semibold uppercase tracking-[0.2em] text-[#F7C7AE]">
                  {srv.subtitle}
                </span>
                <h3 className="mt-2 font-display text-2xl font-semibold text-white drop-shadow-[0_2px_6px_rgba(0,0,0,0.45)]">
                  {srv.title}
                </h3>
                <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#E7F1ED]">
                  {srv.description}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* =================================================================
          4-STEP ENQUIRY JOURNEY — Soft Sage Mist Editorial Band
          ================================================================= */}
      <section className="gsap-reveal ivory-panel mx-4 mb-20 overflow-hidden rounded-2xl px-6 py-16 sm:mx-6 sm:px-10 lg:mx-auto lg:max-w-7xl lg:px-14">
        <OrnamentalHeading
          light
          eyebrow={t.home.howEyebrow}
          title={t.home.howTitle}
          subtitle={t.home.howSubtitle}
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              icon: UtensilsCrossed,
              step: '01',
              title: 'Select Feast',
              desc: 'Pick a ready package or hand-select dishes across 9 Indian categories.',
            },
            {
              icon: Calculator,
              step: '02',
              title: 'Dial Guest Count',
              desc: 'Volume meter se sabhi dishes ki Kg / Litre quantity automatically calculate karein.',
            },
            {
              icon: Sparkles,
              step: '03',
              title: 'Customize Details',
              desc: 'Jain requests, spice notes, live chaat/tandoor counters aur service style add karein.',
            },
            {
              icon: MessageCircle,
              step: '04',
              title: 'Send on WhatsApp',
              desc: 'Formatted English summary review karein aur WhatsApp mein Send dabayein.',
            },
          ].map((item) => (
            <div
              key={item.step}
              className="rounded-xl border border-emeraldCourtyard/15 bg-charcoal-card p-6 shadow-ivory dark:border-gold/25"
            >
              <div className="flex items-center justify-between border-b border-charcoal-border/10 pb-4">
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-maroon text-[#FBF8F1]">
                  <item.icon className="h-5 w-5" />
                </span>
                <span className="font-ornament text-3xl font-bold text-gold/35">
                  {item.step}
                </span>
              </div>
              <h3 className="mt-4 font-display text-xl font-semibold text-ink">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">{item.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <Link to="/builder" className="btn-royal-maroon">
            {t.home.startBuilder}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      <DishDetailModal dish={activeDish} onClose={() => setActiveDish(null)} />
    </div>
  );
};
