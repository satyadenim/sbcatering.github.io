import React from 'react';
import { Check, Flame, Plus, Scale } from 'lucide-react';
import type { Dish } from '@/types/catering';
import { DietaryBadge } from '@/components/ui/DietaryBadge';
import { SmartImage } from '@/components/ui/SmartImage';
import { formatUnitPrice } from '@/utils/pricing';
import { formatPerPersonExample } from '@/utils/portions';
import { useTranslation } from '@/hooks/useTranslation';
import { cn } from '@/utils/cn';

interface DishCardProps {
  dish: Dish;
  isSelected: boolean;
  onAddOrToggle: (dish: Dish) => void;
  onOpenDetail: (dish: Dish) => void;
  estimatedQtyLabel?: string;
}

export const DishCard: React.FC<DishCardProps> = ({
  dish,
  isSelected,
  onAddOrToggle,
  onOpenDetail,
  estimatedQtyLabel,
}) => {
  const { t } = useTranslation();
  const priceLabel = formatUnitPrice(dish.price, dish.pricingBasis);
  const perPersonExample = formatPerPersonExample(dish);

  return (
    <article
      className={cn(
        'group flex h-full flex-col overflow-hidden rounded-xl border bg-charcoal-card transition-all duration-300 hover:-translate-y-1 hover:shadow-courtyard',
        isSelected
          ? 'border-gold shadow-gold'
          : 'border-charcoal-border/15 hover:border-gold/55'
      )}
    >
      <button
        type="button"
        onClick={() => onOpenDetail(dish)}
        className="relative block aspect-[16/11] w-full overflow-hidden text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
        aria-label={`View details for ${dish.name}`}
      >
        <SmartImage
          src={dish.image}
          alt={dish.name}
          className="h-full w-full transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#101827]/60 via-transparent to-black/20" />
        <div className="absolute left-3 top-3">
          <DietaryBadge dietary={dish.dietary} jainOptionAvailable={dish.jainOptionAvailable} compact />
        </div>
        {dish.spiceLevel && (
          <div className="dish-photo-chip absolute right-3 top-3 inline-flex items-center gap-1 rounded-md border px-2 py-0.5 text-[11px] font-medium backdrop-blur-sm">
            <Flame className="h-3 w-3 text-[#E6C78B]" />
            {dish.spiceLevel}
          </div>
        )}
      </button>

      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <div className="mb-1 flex flex-wrap items-center gap-2 font-ornament text-[10px] font-semibold uppercase tracking-[0.2em] text-gold">
          <span>{dish.cuisines[0]}</span>
        </div>

        <h3 className="font-display text-xl font-semibold text-ivory transition-colors group-hover:text-maroon dark:group-hover:text-gold-light">
          <button
            type="button"
            onClick={() => onOpenDetail(dish)}
            className="text-left focus-visible:outline-none focus-visible:underline"
          >
            {dish.name}
          </button>
        </h3>

        <p className="mt-2 line-clamp-2 flex-1 text-sm leading-relaxed text-ivory-muted">
          {dish.description}
        </p>

        {/* Per-person Kg/g example + guest estimate */}
        <div className="mt-3 space-y-1 rounded-lg border border-charcoal-border/15 bg-charcoal-soft px-3 py-2 text-xs">
          <p className="inline-flex items-center gap-1.5 text-ivory-muted">
            <Scale className="h-3.5 w-3.5 shrink-0 text-maroon dark:text-saffron-warm" />
            <span>
              {t.menu.perPersonLabel}:{' '}
              <strong className="font-semibold text-ivory">{perPersonExample}</strong>
            </span>
          </p>
          {estimatedQtyLabel && (
            <p className="pl-5 font-medium text-gold">
              {t.menu.estTotalLabel}: <strong className="font-semibold">{estimatedQtyLabel}</strong>
            </p>
          )}
        </div>

        <div className="mt-4 flex items-center justify-between gap-3 border-t border-charcoal-border/15 pt-3.5">
          <div>
            <p className="font-ornament text-[10px] font-semibold uppercase tracking-[0.16em] text-ivory-muted">
              {t.menu.pricingLabel}
            </p>
            <p className="text-sm font-bold text-maroon dark:text-gold-light">{priceLabel}</p>
          </div>

          <button
            type="button"
            onClick={() => onAddOrToggle(dish)}
            className={cn(
              'inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold tracking-wide transition-all',
              isSelected
                ? 'bg-gold text-[#101827] hover:bg-gold-muted'
                : 'bg-maroon text-[#FBF8F1] hover:bg-maroon-rich'
            )}
          >
            {isSelected ? (
              <>
                <Check className="h-3.5 w-3.5" />
                {t.menu.inMenu}
              </>
            ) : (
              <>
                <Plus className="h-3.5 w-3.5" />
                {t.menu.addToMenu}
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
};
