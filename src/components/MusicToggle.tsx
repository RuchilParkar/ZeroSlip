import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Music, Volume2, VolumeX } from 'lucide-react';
import { BACKGROUND_MUSIC } from '../config.js';

// Gentle ambient chord progression (Cmaj7 -> Am7 -> Fmaj7 -> G6)
const AMBIENT_CHORDS = [
  [261.63, 329.63, 392.0, 493.88],
  [220.0, 261.63, 329.63, 392.0],
  [174.61, 220.0, 261.63, 329.63],
  [196.0, 246.94, 293.66, 329.63],
];

export function MusicToggle() {
  const shouldReduceMotion = useReducedMotion();
  const [isPlaying, setIsPlaying] = useState(false);

  const audioElRef = useRef<HTMLAudioElement | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const intervalRef = useRef<number | null>(null);
  const chordStepRef = useRef(0);

  const stopAllAudio = () => {
    if (intervalRef.current !== null) {
      window.clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    if (audioElRef.current) {
      audioElRef.current.pause();
    }
    if (audioCtxRef.current && audioCtxRef.current.state !== 'closed') {
      void audioCtxRef.current.close();
      audioCtxRef.current = null;
    }
  };

  useEffect(() => {
    return () => {
      stopAllAudio();
    };
  }, []);

  const playSoftAmbientChord = (ctx: AudioContext) => {
    const chord = AMBIENT_CHORDS[chordStepRef.current % AMBIENT_CHORDS.length];
    chordStepRef.current += 1;

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 920;
    filter.connect(ctx.destination);

    const now = ctx.currentTime;

    chord.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const noteStart = now + i * 0.22;

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, noteStart);

      gain.gain.setValueAtTime(0.0001, noteStart);
      gain.gain.exponentialRampToValueAtTime(0.022, noteStart + 0.7);
      gain.gain.exponentialRampToValueAtTime(0.0001, noteStart + 3.6);

      osc.connect(gain);
      gain.connect(filter);

      osc.start(noteStart);
      osc.stop(noteStart + 3.7);
    });
  };

  const startSynthLoop = async () => {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;

    const ctx = new AudioCtx();
    audioCtxRef.current = ctx;
    if (ctx.state === 'suspended') {
      await ctx.resume();
    }

    playSoftAmbientChord(ctx);
    intervalRef.current = window.setInterval(() => {
      if (audioCtxRef.current && audioCtxRef.current.state === 'running') {
        playSoftAmbientChord(audioCtxRef.current);
      }
    }, 3400);
  };

  const handleToggle = async () => {
    if (isPlaying) {
      stopAllAudio();
      setIsPlaying(false);
      return;
    }

    if (BACKGROUND_MUSIC.audioSrc) {
      try {
        if (!audioElRef.current) {
          const el = new Audio(BACKGROUND_MUSIC.audioSrc);
          el.loop = true;
          el.volume = 0.28;
          audioElRef.current = el;
        }
        await audioElRef.current.play();
        setIsPlaying(true);
        return;
      } catch {
        // Fall back to soft ambient synth if audio file is unavailable
      }
    }

    try {
      await startSynthLoop();
      setIsPlaying(true);
    } catch {
      setIsPlaying(false);
    }
  };

  return (
    <div className="fixed bottom-4 right-4 z-40 sm:bottom-6 sm:right-6">
      <button
        type="button"
        onClick={() => void handleToggle()}
        aria-pressed={isPlaying}
        aria-label={isPlaying ? 'Mute soft background music' : 'Play soft background music'}
        className={[
          'group inline-flex cursor-pointer items-center gap-2 rounded-full border px-3.5 py-2.5 text-xs font-medium shadow-[0_14px_34px_-12px_rgba(0,0,0,0.85)] backdrop-blur-xl transition-colors duration-200',
          isPlaying
            ? 'border-rose-400/55 bg-[#1b0f16]/90 text-rose-100'
            : 'border-rose-500/25 bg-[#120b0f]/85 text-stone-300 hover:border-rose-400/45 hover:text-rose-100',
        ].join(' ')}
      >
        <span className="relative flex h-5 w-5 items-center justify-center">
          {isPlaying && !shouldReduceMotion && (
            <motion.span
              aria-hidden="true"
              animate={{ scale: [1, 1.5, 1], opacity: [0.45, 0, 0.45] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute inset-0 rounded-full bg-rose-400/50"
            />
          )}
          {isPlaying ? (
            <Volume2 className="relative h-4 w-4 text-rose-300" strokeWidth={1.75} />
          ) : (
            <VolumeX className="relative h-4 w-4 text-stone-400 group-hover:text-rose-200" strokeWidth={1.75} />
          )}
        </span>

        <span className="hidden sm:inline">
          {isPlaying ? `${BACKGROUND_MUSIC.label}: On` : `${BACKGROUND_MUSIC.label}: Off`}
        </span>
        <Music className="h-3.5 w-3.5 text-rose-300/75 sm:hidden" strokeWidth={1.75} />
      </button>
    </div>
  );
}
