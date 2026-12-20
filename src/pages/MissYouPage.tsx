import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Heart, Mail, MailOpen, RotateCcw } from 'lucide-react';
import { OPEN_WHEN_ENVELOPES, type OpenWhenEnvelope } from '../config.js';

interface EnvelopeCardProps {
  envelope: OpenWhenEnvelope;
  index: number;
  isOpen: boolean;
  onToggle: () => void;
}

function EnvelopeCard({ envelope, index, isOpen, onToggle }: EnvelopeCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className="h-full"
    >
      <div className="relative h-full min-h-[260px] rounded-2xl border border-rose-400/25 bg-[#120b0f]/85 shadow-[0_22px_50px_-24px_rgba(0,0,0,0.9)] backdrop-blur-xl transition-colors duration-300 hover:border-rose-400/45">
        <AnimatePresence mode="wait">
          {!isOpen ? (
            <motion.button
              key="closed"
              type="button"
              onClick={onToggle}
              initial={{ opacity: 0, rotateX: -12 }}
              animate={{ opacity: 1, rotateX: 0 }}
              exit={{ opacity: 0, rotateX: 16, scale: 0.98 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="group relative flex h-full min-h-[260px] w-full cursor-pointer flex-col items-center justify-between overflow-hidden rounded-2xl p-6 text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400/60"
            >
              {/* Decorative Envelope Flap */}
              <svg
                viewBox="0 0 320 110"
                fill="none"
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 w-full text-rose-400/20"
              >
                <path
                  d="M0 0 L160 88 L320 0"
                  stroke="currentColor"
                  strokeWidth="1.25"
                  fill="rgba(244,63,94,0.04)"
                />
              </svg>

              <span className="relative mt-2 inline-flex items-center gap-1.5 rounded-full border border-rose-400/25 bg-rose-500/10 px-3 py-1 text-[11px] font-medium text-rose-200/85">
                <Mail className="h-3 w-3 text-rose-300" strokeWidth={1.75} />
                Sealed Envelope
              </span>

              <div className="relative my-4 flex flex-col items-center">
                {/* Wax Seal Heart */}
                <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-full border border-rose-300/45 bg-rose-500/20 text-rose-200 shadow-[0_0_24px_rgba(244,63,94,0.35)] transition-transform duration-300 group-hover:scale-110">
                  <Heart className="h-5 w-5 fill-rose-400/50" strokeWidth={1.75} />
                </span>

                <h2 className="font-serif text-xl font-medium leading-snug text-stone-100 sm:text-2xl">
                  {envelope.prompt}
                </h2>
              </div>

              <span className="text-xs font-medium text-rose-300/75 transition-colors duration-200 group-hover:text-rose-200">
                Tap to open →
              </span>
            </motion.button>
          ) : (
            <motion.div
              key="open"
              initial={{ opacity: 0, rotateX: 16, y: 8 }}
              animate={{ opacity: 1, rotateX: 0, y: 0 }}
              exit={{ opacity: 0, rotateX: -12 }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              className="flex h-full min-h-[260px] flex-col justify-between rounded-2xl bg-[radial-gradient(ellipse_at_top,rgba(244,63,94,0.09),transparent_65%)] p-6 text-left"
            >
              <div>
                <div className="flex items-center justify-between gap-2 border-b border-rose-500/15 pb-3">
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-rose-300">
                    <MailOpen className="h-3.5 w-3.5" strokeWidth={1.75} />
                    {envelope.prompt}
                  </span>
                  <button
                    type="button"
                    onClick={onToggle}
                    aria-label={`Close ${envelope.prompt}`}
                    className="inline-flex cursor-pointer items-center gap-1 rounded-lg px-2 py-1 text-xs text-stone-400 transition-colors hover:bg-rose-500/10 hover:text-rose-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400/60"
                  >
                    <RotateCcw className="h-3 w-3" strokeWidth={1.75} />
                    Close
                  </button>
                </div>

                <h3 className="mt-3.5 font-serif text-lg font-medium text-amber-200/95">
                  {envelope.title}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-stone-300/90">
                  {envelope.message}
                </p>
              </div>

              <p className="mt-5 font-serif text-xs text-rose-200/80">— {envelope.signOff}</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

export function MissYouPage() {
  const [openIds, setOpenIds] = useState<Record<string, boolean>>({});

  const toggleEnvelope = (id: string) => {
    setOpenIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <main className="relative overflow-x-clip">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-10 -z-10 mx-auto h-96 max-w-4xl rounded-full bg-rose-500/[0.07] blur-3xl"
      />

      <section className="mx-auto max-w-5xl px-4 pb-24 pt-14 sm:px-6 sm:pt-20 lg:px-8">
        <motion.header
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-rose-400/25 bg-rose-500/10 px-4 py-1 text-xs font-medium tracking-wide text-rose-200/90">
            <Heart className="h-3.5 w-3.5 text-rose-300" strokeWidth={1.75} />
            Open When…
          </span>

          <h1 className="mt-5 font-serif text-4xl font-medium tracking-tight text-stone-50 sm:text-6xl">
            Miss You
          </h1>

          <p className="mt-4 text-base leading-relaxed text-stone-300/80 sm:text-lg">
            Comfort notes &amp; reassuring letters — keep these close for whichever moment finds
            you today.
          </p>
        </motion.header>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {OPEN_WHEN_ENVELOPES.map((envelope, index) => (
            <EnvelopeCard
              key={envelope.id}
              envelope={envelope}
              index={index}
              isOpen={Boolean(openIds[envelope.id])}
              onToggle={() => toggleEnvelope(envelope.id)}
            />
          ))}
        </div>
      </section>
    </main>
  );
}
