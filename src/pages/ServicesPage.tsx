import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { cateringServiceOfferings, optionalServices } from '@/data/services';
import { useCateringStore } from '@/stores/useCateringStore';
import { useTranslation } from '@/hooks/useTranslation';
import { OrnamentalHeading } from '@/components/ui/OrnamentalHeading';
import { SmartImage } from '@/components/ui/SmartImage';
import { formatUnitPrice } from '@/utils/pricing';
import { cn } from '@/utils/cn';

export const ServicesPage: React.FC = () => {
  const { t } = useTranslation();
  const selectedServiceIds = useCateringStore((s) => s.selectedServiceIds);
  const toggleService = useCateringStore((s) => s.toggleService);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <OrnamentalHeading
        as="h1"
        eyebrow={t.services.eyebrow}
        title={t.services.title}
        subtitle={t.services.subtitle}
      />

      <div className="mt-12 space-y-10">
        {cateringServiceOfferings.map((srv, idx) => (
          <article
            key={srv.id}
            className="royal-surface overflow-hidden rounded-xl lg:grid lg:grid-cols-12"
          >
            <div
              className={cn(
                'relative aspect-[4/3] lg:col-span-5 lg:aspect-auto',
                idx % 2 === 1 && 'lg:order-2'
              )}
            >
              <SmartImage src={srv.image} alt={srv.title} className="h-full w-full" />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal-deep/70 via-transparent to-transparent" />
            </div>

            <div className="flex flex-col justify-center p-6 sm:p-10 lg:col-span-7">
              <p className="font-ornament text-sm uppercase tracking-[0.22em] text-gold">
                {srv.subtitle}
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold text-ivory">{srv.title}</h2>
              <p className="mt-3 text-sm leading-relaxed text-ivory-muted/80 sm:text-base">
                {srv.description}
              </p>
              <ul className="mt-5 space-y-2 text-sm text-ivory-muted/85">
                {srv.highlights.map((h) => (
                  <li key={h} className="flex items-center gap-2.5">
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-lg bg-gold/20 text-gold">
                      <Check className="h-3 w-3" />
                    </span>
                    {h}
                  </li>
                ))}
              </ul>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link to="/builder" className="btn-royal-gold py-2.5 text-xs">
                  Build Menu for This Event
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <Link to="/packages" className="btn-royal-outline py-2.5 text-xs">
                  View Packages
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Optional Add-On Services */}
      <section className="mt-20">
        <OrnamentalHeading
          eyebrow="Elevate Presentation"
          title="Optional Counters & Hospitality Add-Ons"
          subtitle="Select any add-ons directly into your catering cart to include them in your WhatsApp quotation request."
        />

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {optionalServices.map((srv) => {
            const active = selectedServiceIds.includes(srv.id);
            return (
              <div
                key={srv.id}
                className={cn(
                  'royal-surface flex flex-col justify-between rounded-xl p-5 transition',
                  active && 'ring-1 ring-gold'
                )}
              >
                <div>
                  <p className="text-[10px] uppercase tracking-[0.22em] text-gold">
                    {srv.category.replace('-', ' ')}
                  </p>
                  <h3 className="mt-1 font-display text-xl font-semibold text-ivory">{srv.name}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-ivory-muted/75">
                    {srv.description}
                  </p>
                </div>
                <div className="mt-5 flex items-center justify-between gap-2 border-t border-gold/10 pt-3">
                  <span className="text-xs font-semibold text-gold-light">
                    {formatUnitPrice(srv.price, srv.pricingBasis)}
                  </span>
                  <button
                    type="button"
                    onClick={() => toggleService(srv.id)}
                    className={cn(
                      'rounded-lg px-3.5 py-1.5 text-xs font-semibold transition',
                      active
                        ? 'bg-maroon text-[#FBF8F1] ring-1 ring-gold'
                        : 'bg-gold text-[#101827] dark:text-[#0B1F1B] hover:bg-gold-light'
                    )}
                  >
                    {active ? '✓ Added' : '+ Add to Menu'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
