import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Check, Heart, SquareCheckBig } from 'lucide-react';
import { BUCKET_LIST_ITEMS } from '../config.js';

const STORAGE_KEY = 'nr_bucket_list_checked';

function loadCheckedState(): Record<string, boolean> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Record<string, boolean>) : {};
  } catch {
    return {};
  }
}

export function BucketListPage() {
  const [checkedMap, setCheckedMap] = useState<Record<string, boolean>>(() =>
    loadCheckedState(),
  );

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(checkedMap));
    } catch {
      // Ignore storage quota errors
    }
  }, [checkedMap]);

  const totalCount = BUCKET_LIST_ITEMS.length;
  const doneCount = BUCKET_LIST_ITEMS.filter((item) => Boolean(checkedMap[item.id])).length;
  const progressPercent = totalCount > 0 ? Math.round((doneCount / totalCount) * 100) : 0;

  const toggleItem = (id: string) => {
    setCheckedMap((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <main className="relative overflow-x-clip">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-10 -z-10 mx-auto h-96 max-w-4xl rounded-full bg-amber-400/[0.05] blur-3xl"
      />

      <section className="mx-auto max-w-4xl px-4 pb-24 pt-14 sm:px-6 sm:pt-20 lg:px-8">
        <motion.header
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-amber-300/30 bg-amber-400/10 px-4 py-1 text-xs font-medium tracking-wide text-amber-200">
            <SquareCheckBig className="h-3.5 w-3.5 text-amber-300" strokeWidth={1.75} />
            Adventures &amp; Wishes
          </span>

          <h1 className="mt-5 font-serif text-4xl font-medium tracking-tight text-stone-50 sm:text-6xl">
            Bucket List
          </h1>

          <p className="mt-4 text-base leading-relaxed text-stone-300/80 sm:text-lg">
            Things we want to do together — one checked-off dream at a time.
          </p>
        </motion.header>

        {/* Progress Bar Card */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 rounded-2xl border border-rose-500/20 bg-[#120b0f]/85 p-5 backdrop-blur-xl sm:p-6"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="font-serif text-lg font-medium text-stone-100 tabular-nums">
              {doneCount} of {totalCount} dreams done
            </p>
            <span className="text-xs font-medium text-amber-300 tabular-nums">
              {progressPercent}%
            </span>
          </div>

          <div className="mt-3 h-2.5 w-full overflow-hidden rounded-full bg-rose-500/10">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${progressPercent}%` }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="h-full rounded-full bg-gradient-to-r from-rose-400 via-pink-400 to-amber-300"
            />
          </div>
        </motion.div>

        {/* Checklist Cards */}
        <div className="mt-7 grid gap-3.5 sm:grid-cols-2">
          {BUCKET_LIST_ITEMS.map((item, index) => {
            const isChecked = Boolean(checkedMap[item.id]);

            return (
              <motion.button
                key={item.id}
                type="button"
                role="checkbox"
                aria-checked={isChecked}
                onClick={() => toggleItem(item.id)}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.05 * index, ease: [0.22, 1, 0.36, 1] }}
                className={[
                  'group flex w-full cursor-pointer items-start gap-4 rounded-2xl border p-5 text-left transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400/60',
                  isChecked
                    ? 'border-rose-400/40 bg-rose-500/12'
                    : 'border-rose-500/15 bg-[#120b0f]/80 hover:border-rose-400/35 hover:bg-[#160d12]/90',
                ].join(' ')}
              >
                {/* Checkbox */}
                <span
                  aria-hidden="true"
                  className={[
                    'mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border transition-colors duration-200',
                    isChecked
                      ? 'border-rose-300 bg-rose-500/30 text-rose-100'
                      : 'border-rose-400/35 bg-transparent text-transparent group-hover:border-rose-300/60',
                  ].join(' ')}
                >
                  <Check className="h-3.5 w-3.5" strokeWidth={2.25} />
                </span>

                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-2">
                    <span
                      className={[
                        'font-serif text-lg font-medium leading-snug transition-colors duration-200',
                        isChecked
                          ? 'text-rose-200/75 line-through decoration-rose-400 decoration-2'
                          : 'text-stone-100',
                      ].join(' ')}
                    >
                      {item.title}
                    </span>

                    {isChecked && (
                      <motion.span
                        initial={{ scale: 0.4, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ type: 'spring', stiffness: 420, damping: 22 }}
                        className="mt-1 shrink-0"
                      >
                        <Heart
                          className="h-4 w-4 fill-rose-400 text-rose-300"
                          strokeWidth={1.75}
                        />
                      </motion.span>
                    )}
                  </div>

                  {item.date && (
                    <span className="mt-2 inline-flex items-center gap-1.5 text-xs text-stone-400">
                      <Calendar className="h-3 w-3 text-rose-300/75" strokeWidth={1.75} />
                      {item.date}
                    </span>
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
