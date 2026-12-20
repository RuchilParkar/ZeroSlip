import { useEffect, useRef, useState } from 'react';
import { animate, motion, useReducedMotion } from 'framer-motion';
import { Heart, MapPin } from 'lucide-react';
import { COUPLE_CONFIG } from '../data/couple';

const ARC_PATH = 'M 36 132 Q 320 12 604 132';

export function DistanceShowcase() {
  const shouldReduceMotion = useReducedMotion();
  const pathRef = useRef<SVGPathElement>(null);

  const [displayDistance, setDisplayDistance] = useState(
    shouldReduceMotion ? COUPLE_CONFIG.distanceKm : 0,
  );
  const [heartPos, setHeartPos] = useState({ x: 320, y: 72 });

  // Animated count-up to 1,618 km
  useEffect(() => {
    if (shouldReduceMotion) {
      setDisplayDistance(COUPLE_CONFIG.distanceKm);
      return;
    }

    const controls = animate(0, COUPLE_CONFIG.distanceKm, {
      duration: 2.1,
      delay: 0.35,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => {
        setDisplayDistance(Math.round(latest));
      },
    });

    return () => controls.stop();
  }, [shouldReduceMotion]);

  // Tiny heart travelling smoothly along the dotted SVG curve
  useEffect(() => {
    const pathEl = pathRef.current;
    if (!pathEl) return;

    const totalLength = pathEl.getTotalLength();
    if (shouldReduceMotion) {
      const midpoint = pathEl.getPointAtLength(totalLength * 0.5);
      setHeartPos({ x: midpoint.x, y: midpoint.y });
      return;
    }

    let rafId = 0;
    const durationMs = 5200;
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = (now - startTime) % durationMs;
      const rawT = elapsed / durationMs;
      // Smooth sine ease in-out along the curve from left to right
      const easedT = 0.5 - 0.5 * Math.cos(Math.PI * rawT);
      const pt = pathEl.getPointAtLength(easedT * totalLength);
      setHeartPos({ x: pt.x, y: pt.y });
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [shouldReduceMotion]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
      className="relative mx-auto w-full max-w-4xl rounded-3xl border border-rose-500/15 bg-[#120b0f]/75 px-5 py-8 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.85)] backdrop-blur-xl sm:px-10 sm:py-11"
    >
      {/* Subtle warm radial glow behind the arc */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-3xl bg-[radial-gradient(ellipse_60%_45%_at_50%_30%,rgba(251,191,36,0.06),transparent)]"
      />

      <div className="relative flex flex-col items-center">
        {/* Desktop & Tablet Curved Route SVG */}
        <div className="relative w-full">
          <svg
            viewBox="0 0 640 164"
            fill="none"
            aria-hidden="true"
            className="mx-auto h-32 w-full overflow-visible sm:h-44"
          >
            <defs>
              <linearGradient id="distanceArcGradient" x1="36" y1="132" x2="604" y2="132" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#fb7185" stopOpacity="0.85" />
                <stop offset="50%" stopColor="#fcd34d" stopOpacity="0.95" />
                <stop offset="100%" stopColor="#fb7185" stopOpacity="0.85" />
              </linearGradient>
              <filter id="distanceGlow" x="-20%" y="-40%" width="140%" height="180%">
                <feGaussianBlur stdDeviation="4" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Soft glowing under-path */}
            <motion.path
              d={ARC_PATH}
              stroke="url(#distanceArcGradient)"
              strokeWidth="3"
              strokeLinecap="round"
              filter="url(#distanceGlow)"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 0.24 }}
              transition={{ duration: 1.4, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            />

            {/* Animated dotted curved line */}
            <motion.path
              ref={pathRef}
              d={ARC_PATH}
              stroke="url(#distanceArcGradient)"
              strokeWidth="2"
              strokeLinecap="round"
              strokeDasharray="3 9"
              initial={{ opacity: 0 }}
              animate={{
                opacity: 0.95,
                strokeDashoffset: shouldReduceMotion ? 0 : [0, -48],
              }}
              transition={{
                opacity: { duration: 0.9, delay: 0.35 },
                strokeDashoffset: {
                  duration: 3,
                  repeat: Infinity,
                  ease: 'linear',
                },
              }}
            />

            {/* City endpoint anchors */}
            <g>
              <circle cx="36" cy="132" r="9" fill="#fb7185" fillOpacity="0.14" />
              <circle cx="36" cy="132" r="4" fill="#fda4af" />
            </g>
            <g>
              <circle cx="604" cy="132" r="9" fill="#fb7185" fillOpacity="0.14" />
              <circle cx="604" cy="132" r="4" fill="#fda4af" />
            </g>

            {/* Tiny heart travelling along the arc */}
            <g transform={`translate(${heartPos.x}, ${heartPos.y})`} filter="url(#distanceGlow)">
              <circle r="10" fill="#fb7185" fillOpacity="0.18" />
              <path
                d="M0 4.6C-0.3 4.6 -0.6 4.48 -0.82 4.28C-3.45 1.9 -5.2 0.3 -5.2 -1.65C-5.2 -3.22 -3.98 -4.4 -2.42 -4.4C-1.45 -4.4 -0.56 -3.91 0 -3.15C0.56 -3.91 1.45 -4.4 2.42 -4.4C3.98 -4.4 5.2 -3.22 5.2 -1.65C5.2 0.3 3.45 1.9 0.82 4.28C0.6 4.48 0.3 4.6 0 4.6Z"
                fill="#fda4af"
                stroke="#ffe4e6"
                strokeWidth="0.6"
              />
            </g>
          </svg>

          {/* Center Distance Count-up */}
          <div className="pointer-events-none -mt-8 flex flex-col items-center text-center sm:-mt-16">
            <div className="flex items-baseline gap-2">
              <span className="font-serif text-4xl font-medium tracking-tight text-amber-300 tabular-nums drop-shadow-[0_0_24px_rgba(251,191,36,0.28)] sm:text-6xl">
                {displayDistance.toLocaleString('en-US')}
              </span>
              <span className="font-serif text-2xl font-medium text-amber-200/90 sm:text-3xl">
                km
              </span>
            </div>
            <p className="mt-2 text-sm tracking-wide text-stone-300/90 sm:text-base">
              is all that&apos;s between us
            </p>
          </div>
        </div>

        {/* Left & Right City / Name Endpoints */}
        <div className="mt-7 grid w-full grid-cols-2 items-start gap-4 border-t border-rose-500/15 pt-6 sm:mt-8 sm:px-2">
          <div className="flex flex-col items-start text-left">
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-rose-300/85">
              <MapPin className="h-3.5 w-3.5" strokeWidth={1.75} />
              Origin
            </span>
            <h2 className="mt-1 font-serif text-xl font-medium text-stone-100 sm:text-2xl">
              {COUPLE_CONFIG.originCity}
            </h2>
            <p className="mt-0.5 text-sm text-stone-400">{COUPLE_CONFIG.yourName}</p>
          </div>

          <div className="flex flex-col items-end text-right">
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-rose-300/85">
              Destination
              <Heart className="h-3.5 w-3.5 text-rose-300" strokeWidth={1.75} />
            </span>
            <h2 className="mt-1 font-serif text-xl font-medium text-stone-100 sm:text-2xl">
              {COUPLE_CONFIG.destinationCity}
            </h2>
            <p className="mt-0.5 text-sm text-stone-400">{COUPLE_CONFIG.herName}</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
