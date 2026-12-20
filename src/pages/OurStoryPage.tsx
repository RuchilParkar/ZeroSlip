import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { BookHeart, Heart, Sparkles } from 'lucide-react';
import { STORY_CHAPTERS, STORY_ENDING_LINE, type StoryChapter } from '../config.js';

function resolvePhotoSrc(photo: string | null | undefined): string | null {
  if (!photo) return null;
  const trimmed = photo.trim();
  if (!trimmed) return null;
  if (
    trimmed.startsWith('http://') ||
    trimmed.startsWith('https://') ||
    trimmed.startsWith('/')
  ) {
    return trimmed;
  }
  return `/photos/${trimmed}`;
}

interface TimelineChapterItemProps {
  chapter: StoryChapter;
  index: number;
}

function TimelineChapterItem({ chapter, index }: TimelineChapterItemProps) {
  const itemRef = useRef<HTMLLIElement>(null);
  const isNodeInView = useInView(itemRef, { amount: 0.45 });
  const [photoFailed, setPhotoFailed] = useState(false);

  const isLeft = index % 2 === 0;
  const photoSrc = resolvePhotoSrc(chapter.photo);
  const showPhoto = Boolean(photoSrc) && !photoFailed;

  return (
    <li ref={itemRef} className="relative">
      {/* Center / Spine Heart Node */}
      <div
        className={[
          'absolute left-5 top-7 z-10 flex h-9 w-9 -translate-x-1/2 items-center justify-center rounded-full border transition-[transform,background-color,border-color,box-shadow] duration-500 ease-out md:left-1/2 md:top-1/2 md:-translate-y-1/2',
          isNodeInView
            ? 'scale-110 border-rose-300/80 bg-rose-500/30 shadow-[0_0_24px_rgba(251,113,133,0.65)]'
            : 'scale-100 border-rose-400/25 bg-[#150c11] shadow-none',
        ].join(' ')}
      >
        <Heart
          className={[
            'h-4 w-4 transition-colors duration-500',
            isNodeInView ? 'fill-rose-300 text-rose-100' : 'text-rose-300/60',
          ].join(' ')}
          strokeWidth={1.75}
        />
      </div>

      {/* Horizontal connector tick on desktop */}
      <span
        aria-hidden="true"
        className={[
          'pointer-events-none absolute top-1/2 hidden h-px w-8 -translate-y-1/2 md:block',
          isLeft
            ? 'right-1/2 mr-[18px] bg-gradient-to-l from-rose-400/40 to-transparent'
            : 'left-1/2 ml-[18px] bg-gradient-to-r from-rose-400/40 to-transparent',
        ].join(' ')}
      />

      {/* Alternating Card Wrapper */}
      <div
        className={[
          'w-full pl-14 md:w-1/2',
          isLeft ? 'md:pl-0 md:pr-12' : 'md:ml-auto md:pl-12',
        ].join(' ')}
      >
        <motion.article
          initial={{ opacity: 0, y: 24, x: isLeft ? -16 : 16 }}
          whileInView={{ opacity: 1, y: 0, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="group rounded-2xl border border-rose-500/18 bg-[#120b0f]/80 p-6 shadow-[0_20px_50px_-24px_rgba(0,0,0,0.9)] backdrop-blur-xl transition-colors duration-300 hover:border-rose-400/35 sm:p-7"
        >
          <p className="text-xs font-medium tracking-wide text-rose-300/85">
            {chapter.date}
          </p>

          <h2 className="mt-2 font-serif text-2xl font-medium tracking-tight text-stone-100 sm:text-[26px]">
            {chapter.title}
          </h2>

          <p className="mt-3 text-sm leading-relaxed text-stone-300/85 sm:text-[15px]">
            {chapter.description}
          </p>

          {showPhoto && photoSrc && (
            <div className="mt-5 overflow-hidden rounded-xl border border-rose-400/25 bg-rose-500/[0.06] p-1.5 shadow-[0_12px_32px_-12px_rgba(244,63,94,0.28)]">
              <img
                src={photoSrc}
                alt={chapter.photoAlt || chapter.title}
                loading="lazy"
                decoding="async"
                onError={() => setPhotoFailed(true)}
                className="aspect-[16/10] w-full rounded-lg object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
              />
            </div>
          )}
        </motion.article>
      </div>
    </li>
  );
}

export function OurStoryPage() {
  return (
    <main className="relative overflow-x-clip">
      {/* Ambient top glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-10 -z-10 mx-auto h-96 max-w-4xl rounded-full bg-rose-500/[0.07] blur-3xl"
      />

      <section className="mx-auto max-w-5xl px-4 pb-28 pt-14 sm:px-6 sm:pt-20 lg:px-8">
        {/* Page Header */}
        <motion.header
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-rose-400/25 bg-rose-500/10 px-4 py-1 text-xs font-medium tracking-wide text-rose-200/90">
            <BookHeart className="h-3.5 w-3.5 text-rose-300" strokeWidth={1.75} />
            Our Story
          </span>

          <h1 className="mt-5 font-serif text-4xl font-medium tracking-tight text-stone-50 sm:text-6xl">
            Every Chapter of Us
          </h1>

          <p className="mt-4 text-base leading-relaxed text-stone-300/80 sm:text-lg">
            Little moments, late-night calls, and milestones that turned miles into something
            unforgettable.
          </p>
        </motion.header>

        {/* Vertical Timeline */}
        <div className="relative mt-14 sm:mt-20">
          {/* Vertical center line (left-aligned on mobile, centered on md+) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 left-5 top-0 w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-rose-400/35 to-transparent md:left-1/2"
          />

          <ol className="space-y-9 md:space-y-14">
            {STORY_CHAPTERS.map((chapter, index) => (
              <TimelineChapterItem key={chapter.id} chapter={chapter} index={index} />
            ))}
          </ol>

          {/* Closing Line */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="relative mt-14 pl-14 text-left md:mt-20 md:pl-0 md:text-center"
          >
            <div
              aria-hidden="true"
              className="absolute left-5 top-1/2 flex h-7 w-7 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-amber-300/40 bg-[#150c11] text-amber-300 shadow-[0_0_18px_rgba(252,211,77,0.35)] md:static md:mx-auto md:mb-4 md:translate-x-0 md:translate-y-0"
            >
              <Sparkles className="h-3.5 w-3.5" strokeWidth={1.75} />
            </div>

            <p className="font-serif text-xl font-medium tracking-wide text-rose-200/95 sm:text-2xl">
              {STORY_ENDING_LINE}
            </p>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
