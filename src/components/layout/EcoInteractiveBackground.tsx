import React, { useEffect, useState } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface FloatingLeaf {
  id: number;
  left: string;
  top: string;
  size: number;
  rotation: number;
  duration: number;
  delay: number;
  opacity: number;
  variant: 'leaf' | 'seed' | 'recycle';
}

const FLOATING_ELEMENTS: FloatingLeaf[] = [
  { id: 1, left: '4%', top: '12%', size: 38, rotation: -18, duration: 14, delay: 0, opacity: 0.18, variant: 'leaf' },
  { id: 2, left: '91%', top: '8%', size: 46, rotation: 25, duration: 17, delay: 1.5, opacity: 0.16, variant: 'leaf' },
  { id: 3, left: '86%', top: '34%', size: 32, rotation: -35, duration: 15, delay: 2.2, opacity: 0.14, variant: 'recycle' },
  { id: 4, left: '7%', top: '46%', size: 28, rotation: 40, duration: 16, delay: 0.8, opacity: 0.15, variant: 'seed' },
  { id: 5, left: '93%', top: '64%', size: 42, rotation: -15, duration: 18, delay: 3.1, opacity: 0.17, variant: 'leaf' },
  { id: 6, left: '3%', top: '78%', size: 36, rotation: 22, duration: 15, delay: 1.9, opacity: 0.16, variant: 'recycle' },
  { id: 7, left: '48%', top: '18%', size: 26, rotation: 12, duration: 19, delay: 2.7, opacity: 0.11, variant: 'seed' },
  { id: 8, left: '78%', top: '88%', size: 34, rotation: -28, duration: 16, delay: 0.5, opacity: 0.15, variant: 'leaf' },
];

