import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Pause, Play, Sparkles } from 'lucide-react';
import { businessConfig } from '@/config/business';
import { useReducedMotion } from '@/hooks/useMotionAndWebGL';
import { useTranslation } from '@/hooks/useTranslation';
import { cn, resolvePublicAsset } from '@/utils/cn';

interface ThaliHotspot {
  id: string;
  name: string;
  portionHint: string;
  x: number;
  y: number;
  size: number;
}

const THALI_HOTSPOTS: ThaliHotspot[] = [
  { id: 'biryani', name: 'Saffron Dum Biryani', portionHint: '200–250 g / person', x: 50, y: 50, size: 28 },
  { id: 'paneer-butter-masala', name: 'Paneer Butter Masala', portionHint: '140 g / person', x: 30, y: 31, size: 20 },
  { id: 'dal-makhani', name: 'Dal Makhani', portionHint: '130 g / person', x: 50, y: 20, size: 20 },
  { id: 'palak-paneer', name: 'Palak Paneer', portionHint: '140 g / person', x: 70, y: 31, size: 20 },
  { id: 'gulab-jamun', name: 'Gulab Jamun', portionHint: '80 g / person', x: 22, y: 50, size: 19 },
  { id: 'raita', name: 'Fresh Raita', portionHint: '80 ml / person', x: 78, y: 50, size: 19 },
  { id: 'garlic-naan', name: 'Butter Garlic Naan', portionHint: '90 g / person', x: 35, y: 74, size: 24 },
  { id: 'papad', name: 'Masala Papad & Salad', portionHint: 'Complementary side', x: 63, y: 74, size: 20 },
];

interface SpinningThaliShowcaseProps {
  className?: string;
}

export const SpinningThaliShowcase: React.FC<SpinningThaliShowcaseProps> = ({ className }) => {
  const { t } = useTranslation();
  const reducedMotion = useReducedMotion();
  const [paused, setPaused] = useState(false);
  const [hoveredThali, setHoveredThali] = useState(false);
  const [activeDish, setActiveDish] = useState<ThaliHotspot | null>(null);

  const thaliSrc = resolvePublicAsset(businessConfig.customThaliImage || './images/royal-thali.webp');
  const isSpinning = !paused && !hoveredThali && !reducedMotion;

  return (
    <div
      className={cn(
        'relative mx-auto flex w-full max-w-[540px] flex-col items-center justify-center',
        className
      )}
    >
      {/* Signature Jharokha Arch Courtyard Frame */}
      <div className="courtyard-arch-frame relative flex w-full flex-col items-center px-5 pb-6 pt-8 sm:px-8 sm:pb-8 sm:pt-10">
        {/* Inner thin emerald hairline arch */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-2.5 rounded-b-xl rounded-t-full border border-emeraldCourtyard/15 dark:border-gold/15"
        />

        {/* Circular Outer Terracotta Dotted Ring */}
        <div
          className="relative aspect-square w-full max-w-[430px] rounded-full p-2.5 sm:p-3.5"
          onMouseEnter={() => setHoveredThali(true)}
          onMouseLeave={() => {
            setHoveredThali(false);
            setActiveDish(null);
          }}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-full border border-dashed border-gold/45 animate-spin-ultra-slow"
          />

          {/* Slowly Spinning Thali Disc */}
          <div
            className={cn(
              'relative h-full w-full rounded-full transition-transform duration-500 ease-out will-change-transform',
              activeDish ? 'scale-[1.03]' : hoveredThali ? 'scale-[1.02]' : 'scale-100'
            )}
          >
            <div
              className="relative h-full w-full rounded-full animate-spin-thali"
              style={{
                animationPlayState: isSpinning ? 'running' : 'paused',
              }}
            >
              <img
                src={thaliSrc}
                alt="Royal Indian Brass Thali filled with Biryani, Paneer Butter Masala, Dal Makhani, Palak Paneer, Gulab Jamun, Raita, and Garlic Naan"
                className="h-full w-full select-none rounded-full object-contain drop-shadow-[0_24px_38px_rgba(8,46,42,0.42)] transition-all duration-500"
                draggable={false}
              />

              {/* Interactive Hover-to-Zoom Dish Hotspots */}
              {!businessConfig.customThaliImage &&
                THALI_HOTSPOTS.map((dish) => {
                  const isActive = activeDish?.id === dish.id;
                  return (
                    <Link
                      key={dish.id}
                      to="/menu"
                      onMouseEnter={() => setActiveDish(dish)}
                      onFocus={() => {
                        setHoveredThali(true);
                        setActiveDish(dish);
                      }}
                      onBlur={() => setActiveDish(null)}
                      aria-label={`${dish.name} — ${dish.portionHint}. View in menu.`}
                      style={{
                        left: `${dish.x}%`,
                        top: `${dish.y}%`,
                        width: `${dish.size}%`,
                        height: `${dish.size}%`,
                      }}
                      className={cn(
                        'group absolute -translate-x-1/2 -translate-y-1/2 rounded-full transition-all duration-300 focus-visible:outline-none',
                        isActive
                          ? 'z-30 scale-[1.32] ring-2 ring-gold shadow-[0_0_22px_rgba(194,94,59,0.55)]'
                          : 'z-10 hover:z-30 hover:scale-[1.28]'
                      )}
                    >
                      <span
                        aria-hidden="true"
                        className={cn(
                          'pointer-events-none absolute inset-0 overflow-hidden rounded-full border-2 border-gold opacity-0 transition-opacity duration-300',
                          isActive ? 'opacity-100' : 'group-hover:opacity-100'
                        )}
                        style={{
                          backgroundImage: `url("${thaliSrc}")`,
                          backgroundSize: `${Math.round(10000 / dish.size)}% ${Math.round(10000 / dish.size)}%`,
                          backgroundPosition: `${dish.x}% ${dish.y}%`,
                          backgroundRepeat: 'no-repeat',
                        }}
                      />
                    </Link>
                  );
                })}
            </div>
          </div>
        </div>

        {/* Upright Architectural Control Bar inside base of arch */}
        <div className="relative z-20 mt-4 flex w-full flex-wrap items-center justify-center gap-2">
          {activeDish ? (
            <Link
              to="/menu"
              className="inline-flex items-center gap-2 rounded-lg border border-gold/55 bg-charcoal-card px-4 py-2 text-xs shadow-sm transition hover:border-gold"
            >
              <Sparkles className="h-3.5 w-3.5 text-gold" />
              <span className="font-semibold text-ivory">{activeDish.name}</span>
              <span className="text-saffron font-medium">• {activeDish.portionHint}</span>
              <ArrowRight className="h-3.5 w-3.5 text-gold" />
            </Link>
          ) : (
            <div className="inline-flex items-center gap-2 rounded-lg border border-charcoal-border/20 bg-charcoal-card/90 px-3.5 py-2 text-[11px] font-medium text-ivory-muted">
              <Sparkles className="h-3.5 w-3.5 text-gold" />
              <span>Hover any dish on the Thali to zoom</span>
            </div>
          )}

          {!reducedMotion && (
            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              aria-label={paused ? 'Resume thali rotation' : 'Pause thali rotation'}
              className="inline-flex items-center gap-1.5 rounded-lg border border-maroon/30 bg-maroon px-3.5 py-2 text-[11px] font-semibold text-[#FBF8F1] transition hover:bg-maroon-rich"
            >
              {paused ? <Play className="h-3 w-3" /> : <Pause className="h-3 w-3" />}
              {paused ? t.hero.rotate : t.hero.pause}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
