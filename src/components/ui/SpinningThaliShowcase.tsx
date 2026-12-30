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
  { id: 'basmati-rice', name: 'Steamed Basmati Rice', portionHint: '150–180 g / person', x: 50, y: 47, size: 32 },
  { id: 'paneer-curry', name: 'Paneer Tikka Masala', portionHint: '140 g / person', x: 30, y: 23, size: 22 },
  { id: 'mint-curry', name: 'Palak / Herb Gravy', portionHint: '130 g / person', x: 53, y: 17, size: 20 },
  { id: 'butter-masala', name: 'Shahi Butter Masala', portionHint: '140 g / person', x: 73, y: 25, size: 20 },
  { id: 'saag-paneer', name: 'Matar / Saag Sabzi', portionHint: '130 g / person', x: 84, y: 43, size: 20 },
  { id: 'kadhai-masala', name: 'Kadhai Signature Dish', portionHint: '140 g / person', x: 80, y: 66, size: 22 },
  { id: 'royal-curry', name: 'Rich Festive Gravy', portionHint: '150 g / person', x: 54, y: 81, size: 25 },
  { id: 'raita', name: 'Tadka Fresh Raita', portionHint: '80 ml / person', x: 27, y: 71, size: 22 },
  { id: 'naan-stack', name: 'Tandoori Naan & Roti', portionHint: '90 g / person', x: 19, y: 41, size: 22 },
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

  const thaliSrc = resolvePublicAsset(businessConfig.customThaliImage || './images/royal-thali-v2.webp');
  const isSpinning = !paused && !hoveredThali && !reducedMotion;

  return (
    <div
      className={cn(
        'relative mx-auto flex w-full max-w-[540px] flex-col items-center justify-center',
        className
      )}
    >
      {/* Signature Jharokha Arch Frame in Midnight Navy, Jewel Emerald & Champagne Gold */}
      <div className="courtyard-arch-frame relative flex w-full flex-col items-center px-5 pb-6 pt-8 sm:px-8 sm:pb-8 sm:pt-10">
        {/* Inner thin emerald hairline arch */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-2.5 rounded-b-xl rounded-t-full border border-[#087F5B]/25 dark:border-[#E6C78B]/20"
        />

        {/* Circular Outer Champagne Gold Dotted Ring */}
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
            className="pointer-events-none absolute inset-0 rounded-full border-2 border-dashed border-[#E6C78B]/75 animate-spin-ultra-slow"
          />

          {/* Subtle champagne metallic glow behind platter */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-4 rounded-full bg-[radial-gradient(circle,rgba(230,199,139,0.28)_0%,rgba(8,127,91,0.12)_55%,transparent_76%)] blur-xl"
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
                alt="Colorful Indian Thali platter with Basmati Rice, Paneer Curries, Green Herb Gravy, Raita, and Tandoori Naan"
                className="h-full w-full select-none rounded-full object-contain shadow-[0_24px_46px_-10px_rgba(16,24,39,0.58)] ring-2 ring-[#E6C78B]/75 transition-all duration-500"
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
                          ? 'z-30 scale-[1.3] ring-2 ring-[#E6C78B] shadow-[0_0_24px_rgba(230,199,139,0.65)]'
                          : 'z-10 hover:z-30 hover:scale-[1.26]'
                      )}
                    >
                      <span
                        aria-hidden="true"
                        className={cn(
                          'pointer-events-none absolute inset-0 overflow-hidden rounded-full border-2 border-[#E6C78B] opacity-0 transition-opacity duration-300',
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
              className="inline-flex items-center gap-2 rounded-lg border border-[#E6C78B] bg-[#101827] px-4 py-2 text-xs text-white shadow-sm transition hover:bg-[#087F5B]"
            >
              <Sparkles className="h-3.5 w-3.5 text-[#E6C78B]" />
              <span className="font-semibold">{activeDish.name}</span>
              <span className="font-medium text-[#E6C78B]">• {activeDish.portionHint}</span>
              <ArrowRight className="h-3.5 w-3.5 text-[#E6C78B]" />
            </Link>
          ) : (
            <div className="inline-flex items-center gap-2 rounded-lg border border-[#101827]/15 bg-white/95 px-3.5 py-2 text-[11px] font-medium text-[#101827] shadow-sm dark:border-[#E6C78B]/35 dark:bg-[#101827]/90 dark:text-[#F8F9FC]">
              <Sparkles className="h-3.5 w-3.5 text-[#087F5B] dark:text-[#E6C78B]" />
              <span>Hover any dish on the Thali to zoom</span>
            </div>
          )}

          {!reducedMotion && (
            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              aria-label={paused ? 'Resume thali rotation' : 'Pause thali rotation'}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#087F5B] px-3.5 py-2 text-[11px] font-semibold text-white shadow-sm transition hover:bg-[#0B966C]"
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
