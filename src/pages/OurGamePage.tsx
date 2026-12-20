import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, Heart, RotateCcw, Sparkles, XCircle } from 'lucide-react';
import { OUR_GAME_QUESTIONS } from '../config.js';

function getSweetResultMessage(score: number, total: number): { title: string; body: string } {
  const ratio = total > 0 ? score / total : 0;
  if (ratio >= 0.9) {
    return {
      title: 'You know us by heart',
      body: 'Every tiny detail, every inside joke, every mile — you carry all of it so effortlessly. No wonder you are my favorite person.',
    };
  }
  if (ratio >= 0.6) {
    return {
      title: 'So close to perfection',
      body: 'You remember almost everything that makes us, us — and the rest is just an excuse for another long late-night call.',
    };
  }
  return {
    title: 'Cute excuse for a rematch',
    body: 'Score never matters when the best part is making even more memories together. Ready for round two?',
  };
}

export function OurGamePage() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  const totalQuestions = OUR_GAME_QUESTIONS.length;
  const currentQuestion = OUR_GAME_QUESTIONS[currentIndex];
  const hasAnswered = selectedOption !== null;

  const handleSelectOption = (optionIndex: number) => {
    if (hasAnswered || !currentQuestion) return;
    setSelectedOption(optionIndex);
    if (optionIndex === currentQuestion.correctIndex) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNext = () => {
    if (currentIndex + 1 >= totalQuestions) {
      setIsFinished(true);
      return;
    }
    setCurrentIndex((prev) => prev + 1);
    setSelectedOption(null);
  };

  const handlePlayAgain = () => {
    setCurrentIndex(0);
    setSelectedOption(null);
    setScore(0);
    setIsFinished(false);
  };

  const result = getSweetResultMessage(score, totalQuestions);
  const progressPercent = isFinished
    ? 100
    : Math.round(((currentIndex + (hasAnswered ? 1 : 0)) / totalQuestions) * 100);

  return (
    <main className="relative overflow-x-clip">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-10 -z-10 mx-auto h-96 max-w-4xl rounded-full bg-amber-400/[0.05] blur-3xl"
      />

      <section className="mx-auto max-w-3xl px-4 pb-24 pt-14 sm:px-6 sm:pt-20 lg:px-8">
        <motion.header
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-amber-300/30 bg-amber-400/10 px-4 py-1 text-xs font-medium tracking-wide text-amber-200">
            <Sparkles className="h-3.5 w-3.5 text-amber-300" strokeWidth={1.75} />
            Adventures &amp; Wishes
          </span>

          <h1 className="mt-5 font-serif text-4xl font-medium tracking-tight text-stone-50 sm:text-6xl">
            Our Game
          </h1>

          <p className="mt-4 text-base leading-relaxed text-stone-300/80 sm:text-lg">
            The little things only we know.
          </p>
        </motion.header>

        {/* Progress Bar */}
        <div className="mt-10">
          <div className="mb-2 flex items-center justify-between text-xs font-medium text-stone-400 tabular-nums">
            <span>
              {isFinished
                ? `Completed · ${totalQuestions} questions`
                : `Question ${currentIndex + 1} of ${totalQuestions}`}
            </span>
            <span className="text-amber-300">Score: {score}</span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-rose-500/10">
            <motion.div
              animate={{ width: `${progressPercent}%` }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="h-full rounded-full bg-gradient-to-r from-rose-400 to-amber-300"
            />
          </div>
        </div>

        {/* Quiz Card or Results */}
        <div className="mt-6">
          <AnimatePresence mode="wait">
            {!isFinished && currentQuestion ? (
              <motion.div
                key={currentQuestion.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="rounded-3xl border border-rose-500/20 bg-[#120b0f]/85 p-6 shadow-[0_24px_60px_-24px_rgba(0,0,0,0.9)] backdrop-blur-xl sm:p-8"
              >
                <h2 className="font-serif text-2xl font-medium leading-snug text-stone-100 sm:text-3xl">
                  {currentQuestion.question}
                </h2>

                <div className="mt-6 grid gap-3">
                  {currentQuestion.options.map((option, idx) => {
                    const isSelected = selectedOption === idx;
                    const isCorrect = idx === currentQuestion.correctIndex;

                    let cardStyle =
                      'border-rose-500/20 bg-[#170e13]/80 text-stone-200 hover:border-rose-400/45 hover:bg-rose-500/10';
                    if (hasAnswered) {
                      if (isCorrect) {
                        cardStyle =
                          'border-emerald-400/55 bg-emerald-500/15 text-emerald-100';
                      } else if (isSelected) {
                        cardStyle = 'border-rose-400/60 bg-rose-500/20 text-rose-100';
                      } else {
                        cardStyle = 'border-rose-500/10 bg-[#110a0e]/60 text-stone-500';
                      }
                    }

                    return (
                      <button
                        key={idx}
                        type="button"
                        disabled={hasAnswered}
                        onClick={() => handleSelectOption(idx)}
                        className={[
                          'flex w-full items-center justify-between gap-3 rounded-2xl border px-4 py-3.5 text-left text-sm font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400/60 sm:px-5',
                          hasAnswered ? 'cursor-default' : 'cursor-pointer',
                          cardStyle,
                        ].join(' ')}
                      >
                        <span className="flex items-center gap-3">
                          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-current/25 text-xs opacity-80">
                            {String.fromCharCode(65 + idx)}
                          </span>
                          <span>{option}</span>
                        </span>

                        {hasAnswered && isCorrect && (
                          <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-300" />
                        )}
                        {hasAnswered && isSelected && !isCorrect && (
                          <XCircle className="h-4 w-4 shrink-0 text-rose-300" />
                        )}
                      </button>
                    );
                  })}
                </div>

                {hasAnswered && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-rose-500/15 pt-5"
                  >
                    <p className="text-sm text-rose-200/85">{currentQuestion.note}</p>

                    <button
                      type="button"
                      onClick={handleNext}
                      className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-rose-400/50 bg-rose-500/15 px-5 py-2.5 text-sm font-medium text-rose-100 transition-colors hover:bg-rose-500/25"
                    >
                      <span>
                        {currentIndex + 1 >= totalQuestions ? 'See our score' : 'Next question'}
                      </span>
                      <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
                    </button>
                  </motion.div>
                )}
              </motion.div>
            ) : (
              <motion.div
                key="results"
                initial={{ opacity: 0, scale: 0.97, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="rounded-3xl border border-amber-300/30 bg-[#140c11]/90 p-8 text-center shadow-[0_24px_60px_-24px_rgba(251,191,36,0.2)] backdrop-blur-xl sm:p-10"
              >
                <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-rose-400/40 bg-rose-500/15 text-rose-200">
                  <Heart className="h-6 w-6 fill-rose-400/55" strokeWidth={1.75} />
                </span>

                <p className="mt-5 text-xs font-medium tracking-wide text-amber-300">
                  Final Score
                </p>

                <p className="mt-2 font-serif text-5xl font-medium text-amber-200 tabular-nums sm:text-6xl">
                  {score} <span className="text-2xl text-stone-400">/ {totalQuestions}</span>
                </p>

                <h2 className="mt-4 font-serif text-2xl font-medium text-stone-100 sm:text-3xl">
                  {result.title}
                </h2>

                <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-stone-300/85 sm:text-base">
                  {result.body}
                </p>

                <button
                  type="button"
                  onClick={handlePlayAgain}
                  className="mt-8 inline-flex cursor-pointer items-center gap-2 rounded-full border border-rose-400/50 bg-rose-500/15 px-6 py-3 text-sm font-medium text-rose-100 transition-colors hover:border-rose-300/80 hover:bg-rose-500/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400/60"
                >
                  <RotateCcw className="h-4 w-4 text-rose-300" strokeWidth={1.75} />
                  <span>Play again</span>
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>
    </main>
  );
}
