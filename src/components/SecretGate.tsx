import { useRef, useState, type FormEvent } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Heart, Lock, Unlock } from 'lucide-react';
import { SECRET_GATE } from '../config.js';

interface SecretGateProps {
  onUnlock: () => void;
}

export function SecretGate({ onUnlock }: SecretGateProps) {
  const shouldReduceMotion = useReducedMotion();
  const inputRef = useRef<HTMLInputElement>(null);

  const [code, setCode] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [shakeTick, setShakeTick] = useState(0);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const cleaned = code.trim();

    if (cleaned === SECRET_GATE.passcode) {
      setErrorMsg('');
      onUnlock();
      return;
    }

    setErrorMsg('Not quite — try our special date in DDMM');
    setShakeTick((prev) => prev + 1);
    setCode('');
    inputRef.current?.focus();
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 0.98 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 z-[60] flex items-center justify-center overflow-y-auto bg-[#0b080a]/96 px-4 py-10 backdrop-blur-2xl"
      role="dialog"
      aria-modal="true"
      aria-labelledby="secret-gate-title"
    >
      {/* Ambient romantic glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_45%_at_50%_35%,rgba(244,63,94,0.14),transparent)]"
      />

      <motion.div
        key={shakeTick}
        initial={shakeTick > 0 && !shouldReduceMotion ? { x: -8 } : { opacity: 0, y: 16 }}
        animate={
          shakeTick > 0 && !shouldReduceMotion
            ? { x: [0, -8, 8, -5, 5, 0] }
            : { opacity: 1, y: 0 }
        }
        transition={{ duration: 0.4 }}
        className="relative w-full max-w-md rounded-3xl border border-rose-400/25 bg-[#130b10]/90 p-7 text-center shadow-[0_30px_80px_-24px_rgba(0,0,0,0.95)] backdrop-blur-xl sm:p-9"
      >
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-rose-300/40 bg-rose-500/15 text-rose-200 shadow-[0_0_28px_rgba(244,63,94,0.3)]">
          <Heart className="h-6 w-6 fill-rose-400/55" strokeWidth={1.75} />
        </div>

        <p className="mt-5 inline-flex items-center gap-1.5 text-xs font-medium tracking-wide text-rose-300/90">
          <Lock className="h-3.5 w-3.5" strokeWidth={1.75} />
          Private Space
        </p>

        <h1
          id="secret-gate-title"
          className="mt-2 font-serif text-3xl font-medium tracking-tight text-stone-50 sm:text-4xl"
        >
          {SECRET_GATE.title}
        </h1>

        <p className="mt-3 text-sm leading-relaxed text-stone-300/85">
          {SECRET_GATE.hint}
        </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label htmlFor="secret-date-input" className="sr-only">
              Secret date in DDMM format
            </label>
            <input
              ref={inputRef}
              id="secret-date-input"
              type="password"
              inputMode="numeric"
              pattern="[0-9]*"
              maxLength={4}
              autoFocus
              autoComplete="off"
              value={code}
              onChange={(e) => {
                setCode(e.target.value.replace(/\D/g, '').slice(0, 4));
                if (errorMsg) setErrorMsg('');
              }}
              placeholder="DDMM"
              className="w-full rounded-2xl border border-rose-400/30 bg-[#0c070a] px-4 py-3.5 text-center font-serif text-2xl tracking-[0.45em] text-rose-100 placeholder:tracking-[0.25em] placeholder:text-stone-500 focus:border-rose-300/70"
            />
          </div>

          {errorMsg && (
            <p role="alert" className="text-xs font-medium text-rose-300">
              {errorMsg}
            </p>
          )}

          <button
            type="submit"
            disabled={code.length < 4}
            className={[
              'inline-flex w-full items-center justify-center gap-2 rounded-full border px-6 py-3 text-sm font-medium transition-colors duration-200',
              code.length < 4
                ? 'cursor-not-allowed border-rose-500/20 bg-rose-500/5 text-stone-400'
                : 'cursor-pointer border-rose-400/55 bg-rose-500/20 text-rose-100 hover:border-rose-300/80 hover:bg-rose-500/30',
            ].join(' ')}
          >
            <Unlock className="h-4 w-4 text-rose-200" strokeWidth={1.75} />
            <span>Unlock our space</span>
          </button>
        </form>
      </motion.div>
    </motion.div>
  );
}
