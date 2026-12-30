import React from 'react';
import { cn } from '@/utils/cn';
import type { DietaryType } from '@/types/catering';

interface DietaryBadgeProps {
  dietary: DietaryType;
  jainOptionAvailable?: boolean;
  compact?: boolean;
  className?: string;
}

export const DietaryBadge: React.FC<DietaryBadgeProps> = ({
  dietary,
  jainOptionAvailable,
  compact = false,
  className,
}) => {
  const isVeg = dietary === 'veg';
  return (
    <div className={cn('inline-flex flex-wrap items-center gap-1.5', className)}>
      <span
        className={cn(
          'inline-flex items-center gap-1.5 rounded-md border px-2 py-0.5 text-[11px] font-semibold tracking-wide shadow-sm backdrop-blur-sm',
          isVeg
            ? 'border-emerald-300/60 bg-[#0B4A37]/92 text-emerald-50'
            : 'border-rose-300/60 bg-[#7F1D2C]/92 text-rose-50'
        )}
      >
        <span
          className={cn(
            'flex h-2.5 w-2.5 items-center justify-center rounded-[2px] border',
            isVeg ? 'border-emerald-200' : 'border-rose-200'
          )}
          aria-hidden="true"
        >
          <span
            className={cn(
              'h-1.5 w-1.5 rounded-full',
              isVeg ? 'bg-emerald-300' : 'bg-rose-300'
            )}
          />
        </span>
        {compact ? (isVeg ? 'Veg' : 'Non-Veg') : isVeg ? 'Vegetarian' : 'Non-Vegetarian'}
      </span>
      {jainOptionAvailable && (
        <span className="dish-photo-chip inline-flex items-center rounded-md border px-2 py-0.5 text-[11px] font-semibold backdrop-blur-sm">
          Jain Option*
        </span>
      )}
    </div>
  );
};
