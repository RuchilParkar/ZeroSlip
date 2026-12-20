import { motion, useReducedMotion } from 'framer-motion';
import {
  Building2,
  Compass,
  Home,
  Infinity as InfinityIcon,
  Plane,
  Star,
  type LucideIcon,
} from 'lucide-react';
import { OUR_FUTURE_STEPS, type FutureRoadmapStep } from '../config.js';

const STEP_ICONS: Record<FutureRoadmapStep['iconKey'], LucideIcon> = {
  'next-meeting': Plane,
  'first-trip': Compass,
  'same-city': Building2,
  'our-home': Home,
  forever: InfinityIcon,
};

export function OurFuturePage() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <main className="relative overflow-x-clip">
      {/* Starlight ambient background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-10 -z-10 mx-auto h-96 max-w-4xl rounded-full bg-amber-400/[0.06] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-96 -z-10 h-80 w-80 -translate-x-1/2 rounded-full bg-rose-500/[0.06] blur-3xl"
      />

      <section className="mx-auto max-w-3xl px-4 pb-28 pt-14 sm:px-6 sm:pt-20 lg:px-8">
        <motion.header
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-amber-300/30 bg-amber-400/10 px-4 py-1 text-xs font-medium tracking-wide text-amber-200">
            <Star className="h-3.5 w-3.5 text-amber-300" strokeWidth={1.75} />
            Adventures &amp; Wishes
          </span>

          <h1 className="mt-5 font-serif text-4xl font-medium tracking-tight text-stone-50 sm:text-6xl">
            Our Future
          </h1>

          <p className="mt-4 text-base leading-relaxed text-stone-300/80 sm:text-lg">
            A little dream of our tomorrows — every step waiting gently ahead of us.
          </p>
        </motion.header>

        {/* Dreamy Vertical Roadmap */}
        <div className="relative mt-14 sm:mt-16">
          {/* Glowing vertical spine */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-6 left-6 top-6 w-px -translate-x-1/2 bg-gradient-to-b from-amber-300/10 via-amber-300/45 to-rose-400/40 sm:left-8"
          />

          <ol className="space-y-8 sm:space-y-10">
            {OUR_FUTURE_STEPS.map((step, index) => {
              const Icon = STEP_ICONS[step.iconKey];

              return (
                <motion.li
                  key={step.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{
                    duration: 0.65,
                    delay: index * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="relative pl-16 sm:pl-20"
                >
                  {/* Animated Star Glow Node */}
                  <div className="absolute left-6 top-6 -translate-x-1/2 sm:left-8">
                    {!shouldReduceMotion && (
                      <motion.span
                        aria-hidden="true"
                        animate={{
                          scale: [1, 1.55, 1],
                          opacity: [0.35, 0.05, 0.35],
                        }}
                        transition={{
                          duration: 3.2,
                          delay: index * 0.45,
                          repeat: Infinity,
                          ease: 'easeInOut',
                        }}
                        className="absolute inset-0 rounded-full bg-amber-300/50 blur-md"
                      />
                    )}

                    <motion.div
                      animate={
                        shouldReduceMotion
                          ? undefined
                          : {
                              boxShadow: [
                                '0 0 12px rgba(252,211,77,0.25)',
                                '0 0 24px rgba(252,211,77,0.6)',
                                '0 0 12px rgba(252,211,77,0.25)',
                              ],
                            }
                      }
                      transition={{
                        duration: 3.2,
                        delay: index * 0.45,
                        repeat: Infinity,
                        ease: 'easeInOut',
                      }}
                      className="relative flex h-10 w-10 items-center justify-center rounded-full border border-amber-300/50 bg-[#170f14] text-amber-200"
                    >
                      <Star
                        className="h-4 w-4 fill-amber-300/40 text-amber-200"
                        strokeWidth={1.75}
                      />
                    </motion.div>
                  </div>

                  {/* Roadmap Card */}
                  <div className="rounded-3xl border border-rose-400/20 bg-[#120b0f]/85 p-6 shadow-[0_22px_50px_-24px_rgba(0,0,0,0.9)] backdrop-blur-xl transition-colors duration-300 hover:border-amber-300/35 sm:p-7">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <span className="inline-flex items-center gap-2 text-xs font-medium text-amber-300/90">
                        <Icon className="h-4 w-4" strokeWidth={1.75} />
                        {step.subtitle}
                      </span>

                      <span className="text-xs font-medium text-rose-300/70 tabular-nums">
                        Step 0{index + 1}
                      </span>
                    </div>

                    <h2 className="mt-2.5 font-serif text-2xl font-medium text-stone-100 sm:text-3xl">
                      {step.title}
                    </h2>

                    <p className="mt-2.5 text-sm leading-relaxed text-stone-300/85 sm:text-[15px]">
                      {step.description}
                    </p>
                  </div>
                </motion.li>
              );
            })}
          </ol>
        </div>
      </section>
    </main>
  );
}
