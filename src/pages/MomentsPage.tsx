import { useEffect, useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Calendar, CalendarHeart, Plus, Sparkles, X } from 'lucide-react';
import { ADDITIONAL_MOMENTS, MILESTONE_MOMENTS, type MilestoneMoment } from '../config.js';

const STORAGE_KEY = 'nr_custom_moments';

interface MomentStatus {
  kind: 'countdown' | 'ago' | 'today';
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  badge: string;
}

function getNextRecurringMs(isoDate: string, nowMs: number): number {
  const parsed = new Date(`${isoDate}T00:00:00`);
  const nowDate = new Date(nowMs);
  const month = parsed.getMonth();
  const day = parsed.getDate();

  let target = new Date(nowDate.getFullYear(), month, day, 0, 0, 0, 0);
  if (
    target.getTime() < nowMs &&
    !(nowDate.getMonth() === month && nowDate.getDate() === day)
  ) {
    target = new Date(nowDate.getFullYear() + 1, month, day, 0, 0, 0, 0);
  }
  return target.getTime();
}

function getMomentStatus(moment: MilestoneMoment, nowMs: number): MomentStatus {
  const baseMs = new Date(`${moment.date}T00:00:00`).getTime();
  if (Number.isNaN(baseMs)) {
    return { kind: 'ago', days: 0, hours: 0, minutes: 0, seconds: 0, badge: 'Milestone' };
  }

  if (moment.recurring) {
    const nowDate = new Date(nowMs);
    const parsed = new Date(`${moment.date}T00:00:00`);
    if (nowDate.getMonth() === parsed.getMonth() && nowDate.getDate() === parsed.getDate()) {
      return {
        kind: 'today',
        days: 0,
        hours: 0,
        minutes: 0,
        seconds: 0,
        badge: 'Today ✨',
      };
    }

    const nextMs = getNextRecurringMs(moment.date, nowMs);
    const diff = Math.max(0, nextMs - nowMs);
    const totalSec = Math.floor(diff / 1000);
    return {
      kind: 'countdown',
      days: Math.floor(totalSec / 86400),
      hours: Math.floor((totalSec % 86400) / 3600),
      minutes: Math.floor((totalSec % 3600) / 60),
      seconds: totalSec % 60,
      badge: 'Annual Countdown',
    };
  }

  const diffMs = baseMs - nowMs;
  if (diffMs > 0) {
    const totalSec = Math.floor(diffMs / 1000);
    return {
      kind: 'countdown',
      days: Math.floor(totalSec / 86400),
      hours: Math.floor((totalSec % 86400) / 3600),
      minutes: Math.floor((totalSec % 3600) / 60),
      seconds: totalSec % 60,
      badge: 'Countdown',
    };
  }

  const elapsedDays = Math.floor(Math.abs(diffMs) / 86400000);
  if (elapsedDays === 0) {
    return {
      kind: 'today',
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      badge: 'Today',
    };
  }

  return {
    kind: 'ago',
    days: elapsedDays,
    hours: 0,
    minutes: 0,
    seconds: 0,
    badge: 'Memory',
  };
}

function padTwo(n: number) {
  return String(n).padStart(2, '0');
}

