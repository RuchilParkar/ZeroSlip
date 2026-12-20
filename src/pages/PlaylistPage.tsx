import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Disc3, Headphones, Heart, Music2, Sparkles } from 'lucide-react';
import { PLAYLIST_TABS, SONG_OF_THE_WEEK, type SongReminder } from '../config.js';

type TabKey = 'english' | 'hindi';

function toSpotifyEmbedUrl(rawUrl: string): string | null {
  const trimmed = rawUrl.trim();
  if (!trimmed || trimmed.startsWith('[')) return null;

  try {
    const parsed = new URL(trimmed);
    if (!parsed.hostname.includes('spotify.com')) return null;

    if (parsed.pathname.startsWith('/embed/')) {
      return parsed.toString();
    }

    const match = parsed.pathname.match(/\/(playlist|album|track)\/([a-zA-Z0-9]+)/);
    if (!match) return null;

    const [, kind, id] = match;
    return `https://open.spotify.com/embed/${kind}/${id}?utm_source=generator&theme=0`;
  } catch {
    return null;
  }
}

interface VinylBadgeProps {
  size?: 'sm' | 'lg';
}

function VinylBadge({ size = 'sm' }: VinylBadgeProps) {
  const outerSize = size === 'lg' ? 'h-16 w-16 sm:h-20 sm:w-20' : 'h-11 w-11';
  const iconSize = size === 'lg' ? 'h-7 w-7 sm:h-8 sm:w-8' : 'h-5 w-5';

  return (
    <div
      aria-hidden="true"
      className={[
        'relative flex shrink-0 items-center justify-center rounded-full border border-rose-400/30 bg-[radial-gradient(circle_at_center,#fb7185_0%,#881337_22%,#181014_26%,#0c080a_68%,#261820_100%)] shadow-[0_8px_24px_-8px_rgba(244,63,94,0.45)] transition-transform duration-500 group-hover:[animation:spin_3s_linear_infinite]',
        outerSize,
      ].join(' ')}
    >
      <span className="pointer-events-none absolute inset-1.5 rounded-full border border-white/[0.06]" />
      <Disc3 className={[iconSize, 'text-rose-200/80'].join(' ')} strokeWidth={1.5} />
    </div>
  );
}

interface SongReminderCardProps {
  song: SongReminder;
  index: number;
}

function SongReminderCard({ song, index }: SongReminderCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
      className="group flex items-start gap-4 rounded-2xl border border-rose-500/15 bg-[#120b0f]/80 p-5 backdrop-blur-xl transition-colors duration-200 hover:border-rose-400/35 hover:bg-[#160e13]/90"
    >
      <VinylBadge size="sm" />

      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
          <h3 className="font-serif text-lg font-medium leading-snug text-stone-100">
            {song.title}
          </h3>
          <span className="text-xs font-medium text-rose-300/85">{song.artist}</span>
        </div>
        <p className="mt-1.5 text-sm leading-relaxed text-stone-400">{song.note}</p>
      </div>
    </motion.article>
  );
}

