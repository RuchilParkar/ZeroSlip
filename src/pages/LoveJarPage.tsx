import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Clock, Heart, MessageCircleHeart, Sparkles } from 'lucide-react';
import { LOVE_JAR_NOTES } from '../config.js';

const JAR_STORAGE_KEY = 'nr_love_jar_daily';

interface DailyPullState {
  dateKey: string;
  noteIndex: number;
}

function getLocalDateKey(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function readDailyPull(): DailyPullState | null {
  try {
    const raw = localStorage.getItem(JAR_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as DailyPullState;
    if (
      typeof parsed?.dateKey === 'string' &&
      typeof parsed?.noteIndex === 'number' &&
      parsed.dateKey === getLocalDateKey()
    ) {
      return parsed;
    }
    return null;
  } catch {
    return null;
  }
}

interface GlassJarSvgProps {
  isPulling: boolean;
  pulledToday: boolean;
}

function GlassJarSvg({ isPulling, pulledToday }: GlassJarSvgProps) {
  const notesInside = [
    { x: 94, y: 212, rot: -18, fill: '#fda4af' },
    { x: 132, y: 218, rot: 14, fill: '#fde68a' },
    { x: 168, y: 210, rot: -8, fill: '#fb7185' },
    { x: 108, y: 186, rot: 22, fill: '#fecdd3' },
    { x: 148, y: 190, rot: -24, fill: '#fcd34d' },
    { x: 176, y: 182, rot: 16, fill: '#fda4af' },
    { x: 120, y: 162, rot: -12, fill: '#fde68a' },
    { x: 158, y: 164, rot: 10, fill: '#fb7185' },
  ];

  return (
    <motion.svg
      viewBox="0 0 280 300"
      fill="none"
      aria-label="Glass jar full of folded love notes"
      animate={isPulling ? { rotate: [0, -3, 3, -2, 0] } : { rotate: 0 }}
      transition={{ duration: 0.5 }}
      className="mx-auto h-64 w-60 overflow-visible sm:h-72 sm:w-64"
    >
      <defs>
        <linearGradient id="jarGlass" x1="65" y1="70" x2="215" y2="265" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#fff1f2" stopOpacity="0.16" />
          <stop offset="50%" stopColor="#fb7185" stopOpacity="0.06" />
          <stop offset="100%" stopColor="#fde68a" stopOpacity="0.1" />
        </linearGradient>
        <linearGradient id="jarLid" x1="90" y1="24" x2="190" y2="58" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.55" />
          <stop offset="50%" stopColor="#fda4af" stopOpacity="0.7" />
          <stop offset="100%" stopColor="#be123c" stopOpacity="0.6" />
        </linearGradient>
        <filter id="jarGlow" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="8" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Soft ambient aura behind jar */}
      <ellipse cx="140" cy="185" rx="90" ry="95" fill="#fb7185" fillOpacity="0.08" filter="url(#jarGlow)" />

      {/* Cork / Rose-gold Lid */}
      <rect
        x="96"
        y="30"
        width="88"
        height="16"
        rx="6"
        fill="url(#jarLid)"
        stroke="#fda4af"
        strokeOpacity="0.55"
        strokeWidth="1.2"
      />
      <rect
        x="88"
        y="46"
        width="104"
        height="14"
        rx="6"
        fill="#28161f"
        stroke="#fda4af"
        strokeOpacity="0.45"
        strokeWidth="1.4"
      />

      {/* Jar Neck & Body */}
      <path
        d="M96 60 H184 V78 C184 88 214 96 214 126 V238 C214 256 200 268 182 268 H98 C80 268 66 256 66 238 V126 C66 96 96 88 96 78 Z"
        fill="url(#jarGlass)"
        stroke="#fda4af"
        strokeOpacity="0.42"
        strokeWidth="2"
      />

      {/* Folded Notes Inside the Jar */}
      {notesInside.map((note, idx) => (
        <g
          key={idx}
          transform={`translate(${note.x}, ${note.y}) rotate(${note.rot})`}
          opacity={pulledToday && idx === notesInside.length - 1 ? 0.35 : 0.9}
        >
          <rect
            x="-16"
            y="-10"
            width="32"
            height="20"
            rx="4"
            fill={note.fill}
            fillOpacity="0.22"
            stroke={note.fill}
            strokeOpacity="0.7"
            strokeWidth="1.2"
          />
          <path d="M-16 -6 L0 3 L16 -6" stroke={note.fill} strokeOpacity="0.65" strokeWidth="1" />
        </g>
      ))}

      {/* Flying Note Animation when Pulling */}
      <AnimatePresence>
        {isPulling && (
          <motion.g
            initial={{ opacity: 0, x: 140, y: 150, scale: 0.65, rotate: -10 }}
            animate={{ opacity: [0, 1, 1, 0], x: 140, y: -24, scale: [0.65, 1.05, 1.15], rotate: 12 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          >
            <rect
              x="-20"
              y="-13"
              width="40"
              height="26"
              rx="5"
              fill="#fde68a"
              fillOpacity="0.32"
              stroke="#fde68a"
              strokeWidth="1.5"
            />
            <path d="M-20 -7 L0 5 L20 -7" stroke="#fde68a" strokeWidth="1.2" />
          </motion.g>
        )}
      </AnimatePresence>

      {/* Glass Shine Highlights */}
      <path
        d="M84 126 V232"
        stroke="#fff1f2"
        strokeOpacity="0.24"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M84 108 V114"
        stroke="#fff1f2"
        strokeOpacity="0.28"
        strokeWidth="3"
        strokeLinecap="round"
      />

      {/* Twine Ribbon & Heart Tag Around Neck */}
      <path
        d="M93 74 Q140 82 187 74"
        stroke="#fcd34d"
        strokeOpacity="0.7"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <circle cx="140" cy="86" r="10" fill="#1b0e15" stroke="#fda4af" strokeOpacity="0.6" strokeWidth="1.3" />
      <path
        d="M140 90.6C139.7 90.6 139.4 90.48 139.18 90.28C136.55 87.9 134.8 86.3 134.8 84.35C134.8 82.78 136.02 81.6 137.58 81.6C138.55 81.6 139.44 82.09 140 82.85C140.56 82.09 141.45 81.6 142.42 81.6C143.98 81.6 145.2 82.78 145.2 84.35C145.2 86.3 143.45 87.9 140.82 90.28C140.6 90.48 140.3 90.6 140 90.6Z"
        fill="#fda4af"
      />
    </motion.svg>
  );
}

export function LoveJarPage() {
  const [dailyPull, setDailyPull] = useState<DailyPullState | null>(() => readDailyPull());
  const [isPulling, setIsPulling] = useState(false);

  // Sync if local midnight passes while open
  useEffect(() => {
    const timer = window.setInterval(() => {
      const todayKey = getLocalDateKey();
      if (dailyPull && dailyPull.dateKey !== todayKey) {
        setDailyPull(null);
      }
    }, 30000);
    return () => window.clearInterval(timer);
  }, [dailyPull]);

  const handlePullNote = () => {
    if (dailyPull || isPulling || LOVE_JAR_NOTES.length === 0) return;

    setIsPulling(true);

    const noteIndex = Math.floor(Math.random() * LOVE_JAR_NOTES.length);
    const nextState: DailyPullState = {
      dateKey: getLocalDateKey(),
      noteIndex,
    };

    window.setTimeout(() => {
      try {
        localStorage.setItem(JAR_STORAGE_KEY, JSON.stringify(nextState));
      } catch {
        // Ignore storage errors
      }
      setDailyPull(nextState);
      setIsPulling(false);
    }, 680);
  };

  const pulledNote =
    dailyPull !== null
      ? LOVE_JAR_NOTES[dailyPull.noteIndex % LOVE_JAR_NOTES.length]
      : null;

  return (
    <main className="relative overflow-x-clip">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-10 -z-10 mx-auto h-96 max-w-4xl rounded-full bg-rose-500/[0.07] blur-3xl"
      />

      <section className="mx-auto max-w-3xl px-4 pb-24 pt-14 sm:px-6 sm:pt-20 lg:px-8">
        <motion.header
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-rose-400/25 bg-rose-500/10 px-4 py-1 text-xs font-medium tracking-wide text-rose-200/90">
            <MessageCircleHeart className="h-3.5 w-3.5 text-rose-300" strokeWidth={1.75} />
            Daily Reminder
          </span>

          <h1 className="mt-5 font-serif text-4xl font-medium tracking-tight text-stone-50 sm:text-6xl">
            The Love Jar
          </h1>

          <p className="mt-4 text-base leading-relaxed text-stone-300/80 sm:text-lg">
            A jar full of sweet daily reminders — one little note for every day.
          </p>
        </motion.header>

        {/* Glass Jar Stage */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 flex flex-col items-center rounded-3xl border border-rose-500/20 bg-[#120b0f]/80 px-6 py-10 text-center shadow-[0_28px_70px_-24px_rgba(0,0,0,0.92)] backdrop-blur-xl sm:px-10"
        >
          <GlassJarSvg isPulling={isPulling} pulledToday={Boolean(dailyPull)} />

          <div className="mt-6">
            <button
              type="button"
              disabled={Boolean(dailyPull) || isPulling}
              onClick={handlePullNote}
              className={[
                'inline-flex items-center gap-2.5 rounded-full border px-7 py-3.5 text-sm font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400/60',
                dailyPull
                  ? 'cursor-not-allowed border-rose-500/20 bg-rose-500/5 text-stone-400'
                  : 'cursor-pointer border-rose-400/50 bg-rose-500/15 text-rose-100 shadow-[0_10px_30px_-10px_rgba(244,63,94,0.35)] hover:border-rose-300/80 hover:bg-rose-500/25 active:scale-[0.98]',
              ].join(' ')}
            >
              <Sparkles className="h-4 w-4 text-amber-300" strokeWidth={1.75} />
              <span>{isPulling ? 'Pulling a note…' : 'Pull a note'}</span>
            </button>
          </div>

          {/* Unfolded Daily Note & Come Back Tomorrow Notice */}
          <AnimatePresence mode="wait">
            {pulledNote && (
              <motion.div
                key={dailyPull?.dateKey}
                initial={{ opacity: 0, scaleY: 0.4, y: -24 }}
                animate={{ opacity: 1, scaleY: 1, y: 0 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                style={{ transformOrigin: 'top center' }}
                className="mt-8 w-full max-w-lg"
              >
                <div className="rounded-2xl border border-amber-200/35 bg-[#f6ebd8] p-6 text-center text-[#2a181c] shadow-[0_20px_50px_-18px_rgba(251,191,36,0.22)] sm:p-7">
                  <div className="flex items-center justify-center gap-1.5 text-xs font-medium text-[#881337]">
                    <Heart className="h-3.5 w-3.5 fill-rose-500/40" strokeWidth={1.75} />
                    Today&apos;s Jar Note
                  </div>
                  <p className="mt-3 font-serif text-xl leading-relaxed sm:text-2xl">
                    &ldquo;{pulledNote}&rdquo;
                  </p>
                </div>

                <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-rose-500/20 bg-[#170e13]/90 px-4 py-2 text-xs text-rose-200/85">
                  <Clock className="h-3.5 w-3.5 text-amber-300" strokeWidth={1.75} />
                  <span>Come back tomorrow for your next sweet reminder.</span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </section>
    </main>
  );
}
