import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Feather, Heart, Mail, RotateCcw } from 'lucide-react';
import { LOVE_LETTER } from '../config.js';

export function LetterPage() {
  const shouldReduceMotion = useReducedMotion();
  const [isUnfolded, setIsUnfolded] = useState(false);

  const fullText = useMemo(() => {
    return [
      LOVE_LETTER.salutation,
      '',
      ...LOVE_LETTER.paragraphs.flatMap((p) => [p, '']),
      LOVE_LETTER.closing,
      LOVE_LETTER.signature,
    ].join('\n');
  }, []);

  const [visibleChars, setVisibleChars] = useState(0);

  useEffect(() => {
    if (!isUnfolded) {
      setVisibleChars(0);
      return;
    }

    if (shouldReduceMotion) {
      setVisibleChars(fullText.length);
      return;
    }

    let timeoutId: number;
    const startDelay = window.setTimeout(() => {
      const step = () => {
        setVisibleChars((prev) => {
          if (prev >= fullText.length) return prev;
          const next = prev + 1;
          timeoutId = window.setTimeout(step, fullText[prev] === '\n' ? 75 : 22);
          return next;
        });
      };
      step();
    }, 420);

    return () => {
      window.clearTimeout(startDelay);
      window.clearTimeout(timeoutId);
    };
  }, [isUnfolded, fullText, shouldReduceMotion]);

  const isTyping = isUnfolded && visibleChars < fullText.length;
  const typedText = fullText.slice(0, visibleChars);

  return (
    <main className="relative overflow-x-clip">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-10 -z-10 mx-auto h-96 max-w-4xl rounded-full bg-amber-400/[0.06] blur-3xl"
      />

      <section className="mx-auto max-w-3xl px-4 pb-24 pt-14 sm:px-6 sm:pt-20 lg:px-8">
        <motion.header
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-rose-400/25 bg-rose-500/10 px-4 py-1 text-xs font-medium tracking-wide text-rose-200/90">
            <Mail className="h-3.5 w-3.5 text-rose-300" strokeWidth={1.75} />
            From My Heart
          </span>

          <h1 className="mt-5 font-serif text-4xl font-medium tracking-tight text-stone-50 sm:text-6xl">
            A Letter For You
          </h1>

          <p className="mt-4 text-base leading-relaxed text-stone-300/80 sm:text-lg">
            A letter written straight from my heart.
          </p>
        </motion.header>

        <div className="mt-12">
          <AnimatePresence mode="wait">
            {!isUnfolded ? (
              <motion.button
                key="folded"
                type="button"
                onClick={() => setIsUnfolded(true)}
                initial={{ opacity: 0, y: 18, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scaleY: 0.75, y: -12 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -4 }}
                whileTap={{ scale: 0.98 }}
                className="group relative mx-auto flex w-full max-w-xl cursor-pointer flex-col items-center overflow-hidden rounded-2xl border border-rose-300/30 bg-[#180e14]/90 px-6 py-14 text-center shadow-[0_28px_60px_-24px_rgba(244,63,94,0.35)] backdrop-blur-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400/60 sm:px-10 sm:py-16"
              >
                {/* Folded paper crease lines */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-1/2 h-px bg-gradient-to-r from-transparent via-rose-300/20 to-transparent"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(244,63,94,0.1),transparent_70%)]"
                />

                <span className="relative flex h-14 w-14 items-center justify-center rounded-full border border-rose-300/50 bg-rose-500/20 text-rose-200 shadow-[0_0_28px_rgba(244,63,94,0.4)] transition-transform duration-300 group-hover:scale-110">
                  <Heart className="h-6 w-6 fill-rose-400/55" strokeWidth={1.75} />
                </span>

                <p className="relative mt-6 font-serif text-xl leading-relaxed text-rose-100 sm:text-2xl">
                  A little folded note for you ♡{' '}
                  <span className="block text-base text-rose-300/85 sm:inline">
                    (tap to unfold this letter)
                  </span>
                </p>
              </motion.button>
            ) : (
              <motion.article
                key="unfolded"
                initial={{ opacity: 0, scaleY: 0.45, y: -16 }}
                animate={{ opacity: 1, scaleY: 1, y: 0 }}
                exit={{ opacity: 0, scaleY: 0.5 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                style={{ transformOrigin: 'top center' }}
                className="relative overflow-hidden rounded-3xl border border-amber-200/40 bg-[#f6ebd8] p-7 text-[#2a181c] shadow-[0_32px_80px_-24px_rgba(0,0,0,0.95)] sm:p-12"
              >
                {/* Subtle parchment vignette & inner border */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-3 rounded-2xl border border-[#8f5e66]/20"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(190,18,60,0.06),transparent_55%)]"
                />

                <div className="relative">
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#8f5e66]/20 pb-4">
                    <span className="inline-flex items-center gap-2 font-serif text-xs tracking-wide text-[#7c3f4d]">
                      <Feather className="h-3.5 w-3.5" strokeWidth={1.75} />
                      {LOVE_LETTER.date}
                    </span>

                    <div className="flex items-center gap-2">
                      {isTyping && (
                        <button
                          type="button"
                          onClick={() => setVisibleChars(fullText.length)}
                          className="cursor-pointer rounded-full border border-[#8f5e66]/30 px-3 py-1 text-xs font-medium text-[#6f3340] transition-colors hover:bg-[#8f5e66]/10"
                        >
                          Show all
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => setIsUnfolded(false)}
                        className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-[#8f5e66]/30 px-3 py-1 text-xs font-medium text-[#6f3340] transition-colors hover:bg-[#8f5e66]/10"
                      >
                        <RotateCcw className="h-3 w-3" strokeWidth={1.75} />
                        Fold
                      </button>
                    </div>
                  </div>

                  {/* Typewriter Letter Body */}
                  <div className="mt-7 min-h-[260px] whitespace-pre-line font-serif text-lg leading-[1.85] text-[#2a181c] sm:text-[19px]">
                    {typedText}
                    {isTyping && (
                      <span
                        aria-hidden="true"
                        className="ml-0.5 inline-block h-5 w-0.5 animate-pulse bg-[#9f1239] align-middle"
                      />
                    )}
                  </div>
                </div>
              </motion.article>
            )}
          </AnimatePresence>
        </div>
      </section>
    </main>
  );
}
