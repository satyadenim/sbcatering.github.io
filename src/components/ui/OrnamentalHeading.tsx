import React from 'react';
import { cn } from '@/utils/cn';

interface OrnamentalHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  light?: boolean;
  className?: string;
  as?: 'h1' | 'h2' | 'h3';
}

export const OrnamentalHeading: React.FC<OrnamentalHeadingProps> = ({
  eyebrow,
  title,
  subtitle,
  align = 'center',
  light = false,
  className,
  as: Tag = 'h2',
}) => {
  return (
    <div
      className={cn(
        align === 'center' ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl text-left',
        className
      )}
    >
      {eyebrow && (
        <div
          className={cn(
            'mb-3 inline-flex items-center gap-2.5 font-ornament text-[11px] font-semibold uppercase tracking-[0.22em]',
            light ? 'text-terracotta' : 'text-gold'
          )}
        >
          <span className="h-2 w-2 rounded-[2px] bg-current opacity-85" aria-hidden="true" />
          <span>{eyebrow}</span>
        </div>
      )}
      <Tag
        className={cn(
          Tag === 'h1'
            ? 'text-4xl font-semibold leading-[1.06] sm:text-5xl lg:text-[3.5rem]'
            : Tag === 'h2'
              ? 'text-3xl font-semibold leading-[1.12] sm:text-4xl lg:text-[2.65rem]'
              : 'text-2xl font-semibold leading-[1.2]',
          light ? 'text-ink' : 'text-ivory'
        )}
      >
        {title}
      </Tag>
      <div
        className={cn(
          'mt-4 flex items-center gap-1.5',
          align === 'center' ? 'justify-center' : 'justify-start'
        )}
        aria-hidden="true"
      >
        <span className={cn('h-[3px] w-10 rounded-sm', light ? 'bg-terracotta' : 'bg-gold')} />
        <span
          className={cn(
            'h-[3px] w-2.5 rounded-sm',
            light ? 'bg-emeraldCourtyard/60' : 'bg-saffron/70'
          )}
        />
      </div>
      {subtitle && (
        <p
          className={cn(
            'mt-4 text-sm leading-relaxed sm:text-base',
            light ? 'text-ink-muted' : 'text-ivory-muted'
          )}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
};
