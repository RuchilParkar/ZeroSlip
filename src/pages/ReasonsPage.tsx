import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Heart, Shuffle, Smile } from 'lucide-react';
import { LOVE_REASONS } from '../config.js';

export function ReasonsPage() {
  const [revealed, setRevealed] = useState<Record<number, boolean>>({});
  const [spotlightIndex, setSpotlightIndex] = useState<number | null>(null);

  const revealedCount = Object.values(revealed).filter(Boolean).length;

  const toggleReason = (index: number) => {
    setRevealed((prev) => ({ ...prev, [index]: !prev[index] }));
  };

  const handleRandomReason = () => {
    if (LOVE_REASONS.length === 0) return;

    const unrevealedIndices = LOVE_REASONS.map((_, idx) => idx).filter((idx) => !revealed[idx]);
    const pool =
      unrevealedIndices.length > 0
        ? unrevealedIndices
        : LOVE_REASONS.map((_, idx) => idx).filter((idx) => idx !== spotlightIndex);

    const pick =
      pool.length > 0
        ? pool[Math.floor(Math.random() * pool.length)]
        : Math.floor(Math.random() * LOVE_REASONS.length);

    setRevealed((prev) => ({ ...prev, [pick]: true }));
    setSpotlightIndex(pick);
  };

  return (
    <main className="relative overflow-x-clip">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-10 -z-10 mx-auto h-96 max-w-4xl rounded-full bg-rose-500/[0.07] blur-3xl"
      />

      <section className="mx-auto max-w-6xl px-4 pb-24 pt-14 sm:px-6 sm:pt-20 lg:px-8">
        <motion.header
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-rose-400/25 bg-rose-500/10 px-4 py-1 text-xs font-medium tracking-wide text-rose-200/90">
            <Smile className="h-3.5 w-3.5 text-rose-300" strokeWidth={1.75} />
            All The Little Things
          </span>

          <h1 className="mt-5 font-serif text-4xl font-medium tracking-tight text-stone-50 sm:text-6xl">
            100 Reasons Why I Love You
          </h1>

          <p className="mt-4 text-base leading-relaxed text-stone-300/80 sm:text-lg">
            Tap any numbered heart to reveal a reason, or let fate pick one for you.
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={handleRandomReason}
              className="group inline-flex cursor-pointer items-center gap-2.5 rounded-full border border-rose-400/50 bg-rose-500/15 px-6 py-3 text-sm font-medium text-rose-100 shadow-[0_10px_30px_-10px_rgba(244,63,94,0.35)] transition-colors hover:border-rose-300/80 hover:bg-rose-500/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400/60"
            >
              <Shuffle
                className="h-4 w-4 text-rose-300 transition-transform duration-300 group-hover:rotate-180"
                strokeWidth={1.75}
              />
              <span>Show me a random reason</span>
            </button>

            <span className="rounded-full border border-rose-500/20 bg-[#120b0f]/80 px-4 py-2 text-xs font-medium text-stone-300 tabular-nums">
              {revealedCount} / {LOVE_REASONS.length} revealed
            </span>
          </div>
        </motion.header>

        {/* Random Reason Spotlight */}
        <AnimatePresence mode="wait">
          {spotlightIndex !== null && (
            <motion.div
              key={spotlightIndex}
              initial={{ opacity: 0, y: 12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="mx-auto mt-8 max-w-2xl rounded-2xl border border-amber-300/30 bg-[#170e14]/90 p-6 text-center shadow-[0_20px_50px_-20px_rgba(251,191,36,0.2)] backdrop-blur-xl"
            >
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-amber-300">
                <Heart className="h-3.5 w-3.5 fill-rose-400/60 text-rose-300" strokeWidth={1.75} />
                Reason #{spotlightIndex + 1}
              </span>
              <p className="mt-2 font-serif text-xl leading-relaxed text-stone-100 sm:text-2xl">
                &ldquo;{LOVE_REASONS[spotlightIndex]}&rdquo;
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* 1–100 Grid */}
        <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {LOVE_REASONS.map((reason, index) => {
            const isOpen = Boolean(revealed[index]);
            const isSpotlight = spotlightIndex === index;

            return (
              <motion.button
                key={index}
                type="button"
                onClick={() => toggleReason(index)}
                whileTap={{ scale: 0.98 }}
                aria-expanded={isOpen}
                className={[
                  'group relative flex min-h-[132px] cursor-pointer flex-col justify-between rounded-2xl border p-4 text-left transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400/60',
                  isOpen
                    ? isSpotlight
                      ? 'border-amber-300/45 bg-rose-500/15'
                      : 'border-rose-400/35 bg-[#170e14]/90'
                    : 'border-rose-500/15 bg-[#110a0e]/80 hover:border-rose-400/35 hover:bg-[#150d12]/90',
                ].join(' ')}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-serif text-sm font-medium text-rose-200/90 tabular-nums">
                    #{index + 1}
                  </span>
                  <Heart
                    className={[
                      'h-4 w-4 transition-all duration-300',
                      isOpen
                        ? 'scale-110 fill-rose-400 text-rose-300'
                        : 'text-rose-300/50 group-hover:text-rose-300',
                    ].join(' ')}
                    strokeWidth={1.75}
                  />
                </div>

                <div className="mt-3">
                  {isOpen ? (
                    <motion.p
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.22 }}
                      className="break-words text-xs leading-relaxed text-stone-200 sm:text-[13px]"
                    >
                      {reason}
                    </motion.p>
                  ) : (
                    <p className="text-xs text-stone-400 transition-colors group-hover:text-rose-200/85">
                      Tap to reveal
                    </p>
                  )}
                </div>
              </motion.button>
            );
          })}
        </div>
      </section>
    </main>
  );
}
