import React, { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { galleryItems } from '@/data/services';
import { useTranslation } from '@/hooks/useTranslation';
import { OrnamentalHeading } from '@/components/ui/OrnamentalHeading';
import { SmartImage } from '@/components/ui/SmartImage';
import { cn } from '@/utils/cn';
import type { GalleryItem } from '@/types/catering';

const CATEGORIES = ['All', 'Feast', 'Starters', 'Mains', 'Biryani', 'Breads', 'Chaat & Live', 'Desserts', 'Beverages'] as const;

export const GalleryPage: React.FC = () => {
  const { t } = useTranslation();
  const [filter, setFilter] = useState<(typeof CATEGORIES)[number]>('All');
  const [active, setActive] = useState<GalleryItem | null>(null);

  const items = filter === 'All' ? galleryItems : galleryItems.filter((i) => i.category === filter);

  useEffect(() => {
    if (!active) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActive(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [active]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <OrnamentalHeading
        as="h1"
        eyebrow={t.gallery.eyebrow}
        title={t.gallery.title}
        subtitle={t.gallery.subtitle}
      />

      <div className="mt-10 flex flex-wrap justify-center gap-2">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setFilter(cat)}
            className={cn(
              'rounded-lg border px-4 py-1.5 text-xs font-medium transition',
              filter === cat
                ? 'border-gold bg-gold text-[#101827] dark:text-[#0B1F1B] font-semibold'
                : 'border-gold/25 bg-charcoal-deep text-ivory-muted hover:border-gold/60'
            )}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setActive(item)}
            className="group relative overflow-hidden rounded-xl border border-gold/20 bg-charcoal-card text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
          >
            <div className="aspect-[4/3]">
              <SmartImage
                src={item.image}
                alt={item.title}
                className="h-full w-full transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
            </div>
            <div className="photo-overlay-keep-light absolute inset-x-0 bottom-0 p-5">
              <p className="font-ornament text-xs uppercase tracking-[0.2em] text-gold">
                {item.category}
              </p>
              <h2 className="mt-1 font-display text-xl font-semibold text-white">{item.title}</h2>
            </div>
          </button>
        ))}
      </div>

      {active && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={active.title}
          onClick={() => setActive(null)}
        >
          <div
            className="royal-surface relative max-w-4xl overflow-hidden rounded-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActive(null)}
              aria-label="Close lightbox"
              className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-lg border border-gold/35 bg-charcoal/80 text-ivory hover:text-gold"
            >
              <X className="h-5 w-5" />
            </button>
            <SmartImage src={active.image} alt={active.title} className="max-h-[70vh] w-full object-cover" />
            <div className="p-6">
              <p className="font-ornament text-xs uppercase tracking-[0.2em] text-gold">
                {active.category}
              </p>
              <h3 className="mt-1 font-display text-2xl font-semibold text-ivory">{active.title}</h3>
              <p className="mt-2 text-sm text-ivory-muted/80">{active.caption}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
