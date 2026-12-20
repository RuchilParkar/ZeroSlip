import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, CalendarHeart, Clock, Heart } from 'lucide-react';
import { Link } from 'react-router-dom';
import { DistanceShowcase } from '../components/DistanceShowcase';
import { SecretGate } from '../components/SecretGate';
import { SECRET_GATE } from '../config.js';
import { COUPLE_CONFIG } from '../data/couple';

const GATE_SESSION_KEY = 'nr_gate_unlocked';

interface TimeBreakdown {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function getDiffBreakdown(diffMs: number): TimeBreakdown {
  const safeMs = Math.max(0, diffMs);
  const totalSeconds = Math.floor(safeMs / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return { days, hours, minutes, seconds };
}

function padTwo(value: number): string {
  return String(value).padStart(2, '0');
}

export function HomePage() {
  const [now, setNow] = useState(() => Date.now());
  const [isUnlocked, setIsUnlocked] = useState(() => {
    if (!SECRET_GATE.enabled) return true;
    try {
      return sessionStorage.getItem(GATE_SESSION_KEY) === 'true';
    } catch {
      return false;
    }
  });

  const handleUnlock = () => {
    try {
      sessionStorage.setItem(GATE_SESSION_KEY, 'true');
    } catch {
      // Ignore storage restrictions
    }
    setIsUnlocked(true);
  };

  useEffect(() => {
    const interval = window.setInterval(() => {
      setNow(Date.now());
    }, 1000);
    return () => window.clearInterval(interval);
  }, []);

  const startMs = new Date(COUPLE_CONFIG.startDate).getTime();
  const nextMeetMs = new Date(COUPLE_CONFIG.nextMeetDate).getTime();

  const together = getDiffBreakdown(now - startMs);
  const untilMeet = getDiffBreakdown(nextMeetMs - now);
  const meetReached = now >= nextMeetMs;

  return (
    <main className="relative overflow-x-clip">
      <AnimatePresence>
        {!isUnlocked && <SecretGate key="secret-gate" onUnlock={handleUnlock} />}
      </AnimatePresence>

      {/* Soft ambient background glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-12 -z-10 mx-auto h-96 max-w-4xl rounded-full bg-rose-500/[0.07] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-72 -z-10 h-72 w-72 -translate-x-1/2 rounded-full bg-amber-400/[0.04] blur-3xl"
      />

      <section className="mx-auto flex max-w-5xl flex-col items-center px-4 pb-24 pt-16 text-center sm:px-6 sm:pt-24 lg:px-8">
        {/* Hero Headline & Tagline */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-2xl"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-rose-400/25 bg-rose-500/10 px-4 py-1 text-xs font-medium tracking-wide text-rose-200/90">
            <Heart className="h-3.5 w-3.5 text-rose-300" strokeWidth={1.75} />
            Our Little Universe
          </span>

          <h1 className="mt-6 font-serif text-5xl font-medium tracking-tight text-stone-50 sm:text-7xl">
            Me &amp; You
          </h1>

          <p className="mx-auto mt-5 max-w-lg text-base leading-relaxed text-stone-300/85 sm:text-lg">
            Distance means nothing when someone means everything.
          </p>
        </motion.div>

        {/* Distance Showcase */}
        <div className="mt-12 w-full sm:mt-14">
          <DistanceShowcase />
        </div>

        {/* 3 Milestone / Counter Cards */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={{
            hidden: {},
            visible: {
              transition: {
                staggerChildren: 0.12,
                delayChildren: 0.35,
              },
            },
          }}
          className="mt-8 grid w-full max-w-4xl gap-4 sm:grid-cols-3 sm:gap-5"
        >
          {/* Card 1: Days together live counter */}
          <motion.div
            variants={{
              hidden: { opacity: 0, y: 16 },
              visible: {
                opacity: 1,
                y: 0,
                transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
              },
            }}
            className="flex flex-col justify-between rounded-2xl border border-rose-500/15 bg-[#120b0f]/75 p-5 text-left backdrop-blur-md"
          >
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-medium leading-relaxed text-rose-200/80">
                Days together since {COUPLE_CONFIG.startDateLabel}
              </p>
              <CalendarHeart className="h-4 w-4 shrink-0 text-rose-300/80" strokeWidth={1.75} />
            </div>
            <div className="mt-4">
              <p className="font-serif text-3xl font-medium text-stone-100 tabular-nums">
                {together.days.toLocaleString('en-US')}{' '}
                <span className="text-base font-normal text-stone-400">days</span>
              </p>
              <p className="mt-1 text-xs text-stone-400 tabular-nums">
                {padTwo(together.hours)}h : {padTwo(together.minutes)}m : {padTwo(together.seconds)}s
              </p>
            </div>
          </motion.div>

          {/* Card 2: Next time we meet countdown */}
          <motion.div
            variants={{
              hidden: { opacity: 0, y: 16 },
              visible: {
                opacity: 1,
                y: 0,
                transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
              },
            }}
            className="flex flex-col justify-between rounded-2xl border border-rose-500/15 bg-[#120b0f]/75 p-5 text-left backdrop-blur-md"
          >
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-medium leading-relaxed text-amber-200/90">
                Next time we meet
              </p>
              <Clock className="h-4 w-4 shrink-0 text-amber-300/80" strokeWidth={1.75} />
            </div>
            <div className="mt-4">
              {meetReached ? (
                <p className="font-serif text-2xl font-medium text-amber-200">
                  Finally together
                </p>
              ) : (
                <>
                  <p className="font-serif text-3xl font-medium text-amber-200 tabular-nums">
                    {untilMeet.days.toLocaleString('en-US')}{' '}
                    <span className="text-base font-normal text-stone-400">days</span>
                  </p>
                  <p className="mt-1 text-xs text-stone-400 tabular-nums">
                    {padTwo(untilMeet.hours)}h : {padTwo(untilMeet.minutes)}m : {padTwo(untilMeet.seconds)}s ·{' '}
                    {COUPLE_CONFIG.nextMeetDateLabel}
                  </p>
                </>
              )}
            </div>
          </motion.div>

          {/* Card 3: Days apart */}
          <motion.div
            variants={{
              hidden: { opacity: 0, y: 16 },
              visible: {
                opacity: 1,
                y: 0,
                transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
              },
            }}
            className="flex flex-col justify-between rounded-2xl border border-rose-500/15 bg-[#120b0f]/75 p-5 text-left backdrop-blur-md"
          >
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-medium leading-relaxed text-rose-200/80">Days apart</p>
              <Heart className="h-4 w-4 shrink-0 fill-rose-400/30 text-rose-300" strokeWidth={1.75} />
            </div>
            <div className="mt-4">
              <p className="font-serif text-2xl font-medium leading-snug text-rose-100">
                <span className="text-rose-400" aria-hidden="true">
                  ♥
                </span>{' '}
                every one worth it
              </p>
              <p className="mt-1 text-xs text-stone-400">
                Counting down until distance is just a memory
              </p>
            </div>
          </motion.div>
        </motion.div>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="mt-12"
        >
          <Link
            to="/our-story"
            className="group inline-flex items-center gap-2.5 rounded-full border border-rose-400/50 bg-rose-500/15 px-7 py-3.5 text-sm font-medium text-rose-100 shadow-[0_10px_30px_-10px_rgba(244,63,94,0.35)] transition-[background-color,border-color,transform] duration-200 hover:border-rose-300/80 hover:bg-rose-500/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400/60 active:scale-[0.98]"
          >
            <span>Start our story</span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
              strokeWidth={1.75}
            />
          </Link>
        </motion.div>
      </section>
    </main>
  );
}
