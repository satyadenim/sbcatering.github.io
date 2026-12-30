import React from 'react';
import { Minus, Plus, Users } from 'lucide-react';
import { guestSettings } from '@/config/guestSettings';
import { useTranslation } from '@/hooks/useTranslation';
import { cn } from '@/utils/cn';

interface GuestVolumeMeterProps {
  value: number;
  onChange: (value: number) => void;
  compact?: boolean;
  className?: string;
}

const PRESETS = [25, 50, 100, 250, 500, 1000];
const TOTAL_BARS = 32;

export const GuestVolumeMeter: React.FC<GuestVolumeMeterProps> = ({
  value,
  onChange,
  compact = false,
  className,
}) => {
  const { t } = useTranslation();
  const { minimumGuests, maximumGuests, step } = guestSettings;
  const clamped = Math.max(minimumGuests, Math.min(maximumGuests, value));
  const pct = (clamped - minimumGuests) / (maximumGuests - minimumGuests);
  const activeBars = Math.max(1, Math.round(pct * TOTAL_BARS));

  const scaleTier =
    clamped < 40
      ? t.meter.tiers.intimate
      : clamped < 120
        ? t.meter.tiers.signature
        : clamped < 350
          ? t.meter.tiers.grand
          : clamped < 800
            ? t.meter.tiers.royal
            : t.meter.tiers.imperial;

  const handleAdjust = (delta: number) => {
    const next = Math.max(minimumGuests, Math.min(maximumGuests, clamped + delta));
    onChange(next);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const parsed = parseInt(e.target.value, 10);
    if (Number.isNaN(parsed)) return;
    onChange(Math.max(minimumGuests, Math.min(maximumGuests, parsed)));
  };

  return (
    <div
      className={cn(
        'rounded-xl border border-[#0F4C45]/20 bg-[#0A3530]/95 p-5 text-[#FBF8F1] shadow-courtyard backdrop-blur-sm sm:p-7',
        compact && 'p-4 sm:p-5',
        className
      )}
    >
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-[#E08B66]/45 bg-[#12544C] text-[#F2B89C]">
            <Users className="h-5 w-5" />
          </div>
          <div>
            <p className="font-ornament text-[11px] font-semibold uppercase tracking-[0.2em] text-[#F2B89C]">
              {t.meter.widgetLabel}
            </p>
            <p className="text-sm font-medium text-[#D6E7E0]">{scaleTier}</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => handleAdjust(-step)}
            disabled={clamped <= minimumGuests}
            aria-label={`Decrease guests by ${step}`}
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#F2B89C]/35 bg-[#072622] text-[#F2B89C] transition hover:border-[#F2B89C] hover:bg-[#165E55] disabled:opacity-35"
          >
            <Minus className="h-4 w-4" />
          </button>

          <label className="sr-only" htmlFor={compact ? 'guest-input-compact' : 'guest-input-main'}>
            Number of guests
          </label>
          <input
            id={compact ? 'guest-input-compact' : 'guest-input-main'}
            type="number"
            min={minimumGuests}
            max={maximumGuests}
            step={step}
            value={clamped}
            onChange={handleInputChange}
            className="w-24 rounded-lg border border-[#F2B89C]/45 bg-[#072622] px-3 py-2 text-center font-ornament text-2xl font-bold text-[#FBF8F1] focus:border-[#F2B89C] focus:outline-none focus:ring-2 focus:ring-[#E08B66]/40 sm:w-28"
          />

          <button
            type="button"
            onClick={() => handleAdjust(step)}
            disabled={clamped >= maximumGuests}
            aria-label={`Increase guests by ${step}`}
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#F2B89C]/35 bg-[#072622] text-[#F2B89C] transition hover:border-[#F2B89C] hover:bg-[#165E55] disabled:opacity-35"
          >
            <Plus className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Equalizer Bars Meter — Sage Teal to Warm Terracotta */}
      <div className={cn('relative mt-6', compact && 'mt-4')} aria-hidden="true">
        <div className="flex h-12 items-end justify-between gap-1 sm:h-14 sm:gap-1.5">
          {Array.from({ length: TOTAL_BARS }).map((_, idx) => {
            const active = idx < activeBars;
            const ratio = idx / (TOTAL_BARS - 1);
            const barHeight = 26 + ratio * 74;
            const barColor = ratio > 0.7 ? '#E08B66' : ratio > 0.35 ? '#70B8A8' : '#3B9486';
            return (
              <div
                key={idx}
                className="flex-1 rounded-[3px] transition-all duration-200"
                style={{
                  height: `${barHeight}%`,
                  backgroundColor: active ? barColor : 'rgba(237, 244, 241, 0.14)',
                }}
              />
            );
          })}
        </div>
      </div>

      {/* Horizontal Accessible Range Slider */}
      <div className="relative mt-4">
        <div className="h-2 w-full overflow-hidden rounded-sm bg-white/15">
          <div
            className="h-full rounded-sm bg-gradient-to-r from-[#3B9486] via-[#7DC4B5] to-[#E08B66] transition-all duration-150"
            style={{ width: `${Math.max(2, pct * 100)}%` }}
          />
        </div>
        <input
          type="range"
          min={minimumGuests}
          max={maximumGuests}
          step={step}
          value={clamped}
          onChange={(e) => onChange(Number(e.target.value))}
          aria-label="Select estimated guest count"
          aria-valuemin={minimumGuests}
          aria-valuemax={maximumGuests}
          aria-valuenow={clamped}
          className="volume-slider absolute inset-0 -top-2.5 h-7 w-full"
        />
      </div>

      <div className="mt-2 flex items-center justify-between font-ornament text-[11px] text-[#C5DDD5]">
        <span>
          {minimumGuests} {t.meter.guestsLabel}
        </span>
        <span>
          {t.meter.stepLabel} {step}
        </span>
        <span>
          {maximumGuests.toLocaleString('en-IN')} {t.meter.guestsLabel}
        </span>
      </div>

      {/* Quick Presets */}
      {!compact && (
        <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-white/10 pt-4">
          <span className="mr-1 font-ornament text-[11px] uppercase tracking-[0.18em] text-[#B8D2C9]">
            {t.meter.quickSelect}
          </span>
          {PRESETS.map((preset) => (
            <button
              key={preset}
              type="button"
              onClick={() => onChange(preset)}
              className={cn(
                'rounded-lg border px-3 py-1 font-ornament text-xs font-semibold transition',
                clamped === preset
                  ? 'border-[#E08B66] bg-[#C25E3B] text-white'
                  : 'border-white/20 bg-[#072622] text-[#DCEBE5] hover:border-[#E08B66] hover:text-[#F2B89C]'
              )}
            >
              {preset}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