export function MomentsPage() {
  const [now, setNow] = useState(() => Date.now());
  const [showAddForm, setShowAddForm] = useState(false);
  const [customMoments, setCustomMoments] = useState<MilestoneMoment[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? (JSON.parse(saved) as MilestoneMoment[]) : [];
    } catch {
      return [];
    }
  });

  const [title, setTitle] = useState('');
  const [date, setDate] = useState('');
  const [note, setNote] = useState('');
  const [recurring, setRecurring] = useState(false);

  useEffect(() => {
    const timer = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  const allMoments: MilestoneMoment[] = [
    ...MILESTONE_MOMENTS,
    ...ADDITIONAL_MOMENTS,
    ...customMoments,
  ];

  const handleAddMoment = (e: FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !date) return;

    const formatted = new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    }).format(new Date(`${date}T00:00:00`));

    const newMoment: MilestoneMoment = {
      id: `custom-${Date.now()}`,
      title: title.trim(),
      date,
      displayDate: formatted,
      note: note.trim() || 'A special moment saved in our calendar.',
      recurring,
    };

    const next = [...customMoments, newMoment];
    setCustomMoments(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage quota errors
    }

    setTitle('');
    setDate('');
    setNote('');
    setRecurring(false);
    setShowAddForm(false);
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
            <Calendar className="h-3.5 w-3.5 text-rose-300" strokeWidth={1.75} />
            Our Calendar
          </span>

          <h1 className="mt-5 font-serif text-4xl font-medium tracking-tight text-stone-50 sm:text-6xl">
            Moments &amp; Milestones
          </h1>

          <p className="mt-4 text-base leading-relaxed text-stone-300/80 sm:text-lg">
            Our dates, milestones &amp; countdowns — every day behind us and every celebration ahead.
          </p>

          <div className="mt-7 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAddForm((prev) => !prev)}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-rose-400/45 bg-rose-500/15 px-5 py-2.5 text-sm font-medium text-rose-100 transition-colors hover:border-rose-300/75 hover:bg-rose-500/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400/60"
            >
              {showAddForm ? (
                <>
                  <X className="h-4 w-4" strokeWidth={1.75} />
                  Close form
                </>
              ) : (
                <>
                  <Plus className="h-4 w-4" strokeWidth={1.75} />
                  Add moment
                </>
              )}
            </button>
          </div>
        </motion.header>

        {/* Add Moment Form */}
        <AnimatePresence>
          {showAddForm && (
            <motion.form
              onSubmit={handleAddMoment}
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25 }}
              className="mx-auto mt-8 max-w-2xl overflow-hidden"
            >
              <div className="rounded-2xl border border-rose-400/25 bg-[#140c11]/90 p-6 backdrop-blur-xl">
                <h2 className="font-serif text-xl font-medium text-stone-100">Add a Moment</h2>
                <p className="mt-1 text-xs text-stone-400">
                  Saved in your browser — or edit <code className="text-rose-200">ADDITIONAL_MOMENTS</code> in{' '}
                  <code className="text-stone-300">src/config.js</code> to keep permanently.
                </p>

                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-medium text-stone-300" htmlFor="moment-title">
                      Title
                    </label>
                    <input
                      id="moment-title"
                      type="text"
                      required
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      placeholder="First Movie Date"
                      className="mt-1.5 w-full rounded-xl border border-rose-500/25 bg-[#0d080b] px-3.5 py-2 text-sm text-stone-100 placeholder:text-stone-500 focus:border-rose-400/60 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-stone-300" htmlFor="moment-date">
                      Date
                    </label>
                    <input
                      id="moment-date"
                      type="date"
                      required
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-rose-500/25 bg-[#0d080b] px-3.5 py-2 text-sm text-stone-100 focus:border-rose-400/60 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="mt-4">
                  <label className="block text-xs font-medium text-stone-300" htmlFor="moment-note">
                    Short note
                  </label>
                  <input
                    id="moment-note"
                    type="text"
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder="Why this day matters to us"
                    className="mt-1.5 w-full rounded-xl border border-rose-500/25 bg-[#0d080b] px-3.5 py-2 text-sm text-stone-100 placeholder:text-stone-500 focus:border-rose-400/60 focus:outline-none"
                  />
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
                  <label className="inline-flex cursor-pointer items-center gap-2 text-xs text-stone-300">
                    <input
                      type="checkbox"
                      checked={recurring}
                      onChange={(e) => setRecurring(e.target.checked)}
                      className="h-4 w-4 rounded border-rose-400/40 accent-rose-500"
                    />
                    Repeat annually (countdown every year)
                  </label>

                  <button
                    type="submit"
                    className="cursor-pointer rounded-full border border-rose-400/50 bg-rose-500/20 px-5 py-2 text-xs font-medium text-rose-100 transition-colors hover:bg-rose-500/30"
                  >
                    Save Moment
                  </button>
                </div>
              </div>
            </motion.form>
          )}
        </AnimatePresence>

        {/* Milestones Grid */}
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {allMoments.map((moment, index) => {
            const status = getMomentStatus(moment, now);
            const isCountdown = status.kind === 'countdown';

            return (
              <motion.article
                key={moment.id}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-col justify-between rounded-2xl border border-rose-500/18 bg-[#120b0f]/80 p-6 backdrop-blur-xl transition-colors duration-200 hover:border-rose-400/35"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={[
                        'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-medium',
                        isCountdown
                          ? 'border-amber-300/30 bg-amber-400/10 text-amber-200'
                          : 'border-rose-400/25 bg-rose-500/10 text-rose-200/85',
                      ].join(' ')}
                    >
                      {isCountdown ? (
                        <Sparkles className="h-3 w-3" strokeWidth={1.75} />
                      ) : (
                        <CalendarHeart className="h-3 w-3" strokeWidth={1.75} />
                      )}
                      {status.badge}
                    </span>

                    <span className="text-xs text-stone-400">{moment.displayDate}</span>
                  </div>

                  <h2 className="mt-4 font-serif text-2xl font-medium text-stone-100">
                    {moment.title}
                  </h2>

                  <p className="mt-2 text-sm leading-relaxed text-stone-400">{moment.note}</p>
                </div>

                <div className="mt-6 border-t border-rose-500/15 pt-4">
                  {status.kind === 'today' ? (
                    <p className="font-serif text-2xl font-medium text-amber-300">
                      Happening today
                    </p>
                  ) : isCountdown ? (
                    <div>
                      <p className="font-serif text-2xl font-medium text-amber-200 tabular-nums">
                        {status.days.toLocaleString('en-US')}{' '}
                        <span className="text-sm font-normal text-stone-400">days left</span>
                      </p>
                      <p className="mt-0.5 text-xs text-stone-400 tabular-nums">
                        {padTwo(status.hours)}h : {padTwo(status.minutes)}m :{' '}
                        {padTwo(status.seconds)}s
                      </p>
                    </div>
                  ) : (
                    <p className="font-serif text-2xl font-medium text-rose-100 tabular-nums">
                      {status.days.toLocaleString('en-US')}{' '}
                      <span className="text-sm font-normal text-stone-400">days ago</span>
                    </p>
                  )}
                </div>
              </motion.article>
            );
          })}
        </div>
      </section>
    </main>
  );
}
