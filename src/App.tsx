import { lazy, Suspense, useEffect } from 'react';
import { MotionConfig } from 'framer-motion';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { MusicToggle } from './components/MusicToggle';
import { Navbar } from './components/Navbar';

const HomePage = lazy(() => import('./pages/HomePage').then((m) => ({ default: m.HomePage })));
const OurStoryPage = lazy(() =>
  import('./pages/OurStoryPage').then((m) => ({ default: m.OurStoryPage })),
);
const PlaylistPage = lazy(() =>
  import('./pages/PlaylistPage').then((m) => ({ default: m.PlaylistPage })),
);
const DistancePage = lazy(() =>
  import('./pages/DistancePage').then((m) => ({ default: m.DistancePage })),
);
const MissYouPage = lazy(() =>
  import('./pages/MissYouPage').then((m) => ({ default: m.MissYouPage })),
);
const LetterPage = lazy(() =>
  import('./pages/LetterPage').then((m) => ({ default: m.LetterPage })),
);
const MomentsPage = lazy(() =>
  import('./pages/MomentsPage').then((m) => ({ default: m.MomentsPage })),
);
const ReasonsPage = lazy(() =>
  import('./pages/ReasonsPage').then((m) => ({ default: m.ReasonsPage })),
);
const LoveJarPage = lazy(() =>
  import('./pages/LoveJarPage').then((m) => ({ default: m.LoveJarPage })),
);
const BucketListPage = lazy(() =>
  import('./pages/BucketListPage').then((m) => ({ default: m.BucketListPage })),
);
const OurGamePage = lazy(() =>
  import('./pages/OurGamePage').then((m) => ({ default: m.OurGamePage })),
);
const OurFuturePage = lazy(() =>
  import('./pages/OurFuturePage').then((m) => ({ default: m.OurFuturePage })),
);

const ROUTE_TITLES: Record<string, string> = {
  '/': 'Me & You · N & R',
  '/our-story': 'Our Story · N & R',
  '/playlist': 'Playlist · N & R',
  '/distance': 'Distance · N & R',
  '/miss-you': 'Miss You · N & R',
  '/memories/miss-you': 'Miss You · N & R',
  '/letter': 'A Letter For You · N & R',
  '/memories/letter': 'A Letter For You · N & R',
  '/moments': 'Moments & Milestones · N & R',
  '/memories/moments': 'Moments & Milestones · N & R',
  '/reasons': '100 Reasons · N & R',
  '/memories/reasons': '100 Reasons · N & R',
  '/love-jar': 'The Love Jar · N & R',
  '/memories/love-jar': 'The Love Jar · N & R',
  '/bucket-list': 'Bucket List · N & R',
  '/explore/bucket-list': 'Bucket List · N & R',
  '/our-game': 'Our Game · N & R',
  '/explore/our-game': 'Our Game · N & R',
  '/our-future': 'Our Future · N & R',
  '/explore/our-future': 'Our Future · N & R',
};

function PageTitleUpdater() {
  const { pathname } = useLocation();

  useEffect(() => {
    document.title = ROUTE_TITLES[pathname] ?? 'N & R · Little Moments & Wishes';
  }, [pathname]);

  return null;
}

function RouteFallback() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center px-4 text-sm text-rose-200/75">
      Loading…
    </div>
  );
}

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <PageTitleUpdater />

        <div className="relative min-h-screen overflow-x-clip bg-[#0b080a] text-stone-100">
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-full focus:border focus:border-rose-300/60 focus:bg-[#170e13] focus:px-4 focus:py-2 focus:text-xs focus:font-medium focus:text-rose-100"
          >
            Skip to content
          </a>

          {/* Subtle ambient backdrop so blur transparency on sticky header & dropdowns is visible */}
          <div
            aria-hidden="true"
            className="pointer-events-none fixed inset-x-0 top-0 -z-10 h-[520px] bg-[radial-gradient(ellipse_75%_50%_at_50%_-10%,rgba(225,29,72,0.14),transparent)]"
          />

          <Navbar />

          <div id="main-content">
            <Suspense fallback={<RouteFallback />}>
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/our-story" element={<OurStoryPage />} />
                <Route path="/playlist" element={<PlaylistPage />} />
                <Route path="/distance" element={<DistancePage />} />

                {/* Memories pages (accessible at both /<slug> and /memories/<slug>) */}
                <Route path="/miss-you" element={<MissYouPage />} />
                <Route path="/memories/miss-you" element={<MissYouPage />} />
                <Route path="/letter" element={<LetterPage />} />
                <Route path="/memories/letter" element={<LetterPage />} />
                <Route path="/moments" element={<MomentsPage />} />
                <Route path="/memories/moments" element={<MomentsPage />} />
                <Route path="/reasons" element={<ReasonsPage />} />
                <Route path="/memories/reasons" element={<ReasonsPage />} />
                <Route path="/love-jar" element={<LoveJarPage />} />
                <Route path="/memories/love-jar" element={<LoveJarPage />} />

                {/* Explore pages (accessible at both /<slug> and /explore/<slug>) */}
                <Route path="/bucket-list" element={<BucketListPage />} />
                <Route path="/explore/bucket-list" element={<BucketListPage />} />
                <Route path="/our-game" element={<OurGamePage />} />
                <Route path="/explore/our-game" element={<OurGamePage />} />
                <Route path="/our-future" element={<OurFuturePage />} />
                <Route path="/explore/our-future" element={<OurFuturePage />} />

                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </Suspense>
          </div>

          <MusicToggle />
        </div>
      </BrowserRouter>
    </MotionConfig>
  );
}

export default App;
