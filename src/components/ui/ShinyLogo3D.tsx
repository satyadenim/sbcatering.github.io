import React, { useState } from 'react';
import { cn, resolvePublicAsset } from '@/utils/cn';

interface ShinyLogo3DProps {
  size?: 'sm' | 'md' | 'lg' | 'hero';
  className?: string;
}

export const ShinyLogo3D: React.FC<ShinyLogo3DProps> = ({ size = 'sm', className }) => {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const sizeClass = {
    sm: 'h-11 w-11 rounded-lg',
    md: 'h-14 w-14 rounded-xl',
    lg: 'h-24 w-24 rounded-2xl',
    hero: 'h-28 w-28 sm:h-32 sm:w-32 rounded-2xl',
  }[size];

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -py * 16, ry: px * 18 });
  };

  const reset = () => setTilt({ rx: 0, ry: 0 });

  return (
    <div
      onMouseMove={handleMove}
      onMouseLeave={reset}
      className={cn(
        'relative inline-flex shrink-0 items-center justify-center overflow-hidden shadow-[0_10px_24px_-8px_rgba(8,46,42,0.45)] transition-transform duration-200 ease-out [transform-style:preserve-3d]',
        sizeClass,
        className
      )}
      style={{
        transform: `perspective(520px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
      }}
    >
      <img
        src={resolvePublicAsset('./images/sbc-logo-emerald.svg')}
        alt="Shree Balaji Caterers Emerald & Copper Emblem"
        className="relative z-10 h-full w-full object-contain"
      />
      {/* Subtle diagonal copper specular sweep */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -inset-full z-20 animate-logo-shine bg-[linear-gradient(115deg,transparent_42%,rgba(255,241,230,0.32)_50%,transparent_58%)]"
      />
    </div>
  );
};
