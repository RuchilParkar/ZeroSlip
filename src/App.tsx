import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { EXPLORE_DROPDOWN, MEMORIES_DROPDOWN, PRIMARY_NAV_LINKS } from './data/navigation';

interface PageShellProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  accent?: 'rose' | 'gold';
}

function PageShell({ eyebrow, title, subtitle, accent = 'rose' }: PageShellProps) {
  return (
    <main className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
      <section className="rounded-3xl border border-rose-500/15 bg-[#120c10]/80 p-8 sm:p-12">
        <p
          className={[
            'text-xs font-medium tracking-wide',
            accent === 'gold' ? 'text-amber-300' : 'text-rose-300/85',
          ].join(' ')}
        >
          {eyebrow}
        </p>
        <h1 className="mt-3 font-serif text-3xl font-medium tracking-tight text-stone-100 sm:text-5xl">
          {title}
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-stone-400">{subtitle}</p>
      </section>

      {/* Scrollable sample cards to demonstrate the sticky blur navbar */}
      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {[1, 2, 3, 4, 5, 6].map((item) => (
          <div
            key={item}
            className="h-52 rounded-2xl border border-rose-500/12 bg-[#140d11]/60 p-6"
          >
            <div className="h-2.5 w-20 rounded-full bg-rose-500/20" />
            <div className="mt-4 h-4 w-3/4 rounded-full bg-stone-800/80" />
            <div className="mt-2.5 h-3 w-full rounded-full bg-stone-800/50" />
            <div className="mt-2 h-3 w-5/6 rounded-full bg-stone-800/40" />
          </div>
        ))}
      </div>
    </main>
  );
}

export function App() {
  return (
    <BrowserRouter>
      <div className="relative min-h-screen bg-[#0b080a] text-stone-100">
        {/* Subtle ambient backdrop so blur transparency on sticky header & dropdowns is visible */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-x-0 top-0 -z-10 h-[520px] bg-[radial-gradient(ellipse_75%_50%_at_50%_-10%,rgba(225,29,72,0.14),transparent)]"
        />

        <Navbar />

        <Routes>
          {PRIMARY_NAV_LINKS.map((link) => (
            <Route
              key={link.to}
              path={link.to}
              element={
                <PageShell
                  eyebrow="Our Space"
                  title={link.label}
                  subtitle={`You are viewing the ${link.label} page. Scroll down to test the sticky backdrop blur, or open Memories and Explore in the top navbar.`}
                />
              }
            />
          ))}

          {MEMORIES_DROPDOWN.items.map((item) => (
            <Route
              key={item.to}
              path={item.to}
              element={
                <PageShell
                  eyebrow={MEMORIES_DROPDOWN.header}
                  title={item.title}
                  subtitle={item.subtitle}
                />
              }
            />
          ))}

          {EXPLORE_DROPDOWN.items.map((item) => (
            <Route
              key={item.to}
              path={item.to}
              element={
                <PageShell
                  eyebrow={EXPLORE_DROPDOWN.header}
                  title={item.title}
                  subtitle={item.subtitle}
                  accent="gold"
                />
              }
            />
          ))}

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