export function PlaylistPage() {
  const [activeTab, setActiveTab] = useState<TabKey>('english');
  const currentTab = PLAYLIST_TABS[activeTab];
  const embedUrl = toSpotifyEmbedUrl(currentTab.spotifyUrl);

  const tabs: TabKey[] = ['english', 'hindi'];

  return (
    <main className="relative overflow-x-clip">
      {/* Ambient top glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-10 -z-10 mx-auto h-96 max-w-4xl rounded-full bg-rose-500/[0.07] blur-3xl"
      />

      <section className="mx-auto max-w-5xl px-4 pb-24 pt-14 sm:px-6 sm:pt-20 lg:px-8">
        {/* Header */}
        <motion.header
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-rose-400/25 bg-rose-500/10 px-4 py-1 text-xs font-medium tracking-wide text-rose-200/90">
            <Headphones className="h-3.5 w-3.5 text-rose-300" strokeWidth={1.75} />
            Our Soundtrack
          </span>

          <h1 className="mt-5 font-serif text-4xl font-medium tracking-tight text-stone-50 sm:text-6xl">
            Songs That Hold Us
          </h1>

          <p className="mt-4 text-base leading-relaxed text-stone-300/80 sm:text-lg">
            Every melody that bridges the miles between our headphones.
          </p>
        </motion.header>

        {/* Song of the Week Highlight Card */}
        <motion.section
          aria-label="Song of the week"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="group relative mt-10 overflow-hidden rounded-3xl border border-rose-400/25 bg-[#150c12]/85 p-6 shadow-[0_24px_60px_-24px_rgba(0,0,0,0.9)] backdrop-blur-xl sm:mt-12 sm:p-8"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_60%_at_90%_20%,rgba(251,191,36,0.08),transparent)]"
          />

          <div className="relative flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-4 sm:items-center sm:gap-6">
              <VinylBadge size="lg" />

              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-300/35 bg-amber-400/10 px-3 py-0.5 text-xs font-medium text-amber-200">
                    <Sparkles className="h-3 w-3" strokeWidth={1.75} />
                    Song of the week
                  </span>
                  <span className="text-xs text-stone-400">{SONG_OF_THE_WEEK.language}</span>
                </div>

                <h2 className="mt-2.5 font-serif text-2xl font-medium tracking-tight text-stone-50 sm:text-3xl">
                  {SONG_OF_THE_WEEK.title}{' '}
                  <span className="text-lg font-normal text-rose-300/90 sm:text-xl">
                    · {SONG_OF_THE_WEEK.artist}
                  </span>
                </h2>

                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-stone-300/85">
                  {SONG_OF_THE_WEEK.note}
                </p>
              </div>
            </div>
          </div>
        </motion.section>

        {/* Pill Toggle Tabs */}
        <div className="mt-10 flex justify-center sm:mt-12">
          <div
            role="tablist"
            aria-label="Playlist language"
            className="inline-flex items-center gap-1.5 rounded-full border border-rose-500/20 bg-[#120b0f]/90 p-1.5 backdrop-blur-xl"
          >
            {tabs.map((tabKey) => {
              const tab = PLAYLIST_TABS[tabKey];
              const isSelected = activeTab === tabKey;

              return (
                <button
                  key={tabKey}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-controls={`playlist-panel-${tabKey}`}
                  onClick={() => setActiveTab(tabKey)}
                  className={[
                    'relative cursor-pointer rounded-full px-5 py-2 text-sm font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400/60 sm:px-6',
                    isSelected ? 'text-rose-100' : 'text-stone-400 hover:text-stone-200',
                  ].join(' ')}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="playlist-pill-bg"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-full border border-rose-400/50 bg-rose-500/20 shadow-[0_6px_20px_-6px_rgba(244,63,94,0.4)]"
                    />
                  )}

                  <span className="relative z-10">{tab.label}</span>

                  {isSelected && (
                    <motion.span
                      layoutId="playlist-tab-underline"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute bottom-1 left-5 right-5 z-10 h-0.5 rounded-full bg-gradient-to-r from-rose-400 via-amber-300 to-rose-400"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Tab Panel */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            id={`playlist-panel-${activeTab}`}
            role="tabpanel"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 space-y-10"
          >
            {/* Spotify Embed Section */}
            <div className="overflow-hidden rounded-3xl border border-rose-500/20 bg-[#120b0f]/80 p-3 shadow-[0_24px_60px_-24px_rgba(0,0,0,0.85)] backdrop-blur-xl sm:p-4">
              {embedUrl ? (
                <iframe
                  title={`${currentTab.label} Spotify playlist`}
                  src={embedUrl}
                  width="100%"
                  height="380"
                  allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                  loading="lazy"
                  className="w-full rounded-2xl border-0"
                />
              ) : (
                <div className="flex min-h-[260px] flex-col items-center justify-center rounded-2xl border border-dashed border-rose-400/25 bg-[#0e090c]/80 px-6 py-10 text-center">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-rose-400/30 bg-rose-500/10 text-rose-300">
                    <Music2 className="h-6 w-6" strokeWidth={1.75} />
                  </span>
                  <h2 className="mt-4 font-serif text-xl font-medium text-stone-100">
                    {currentTab.label} Spotify Playlist
                  </h2>
                  <p className="mt-2 max-w-md text-sm leading-relaxed text-stone-400">
                    Replace{' '}
                    <code className="rounded bg-rose-500/15 px-1.5 py-0.5 text-xs text-rose-200">
                      {currentTab.spotifyUrl}
                    </code>{' '}
                    in{' '}
                    <code className="rounded bg-stone-800/80 px-1.5 py-0.5 text-xs text-stone-200">
                      src/config.js
                    </code>{' '}
                    with your Spotify playlist link to load the live player here.
                  </p>
                </div>
              )}
            </div>

            {/* Songs that remind me of you */}
            <div>
              <div className="mb-5 flex items-center justify-between gap-4">
                <div className="flex items-center gap-2.5">
                  <Heart className="h-4 w-4 text-rose-300" strokeWidth={1.75} />
                  <h2 className="font-serif text-2xl font-medium text-stone-100 sm:text-3xl">
                    Songs that remind me of you
                  </h2>
                </div>
                <span className="hidden text-xs text-stone-400 sm:inline">
                  Hover a track to spin the vinyl
                </span>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                {currentTab.songs.map((song, index) => (
                  <SongReminderCard key={song.id} song={song} index={index} />
                ))}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </section>
    </main>
  );
}