export const EcoInteractiveBackground: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const [mousePos, setMousePos] = useState<{ x: number; y: number }>({ x: 50, y: 25 });
  const [pulseRipples, setPulseRipples] = useState<
    { id: number; x: number; y: number }[]
  >([]);

  useEffect(() => {
    if (prefersReducedMotion) return;

    const handleMouseMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth) * 100;
      const y = (e.clientY / window.innerHeight) * 100;
      setMousePos({ x, y });
    };

    const handleClick = (e: MouseEvent) => {
      // Only trigger subtle leaf ripple if not clicking a button/link/input
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.closest('button') ||
          target.closest('a') ||
          target.closest('input') ||
          target.closest('canvas'))
      ) {
        return;
      }
      const id = Date.now();
      setPulseRipples((prev) => [
        ...prev.slice(-3),
        { id, x: e.clientX, y: e.clientY },
      ]);
      window.setTimeout(() => {
        setPulseRipples((prev) => prev.filter((r) => r.id !== id));
      }, 1100);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('click', handleClick, { passive: true });
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('click', handleClick);
    };
  }, [prefersReducedMotion]);

  const offsetX = prefersReducedMotion ? 0 : (mousePos.x - 50) * 0.35;
  const offsetY = prefersReducedMotion ? 0 : (mousePos.y - 50) * 0.35;

  return (
    <div
      className="fixed inset-0 pointer-events-none overflow-hidden z-0 select-none"
      aria-hidden="true"
    >
      {/* 1. Base Organic Mesh & Botanical Grid Pattern */}
      <div
        className="absolute inset-0 opacity-75 transition-transform duration-700 ease-out"
        style={{
          backgroundImage: `
            radial-gradient(circle at ${mousePos.x}% ${mousePos.y}%, rgba(132, 204, 22, 0.13) 0%, rgba(53, 135, 74, 0.05) 28%, transparent 60%),
            radial-gradient(circle at 12% 18%, rgba(101, 168, 76, 0.14) 0%, transparent 45%),
            radial-gradient(circle at 88% 42%, rgba(53, 135, 74, 0.11) 0%, transparent 48%),
            radial-gradient(circle at 20% 82%, rgba(132, 204, 22, 0.10) 0%, transparent 50%)
          `,
        }}
      />

      {/* 2. Subtle Eco Topographic Contour & Leaf Dot Matrix */}
      <svg
        className="absolute inset-0 w-full h-full opacity-[0.35]"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern
            id="eco-botanical-grid"
            width="64"
            height="64"
            patternUnits="userSpaceOnUse"
          >
            <circle cx="8" cy="8" r="1.4" fill="#35874A" fillOpacity="0.28" />
            <circle cx="40" cy="40" r="1.2" fill="#65A84C" fillOpacity="0.22" />
            <path
              d="M32 14C28 14 25 17 25 21C29 21 32 18 32 14Z"
              fill="#65A84C"
              fillOpacity="0.14"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#eco-botanical-grid)" />
      </svg>

      {/* 3. Corner Botanical Canopy Accents (Inspired by EcoCampus Design Reference) */}
      <svg
        className="absolute -top-6 -left-6 w-48 sm:w-64 h-48 sm:h-64 text-eco-leaf/20 transition-transform duration-500 ease-out"
        style={{
          transform: `translate3d(${offsetX * -0.5}px, ${offsetY * -0.5}px, 0)`,
        }}
        viewBox="0 0 200 200"
        fill="none"
      >
        <path
          d="M0 0C70 10 120 50 140 120C80 115 30 75 0 0Z"
          fill="currentColor"
        />
        <path
          d="M20 0C95 5 155 35 180 90C125 90 65 55 20 0Z"
          fill="#35874A"
          fillOpacity="0.14"
        />
        <path
          d="M0 30C45 45 80 85 90 145C45 135 15 95 0 30Z"
          fill="#84CC16"
          fillOpacity="0.18"
        />
      </svg>

      <svg
        className="absolute -top-6 -right-6 w-52 sm:w-72 h-52 sm:h-72 text-eco-leaf/20 transition-transform duration-500 ease-out"
        style={{
          transform: `translate3d(${offsetX * 0.5}px, ${offsetY * -0.5}px, 0)`,
        }}
        viewBox="0 0 220 220"
        fill="none"
      >
        <path
          d="M220 0C140 12 85 55 65 130C130 125 185 80 220 0Z"
          fill="currentColor"
        />
        <path
          d="M220 35C165 52 125 95 115 160C165 148 200 105 220 35Z"
          fill="#84CC16"
          fillOpacity="0.16"
        />
      </svg>

      {/* 4. Interactive Parallax Floating EcoCampus Badges & Leaves */}
      {FLOATING_ELEMENTS.map((item, index) => {
        const depth = (index % 3) + 1;
        const moveX = offsetX * depth * 0.65;
        const moveY = offsetY * depth * 0.65;

        return (
          <div
            key={item.id}
            className="absolute transition-transform duration-300 ease-out"
            style={{
              left: item.left,
              top: item.top,
              opacity: item.opacity,
              transform: `translate3d(${moveX}px, ${moveY}px, 0) rotate(${item.rotation}deg)`,
            }}
          >
            <div
              className={prefersReducedMotion ? '' : 'animate-eco-float'}
              style={{
                width: item.size,
                height: item.size,
                animationDuration: `${item.duration}s`,
                animationDelay: `${item.delay}s`,
              }}
            >
              {item.variant === 'leaf' && (
                <svg viewBox="0 0 48 48" fill="none" className="w-full h-full">
                  <path
                    d="M38 10C22 10 12 18 10 36C22 36 34 28 38 10Z"
                    fill="#65A84C"
                  />
                  <path
                    d="M10 36C18 28 26 20 36 12"
                    stroke="#14532D"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                </svg>
              )}
              {item.variant === 'recycle' && (
                <svg viewBox="0 0 48 48" fill="none" className="w-full h-full">
                  <circle
                    cx="24"
                    cy="24"
                    r="18"
                    stroke="#35874A"
                    strokeWidth="3"
                    strokeDasharray="6 4"
                  />
                  <path
                    d="M24 14L32 28H16L24 14Z"
                    stroke="#84CC16"
                    strokeWidth="3"
                    strokeLinejoin="round"
                  />
                </svg>
              )}
              {item.variant === 'seed' && (
                <svg viewBox="0 0 48 48" fill="none" className="w-full h-full">
                  <circle cx="24" cy="24" r="10" fill="#84CC16" />
                  <circle
                    cx="24"
                    cy="24"
                    r="17"
                    stroke="#65A84C"
                    strokeWidth="2"
                  />
                </svg>
              )}
            </div>
          </div>
        );
      })}

      {/* 5. Click Eco Ripple Sprouts */}
      {pulseRipples.map((r) => (
        <div
          key={r.id}
          className="fixed -translate-x-1/2 -translate-y-1/2 pointer-events-none animate-ping"
          style={{ left: r.x, top: r.y, animationDuration: '1s' }}
        >
          <div className="w-10 h-10 rounded-full border-2 border-eco-leaf/50 bg-eco-lime/20" />
        </div>
      ))}
    </div>
  );
};
