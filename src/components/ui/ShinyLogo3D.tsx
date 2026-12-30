import React, { useState } from 'react';
import { cn, resolvePublicAsset } from '@/utils/cn';

interface ShinyLogo3DProps {
  size?: 'sm' | 'md' | 'lg' | 'hero';
  className?: string;
}

/**
 * Interactive 3D glossy metallic medallion displaying the official
 * Shree Balaji Caterers circular crest with a beveled Champagne Gold (#E6C78B)
 * & Jewel Emerald (#087F5B) rim, curved glass dome highlight, and perspective tilt.
 */
export const ShinyLogo3D: React.FC<ShinyLogo3DProps> = ({ size = 'sm', className }) => {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 25 });

  const sizeClass = {
    sm: 'h-12 w-12 p-[2.5px]',
    md: 'h-16 w-16 p-[3px]',
    lg: 'h-24 w-24 p-[4px]',
    hero: 'h-28 w-28 sm:h-32 sm:w-32 p-[5px]',
  }[size];

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: -(py - 0.5) * 24,
      ry: (px - 0.5) * 26,
      gx: px * 100,
      gy: py * 100,
    });
  };

  const reset = () => setTilt({ rx: 0, ry: 0, gx: 50, gy: 25 });

  return (
    <div
      onMouseMove={handleMove}
      onMouseLeave={reset}
      className={cn(
        'relative inline-flex shrink-0 items-center justify-center rounded-full transition-transform duration-200 ease-out [transform-style:preserve-3d]',
        'bg-[conic-gradient(from_140deg,#B58F48_0%,#FFF0C9_18%,#E6C78B_36%,#087F5B_52%,#E6C78B_68%,#FFF0C9_84%,#B58F48_100%)]',
        'shadow-[0_10px_24px_-6px_rgba(16,24,39,0.55),0_2px_6px_rgba(230,199,139,0.35),inset_0_1px_2px_rgba(255,255,255,0.65)]',
        sizeClass,
        className
      )}
      style={{
        transform: `perspective(600px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
      }}
    >
      {/* Inner recessed dark navy collar */}
      <div className="relative h-full w-full overflow-hidden rounded-full border border-[#101827]/25 bg-[#FBF6EA] shadow-[inset_0_2px_6px_rgba(16,24,39,0.28)]">
        <img
          src={resolvePublicAsset('./images/sbc-logo-crest.png')}
          alt="Shree Balaji Caterers 3D Glossy Crest Logo"
          className="relative z-10 h-full w-full scale-[1.03] rounded-full object-cover"
          draggable={false}
        />

        {/* Curved glass dome top highlight (gives true 3D epoxy/enamel gloss) */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-[6%] top-[3%] z-20 h-[44%] rounded-full bg-gradient-to-b from-white/55 via-white/15 to-transparent"
        />

        {/* Interactive specular sheen tracking mouse cursor */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20 rounded-full opacity-55 mix-blend-soft-light transition-opacity duration-200"
          style={{
            background: `radial-gradient(circle at ${tilt.gx}% ${tilt.gy}%, rgba(255,255,255,0.95) 0%, rgba(230,199,139,0.35) 35%, transparent 72%)`,
          }}
        />

        {/* Subtle animated diagonal glossy sweep */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -inset-full z-30 animate-logo-shine bg-[linear-gradient(115deg,transparent_42%,rgba(255,250,235,0.58)_50%,transparent_58%)]"
        />

        {/* Soft bottom inner bounce shadow for spherical depth */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20 rounded-full shadow-[inset_0_-6px_12px_rgba(16,24,39,0.28)]"
        />
      </div>
    </div>
  );
};
