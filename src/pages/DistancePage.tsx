import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Clock, Footprints, Heart, MapPin, Plane, Send, TrainFront } from 'lucide-react';
import { THOUGHTS_ACROSS_THE_MILES } from '../config.js';
import { COUPLE_CONFIG } from '../data/couple';

interface FloatingHeart {
  id: number;
  xOffset: number;
  driftX: number;
  scale: number;
  duration: number;
  delay: number;
}

const IST_FORMATTER = new Intl.DateTimeFormat('en-IN', {
  timeZone: 'Asia/Kolkata',
  hour: '2-digit',
  minute: '2-digit',
  second: '2-digit',
  hour12: true,
});

const IST_DATE_FORMATTER = new Intl.DateTimeFormat('en-IN', {
  timeZone: 'Asia/Kolkata',
  weekday: 'short',
  day: 'numeric',
  month: 'short',
});

export function DistancePage() {
  const shouldReduceMotion = useReducedMotion();
  const [now, setNow] = useState(() => Date.now());
  const [thoughtIndex, setThoughtIndex] = useState<number | null>(null);
  const [floatingHearts, setFloatingHearts] = useState<FloatingHeart[]>([]);

  // Live clock + live heartbeat counter tick
  useEffect(() => {
    const interval = window.setInterval(() => {
      setNow(Date.now());
    }, 500);
    return () => window.clearInterval(interval);
  }, []);

  const distanceKm = COUPLE_CONFIG.distanceKm;
  const walkDays = Math.round(distanceKm / 50); // ~5 km/h for ~10 hrs/day
  const trainHours = Math.round(distanceKm / 52); // ~52 km/h express rail average
  const flightHours = (distanceKm / 650).toFixed(1); // ~2.5 hours BOM -> BBI

  const startMs = new Date(COUPLE_CONFIG.startDate).getTime();
  const elapsedSeconds = Math.max(0, (now - startMs) / 1000);
  const heartbeats = Math.floor(elapsedSeconds * 1.2); // 72 bpm = 1.2 beats/sec

  const currentTime = IST_FORMATTER.format(now);
  const currentDate = IST_DATE_FORMATTER.format(now);

  const handleSendThought = () => {
    if (THOUGHTS_ACROSS_THE_MILES.length === 0) return;

    setThoughtIndex((prev) => {
      if (THOUGHTS_ACROSS_THE_MILES.length === 1) return 0;
      let next = Math.floor(Math.random() * THOUGHTS_ACROSS_THE_MILES.length);
      if (next === prev) {
        next = (next + 1) % THOUGHTS_ACROSS_THE_MILES.length;
      }
      return next;
    });

    if (shouldReduceMotion) return;

    const batchBase = Date.now() + Math.random();
    const spawned: FloatingHeart[] = Array.from({ length: 7 }, (_, i) => ({
      id: batchBase + i,
      xOffset: (i - 3) * 22 + (Math.random() * 14 - 7),
      driftX: (Math.random() - 0.5) * 44,
      scale: 0.75 + Math.random() * 0.55,
      duration: 1.8 + Math.random() * 0.9,
      delay: i * 0.06,
    }));

    setFloatingHearts((prev) => [...prev.slice(-14), ...spawned]);

    window.setTimeout(() => {
      const spawnedIds = new Set(spawned.map((h) => h.id));
      setFloatingHearts((prev) => prev.filter((h) => !spawnedIds.has(h.id)));
    }, 3000);
  };

  const activeThought =
    thoughtIndex !== null ? THOUGHTS_ACROSS_THE_MILES[thoughtIndex] : null;

  return (
    <main className="relative overflow-x-clip">
      {/* Ambient top glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-10 -z-10 mx-auto h-96 max-w-4xl rounded-full bg-rose-500/[0.07] blur-3xl"
      />

      <section className="mx-auto max-w-5xl px-4 pb-24 pt-14 sm:px-6 sm:pt-20 lg:px-8">
        {/* Page Header */}
        <motion.header
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-rose-400/25 bg-rose-500/10 px-4 py-1 text-xs font-medium tracking-wide text-rose-200/90">
            <MapPin className="h-3.5 w-3.5 text-rose-300" strokeWidth={1.75} />
            Across the Map
          </span>

          <h1 className="mt-5 font-serif text-4xl font-medium tracking-tight text-stone-50 sm:text-6xl">
            Every Mile Between Us
          </h1>

          <p className="mt-4 text-base leading-relaxed text-stone-300/80 sm:text-lg">
            Two cities on opposite coasts, sharing the same sky and every single heartbeat.
          </p>
        </motion.header>

        {/* Stylized Map-Like Dark Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="relative mt-12 overflow-hidden rounded-3xl border border-rose-500/20 bg-[#110a0f]/90 p-6 shadow-[0_28px_70px_-24px_rgba(0,0,0,0.92)] backdrop-blur-xl sm:p-10"
        >
          {/* Subtle dark cartographic grid */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-30"
            style={{
              backgroundImage:
                'linear-gradient(to right, rgba(244,63,94,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(244,63,94,0.08) 1px, transparent 1px)',
              backgroundSize: '36px 36px',
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_50%_45%,rgba(251,191,36,0.05),transparent)]"
          />

          {/* Top Map Coordinates Meta */}
          <div className="relative flex flex-wrap items-center justify-between gap-2 text-xs text-stone-400">
            <span className="font-mono tracking-wide">19.0760° N, 72.8777° E</span>
            <span className="rounded-full border border-amber-300/25 bg-amber-400/10 px-3 py-0.5 text-[11px] font-medium text-amber-200/90">
              West Coast ↔ East Coast
            </span>
            <span className="font-mono tracking-wide">20.2961° N, 85.8245° E</span>
          </div>

          {/* Map Canvas with Glowing Pins & Animated Dashed Arc */}
          <div className="relative mt-4">
            <svg
              viewBox="0 0 760 270"
              fill="none"
              aria-label="Stylized map connecting Mumbai and Bhubaneswar across 1,618 km"
              className="h-52 w-full overflow-visible sm:h-72"
            >
              <defs>
                <linearGradient id="mapArcGrad" x1="140" y1="185" x2="620" y2="152" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#fb7185" />
                  <stop offset="50%" stopColor="#fcd34d" />
                  <stop offset="100%" stopColor="#fb7185" />
                </linearGradient>
                <filter id="pinGlow" x="-60%" y="-60%" width="220%" height="220%">
                  <feGaussianBlur stdDeviation="6" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {/* Subtle topographic contour ellipses */}
              <ellipse
                cx="380"
                cy="165"
                rx="300"
                ry="110"
                stroke="rgba(251,113,133,0.08)"
                strokeDasharray="2 6"
              />
              <ellipse
                cx="380"
                cy="165"
                rx="210"
                ry="76"
                stroke="rgba(252,211,77,0.07)"
                strokeDasharray="2 6"
              />

              {/* Soft arc glow */}
              <motion.path
                d="M 140 185 Q 380 34 620 152"
                stroke="url(#mapArcGrad)"
                strokeWidth="4"
                strokeLinecap="round"
                filter="url(#pinGlow)"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 0.28 }}
                transition={{ duration: 1.4, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              />

              {/* Animated dashed arc */}
              <motion.path
                d="M 140 185 Q 380 34 620 152"
                stroke="url(#mapArcGrad)"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeDasharray="7 8"
                animate={{
                  strokeDashoffset: shouldReduceMotion ? 0 : [0, -60],
                }}
                transition={{
                  duration: 2.8,
                  repeat: Infinity,
                  ease: 'linear',
                }}
              />

              {/* Center Distance Label Pill on Arc */}
              <g transform="translate(380, 74)">
                <rect
                  x="-76"
                  y="-22"
                  width="152"
                  height="40"
                  rx="20"
                  fill="#160d12"
                  fillOpacity="0.94"
                  stroke="#fcd34d"
                  strokeOpacity="0.4"
                />
                <text
                  x="0"
                  y="4"
                  textAnchor="middle"
                  className="fill-amber-300 font-serif text-[20px] font-medium"
                >
                  {distanceKm.toLocaleString('en-US')} km
                </text>
              </g>

              {/* Glowing Pin 1: Mumbai */}
              <g transform="translate(140, 185)">
                {!shouldReduceMotion && (
                  <motion.circle
                    r="24"
                    fill="#fb7185"
                    initial={{ opacity: 0.35, scale: 0.7 }}
                    animate={{ opacity: [0.38, 0, 0.38], scale: [0.7, 1.5, 0.7] }}
                    transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
                  />
                )}
                <circle r="14" fill="#fb7185" fillOpacity="0.22" filter="url(#pinGlow)" />
                <circle r="6" fill="#fda4af" stroke="#fff1f2" strokeWidth="1.5" />
                <text
                  x="0"
                  y="32"
                  textAnchor="middle"
                  className="fill-stone-100 font-serif text-[16px] font-medium"
                >
                  {COUPLE_CONFIG.originCity}
                </text>
                <text
                  x="0"
                  y="50"
                  textAnchor="middle"
                  className="fill-stone-400 text-[12px]"
                >
                  {COUPLE_CONFIG.yourName}
                </text>
              </g>

              {/* Glowing Pin 2: Bhubaneswar */}
              <g transform="translate(620, 152)">
                {!shouldReduceMotion && (
                  <motion.circle
                    r="24"
                    fill="#fb7185"
                    initial={{ opacity: 0.35, scale: 0.7 }}
                    animate={{ opacity: [0.38, 0, 0.38], scale: [0.7, 1.5, 0.7] }}
                    transition={{ duration: 2.8, delay: 1.4, repeat: Infinity, ease: 'easeInOut' }}
                  />
                )}
                <circle r="14" fill="#fb7185" fillOpacity="0.22" filter="url(#pinGlow)" />
                <circle r="6" fill="#fda4af" stroke="#fff1f2" strokeWidth="1.5" />
                <text
                  x="0"
                  y="32"
                  textAnchor="middle"
                  className="fill-stone-100 font-serif text-[16px] font-medium"
                >
                  {COUPLE_CONFIG.destinationCity}
                </text>
                <text
                  x="0"
                  y="50"
                  textAnchor="middle"
                  className="fill-stone-400 text-[12px]"
                >
                  {COUPLE_CONFIG.herName}
                </text>
              </g>
            </svg>
          </div>
        </motion.div>

        {/* Travel & Live Heartbeat Cards */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={{
            hidden: {},
            visible: {
              transition: { staggerChildren: 0.08, delayChildren: 0.25 },
            },
          }}
          className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
        >
          <motion.div
            variants={{
              hidden: { opacity: 0, y: 16 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.55 } },
            }}
            className="rounded-2xl border border-rose-500/15 bg-[#120b0f]/80 p-5 backdrop-blur-md"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-rose-200/80">If I walked</span>
              <Footprints className="h-4 w-4 text-rose-300/80" strokeWidth={1.75} />
            </div>
            <p className="mt-4 font-serif text-2xl font-medium text-stone-100 tabular-nums">
              ~{walkDays} days
            </p>
            <p className="mt-1 text-xs text-stone-400">And I still would, step by step</p>
          </motion.div>

          <motion.div
            variants={{
              hidden: { opacity: 0, y: 16 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.55 } },
            }}
            className="rounded-2xl border border-rose-500/15 bg-[#120b0f]/80 p-5 backdrop-blur-md"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-rose-200/80">By train</span>
              <TrainFront className="h-4 w-4 text-rose-300/80" strokeWidth={1.75} />
            </div>
            <p className="mt-4 font-serif text-2xl font-medium text-stone-100 tabular-nums">
              ~{trainHours} hours
            </p>
            <p className="mt-1 text-xs text-stone-400">Chai, window seats, and your playlist</p>
          </motion.div>

          <motion.div
            variants={{
              hidden: { opacity: 0, y: 16 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.55 } },
            }}
            className="rounded-2xl border border-rose-500/15 bg-[#120b0f]/80 p-5 backdrop-blur-md"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-amber-200/90">By flight</span>
              <Plane className="h-4 w-4 text-amber-300/80" strokeWidth={1.75} />
            </div>
            <p className="mt-4 font-serif text-2xl font-medium text-amber-200 tabular-nums">
              ~{flightHours} hours
            </p>
            <p className="mt-1 text-xs text-stone-400">Just one movie away from a hug</p>
          </motion.div>

          <motion.div
            variants={{
              hidden: { opacity: 0, y: 16 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.55 } },
            }}
            className="rounded-2xl border border-rose-400/25 bg-[#150c12]/85 p-5 backdrop-blur-md"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-rose-200/85">Heartbeats while apart</span>
              <Heart
                className="h-4 w-4 fill-rose-400/40 text-rose-300"
                strokeWidth={1.75}
              />
            </div>
            <p className="mt-4 font-serif text-2xl font-medium text-rose-100 tabular-nums">
              {heartbeats.toLocaleString('en-US')}
            </p>
            <p className="mt-1 text-xs text-stone-400">Live · ~72 bpm thinking of you</p>
          </motion.div>
        </motion.div>

        {/* Live Clocks for Both Cities */}
        <motion.section
          aria-label="Live clocks"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6 rounded-3xl border border-rose-500/15 bg-[#120b0f]/80 p-6 backdrop-blur-xl sm:p-8"
        >
          <div className="grid items-center gap-6 md:grid-cols-[1fr_auto_1fr]">
            <div className="flex items-center justify-between rounded-2xl border border-rose-500/15 bg-[#0e090c]/80 px-5 py-4 md:justify-start md:gap-4">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-rose-400/25 bg-rose-500/10 text-rose-300">
                <Clock className="h-5 w-5" strokeWidth={1.75} />
              </span>
              <div className="text-right md:text-left">
                <p className="text-xs font-medium text-rose-200/80">
                  {COUPLE_CONFIG.originCity} · IST
                </p>
                <p className="mt-0.5 font-serif text-2xl font-medium text-stone-100 tabular-nums">
                  {currentTime}
                </p>
                <p className="text-xs text-stone-400">{currentDate}</p>
              </div>
            </div>

            <div className="text-center">
              <p className="font-serif text-lg font-medium text-rose-100 sm:text-xl">
                Same time, different places 🤍
              </p>
              <p className="mt-1 text-xs text-stone-400">UTC +05:30 · Always in sync</p>
            </div>

            <div className="flex items-center justify-between rounded-2xl border border-rose-500/15 bg-[#0e090c]/80 px-5 py-4 md:flex-row-reverse md:justify-start md:gap-4">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-rose-400/25 bg-rose-500/10 text-rose-300">
                <Clock className="h-5 w-5" strokeWidth={1.75} />
              </span>
              <div className="text-right">
                <p className="text-xs font-medium text-rose-200/80">
                  {COUPLE_CONFIG.destinationCity} · IST
                </p>
                <p className="mt-0.5 font-serif text-2xl font-medium text-stone-100 tabular-nums">
                  {currentTime}
                </p>
                <p className="text-xs text-stone-400">{currentDate}</p>
              </div>
            </div>
          </div>
        </motion.section>

        {/* Send a Thought Across the Miles */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="relative mt-10 flex flex-col items-center text-center"
        >
          <div className="relative inline-flex items-center justify-center">
            {/* Floating Hearts Layer */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-full left-1/2 h-44 w-56 -translate-x-1/2 overflow-visible"
            >
              <AnimatePresence>
                {floatingHearts.map((heart) => (
                  <motion.div
                    key={heart.id}
                    initial={{
                      opacity: 0,
                      y: 12,
                      x: heart.xOffset,
                      scale: heart.scale * 0.6,
                    }}
                    animate={{
                      opacity: [0, 1, 0.9, 0],
                      y: -145,
                      x: heart.xOffset + heart.driftX,
                      scale: [heart.scale * 0.6, heart.scale, heart.scale * 0.85],
                    }}
                    exit={{ opacity: 0 }}
                    transition={{
                      duration: heart.duration,
                      delay: heart.delay,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="absolute bottom-0 left-1/2 -translate-x-1/2 text-rose-300 drop-shadow-[0_0_10px_rgba(251,113,133,0.65)]"
                  >
                    <Heart className="h-5 w-5 fill-rose-400/75 text-rose-200" strokeWidth={1.5} />
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            <button
              type="button"
              onClick={handleSendThought}
              className="group inline-flex cursor-pointer items-center gap-2.5 rounded-full border border-rose-400/50 bg-rose-500/15 px-7 py-3.5 text-sm font-medium text-rose-100 shadow-[0_10px_30px_-10px_rgba(244,63,94,0.35)] transition-[background-color,border-color,transform] duration-200 hover:border-rose-300/80 hover:bg-rose-500/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400/60 active:scale-[0.98]"
            >
              <Send
                className="h-4 w-4 text-rose-300 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                strokeWidth={1.75}
              />
              <span>Send a thought across the miles</span>
            </button>
          </div>

          {/* Sweet Message Reveal */}
          <AnimatePresence mode="wait">
            {activeThought && (
              <motion.div
                key={thoughtIndex}
                initial={{ opacity: 0, y: 12, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8, scale: 0.98 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="mt-6 max-w-xl rounded-2xl border border-rose-400/25 bg-[#150c12]/90 px-6 py-5 shadow-[0_18px_40px_-18px_rgba(244,63,94,0.28)] backdrop-blur-xl"
              >
                <p className="font-serif text-lg leading-relaxed text-rose-100 sm:text-xl">
                  &ldquo;{activeThought}&rdquo;
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </section>
    </main>
  );
}
