import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Heart, Menu, X } from 'lucide-react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import {
  EXPLORE_DROPDOWN,
  MEMORIES_DROPDOWN,
  PRIMARY_NAV_LINKS,
  type DropdownConfig,
} from '../data/navigation';

type DropdownId = DropdownConfig['id'];

const DROPDOWN_CONFIGS: DropdownConfig[] = [MEMORIES_DROPDOWN, EXPLORE_DROPDOWN];

export function Navbar() {
  const { pathname } = useLocation();
  const navRef = useRef<HTMLElement>(null);

  const [openDropdown, setOpenDropdown] = useState<DropdownId | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileAccordions, setMobileAccordions] = useState<Record<DropdownId, boolean>>({
    memories: false,
    explore: false,
  });

  // Close dropdowns and mobile drawer whenever the route changes
  useEffect(() => {
    setOpenDropdown(null);
    setMobileMenuOpen(false);
  }, [pathname]);

  // Close dropdowns and mobile drawer on outside click/tap or Escape
  useEffect(() => {
    function handlePointerDown(event: PointerEvent) {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setOpenDropdown(null);
        setMobileMenuOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setOpenDropdown(null);
        setMobileMenuOpen(false);
      }
    }

    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const toggleDesktopDropdown = (id: DropdownId) => {
    setOpenDropdown((prev) => (prev === id ? null : id));
  };

  const toggleMobileAccordion = (id: DropdownId) => {
    setMobileAccordions((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const isGroupActive = (config: DropdownConfig) => pathname.startsWith(config.basePath);

  return (
    <header
      ref={navRef}
      className="sticky top-0 z-50 w-full border-b border-rose-500/15 bg-[#0c080b]/80 backdrop-blur-xl"
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Subtle Brand Mark */}
        <Link
          to="/"
          className="group flex items-center gap-2.5 rounded-lg px-1.5 py-1 text-stone-100 transition-colors duration-150 hover:text-rose-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400/60"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-full border border-rose-400/30 bg-rose-500/10 text-rose-300 transition-colors duration-150 group-hover:border-rose-400/50 group-hover:bg-rose-500/15">
            <Heart className="h-4 w-4" strokeWidth={1.75} />
          </span>
          <span className="font-serif text-lg font-medium tracking-wide">
            N <span className="text-rose-400/80">&amp;</span> R
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-1 md:flex">
          {PRIMARY_NAV_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              onClick={() => setOpenDropdown(null)}
              className={({ isActive }) =>
                [
                  'rounded-lg px-3.5 py-2 text-sm font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400/60',
                  isActive
                    ? 'bg-rose-500/15 text-rose-100'
                    : 'text-stone-300 hover:bg-rose-500/10 hover:text-rose-100',
                ].join(' ')
              }
            >
              {item.label}
            </NavLink>
          ))}

          {DROPDOWN_CONFIGS.map((dropdown) => {
            const isOpen = openDropdown === dropdown.id;
            const isActive = isGroupActive(dropdown);
            const isActiveOrOpen = isOpen || isActive;
            const isExplore = dropdown.id === 'explore';

            return (
              <div key={dropdown.id} className="relative">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-haspopup="menu"
                  aria-controls={`desktop-menu-${dropdown.id}`}
                  onClick={() => toggleDesktopDropdown(dropdown.id)}
                  className={[
                    'inline-flex cursor-pointer items-center gap-1.5 text-sm font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400/60',
                    isExplore
                      ? [
                          'ml-1 rounded-full border px-4 py-1.5',
                          isActiveOrOpen
                            ? 'border-rose-400/75 bg-rose-500/18 text-rose-100'
                            : 'border-rose-400/45 bg-transparent text-rose-200/90 hover:border-rose-400/70 hover:bg-rose-500/10 hover:text-rose-100',
                        ].join(' ')
                      : [
                          'rounded-lg px-3.5 py-2',
                          isActiveOrOpen
                            ? 'bg-rose-500/15 text-rose-100'
                            : 'text-stone-300 hover:bg-rose-500/10 hover:text-rose-100',
                        ].join(' '),
                  ].join(' ')}
                >
                  <span>{dropdown.label}</span>
                  <ChevronDown
                    className={[
                      'h-4 w-4 transition-transform duration-200 ease-out',
                      isOpen ? 'rotate-180' : 'rotate-0',
                    ].join(' ')}
                    strokeWidth={1.75}
                  />
                </button>

                {/* Glassy Dark Dropdown Card */}
                <div
                  id={`desktop-menu-${dropdown.id}`}
                  role="menu"
                  aria-hidden={!isOpen}
                  className={[
                    'absolute right-0 top-full mt-2.5 w-80 origin-top-right rounded-2xl border border-rose-400/25 bg-[#150d12]/92 p-2 shadow-[0_24px_48px_-12px_rgba(0,0,0,0.85)] ring-1 ring-inset ring-white/[0.04] backdrop-blur-2xl',
                    'transition-[opacity,transform] duration-200 ease-out',
                    isOpen
                      ? 'pointer-events-auto translate-y-0 opacity-100'
                      : 'pointer-events-none -translate-y-2 opacity-0',
                  ].join(' ')}
                >
                  <div className="border-b border-rose-500/15 px-3 pb-2.5 pt-1.5">
                    <p
                      className={[
                        'text-xs font-medium tracking-wide',
                        isExplore ? 'text-amber-300' : 'text-rose-200/75',
                      ].join(' ')}
                    >
                      {dropdown.header}
                    </p>
                  </div>

                  <div className="mt-1.5 flex flex-col gap-0.5">
                    {dropdown.items.map((item) => {
                      const Icon = item.icon;
                      return (
                        <NavLink
                          key={item.to}
                          to={item.to}
                          role="menuitem"
                          tabIndex={isOpen ? 0 : -1}
                          onClick={() => setOpenDropdown(null)}
                          className={({ isActive: itemActive }) =>
                            [
                              'group/item flex items-start gap-3 rounded-xl px-3 py-2.5 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400/60',
                              itemActive
                                ? 'bg-rose-500/15 text-rose-100'
                                : 'text-stone-200 hover:bg-rose-500/10',
                            ].join(' ')
                          }
                        >
                          {({ isActive: itemActive }) => (
                            <>
                              <span
                                className={[
                                  'mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border transition-colors duration-150',
                                  itemActive
                                    ? 'border-rose-400/40 bg-rose-500/20 text-rose-200'
                                    : 'border-rose-400/15 bg-rose-500/10 text-rose-300 group-hover/item:border-rose-400/30 group-hover/item:bg-rose-500/15 group-hover/item:text-rose-200',
                                ].join(' ')}
                              >
                                <Icon className="h-4 w-4" strokeWidth={1.75} />
                              </span>
                              <span className="min-w-0 flex-1">
                                <span className="block font-serif text-[15px] font-medium leading-snug text-stone-100">
                                  {item.title}
                                </span>
                                <span className="mt-0.5 block text-xs leading-relaxed text-stone-400">
                                  {item.subtitle}
                                </span>
                              </span>
                            </>
                          )}
                        </NavLink>
                      );
                    })}
                  </div>
                </div>
              </div>
            );
          })}
        </nav>

        {/* Mobile Hamburger Button */}
        <button
          type="button"
          aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-nav-drawer"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-rose-400/25 bg-rose-500/10 text-rose-100 transition-colors duration-150 hover:border-rose-400/45 hover:bg-rose-500/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400/60 md:hidden"
        >
          {mobileMenuOpen ? (
            <X className="h-5 w-5" strokeWidth={1.75} />
          ) : (
            <Menu className="h-5 w-5" strokeWidth={1.75} />
          )}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      <div
        id="mobile-nav-drawer"
        aria-hidden={!mobileMenuOpen}
        className={[
          'grid transition-[grid-template-rows,opacity] duration-200 ease-out md:hidden',
          mobileMenuOpen ? 'grid-rows-[1fr] opacity-100' : 'pointer-events-none grid-rows-[0fr] opacity-0',
        ].join(' ')}
      >
        <div className="overflow-hidden border-t border-rose-500/15 bg-[#120b0f]/95 backdrop-blur-2xl">
          <nav
            aria-label="Mobile navigation"
            className="mx-auto flex max-h-[calc(100dvh-4rem)] max-w-6xl flex-col gap-1 overflow-y-auto px-4 py-4 sm:px-6"
          >
            {PRIMARY_NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                tabIndex={mobileMenuOpen ? 0 : -1}
                onClick={() => setMobileMenuOpen(false)}
                className={({ isActive }) =>
                  [
                    'rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400/60',
                    isActive
                      ? 'bg-rose-500/15 text-rose-100'
                      : 'text-stone-300 hover:bg-rose-500/10 hover:text-rose-100',
                  ].join(' ')
                }
              >
                {item.label}
              </NavLink>
            ))}

            {/* Expandable Accordions for Memories & Explore */}
            <div className="mt-1 flex flex-col gap-2">
              {DROPDOWN_CONFIGS.map((dropdown) => {
                const isExpanded = mobileAccordions[dropdown.id];
                const isActive = isGroupActive(dropdown);
                const isActiveOrOpen = isExpanded || isActive;
                const isExplore = dropdown.id === 'explore';

                return (
                  <div
                    key={dropdown.id}
                    className="rounded-2xl border border-rose-400/20 bg-[#170f14]/85"
                  >
                    <button
                      type="button"
                      tabIndex={mobileMenuOpen ? 0 : -1}
                      aria-expanded={isExpanded}
                      aria-controls={`mobile-accordion-${dropdown.id}`}
                      onClick={() => toggleMobileAccordion(dropdown.id)}
                      className={[
                        'flex w-full cursor-pointer items-center justify-between px-3.5 py-2.5 text-left text-sm font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400/60',
                        isExpanded ? 'rounded-t-2xl' : 'rounded-2xl',
                        isActiveOrOpen
                          ? 'bg-rose-500/15 text-rose-100'
                          : 'text-stone-200 hover:bg-rose-500/10',
                      ].join(' ')}
                    >
                      <span className="flex items-center gap-2.5">
                        {isExplore ? (
                          <span className="rounded-full border border-rose-400/50 px-3 py-0.5 text-rose-200">
                            {dropdown.label}
                          </span>
                        ) : (
                          <span>{dropdown.label}</span>
                        )}
                      </span>
                      <ChevronDown
                        className={[
                          'h-4 w-4 text-rose-300/80 transition-transform duration-200 ease-out',
                          isExpanded ? 'rotate-180' : 'rotate-0',
                        ].join(' ')}
                        strokeWidth={1.75}
                      />
                    </button>

                    <div
                      id={`mobile-accordion-${dropdown.id}`}
                      aria-hidden={!isExpanded}
                      className={[
                        'grid transition-[grid-template-rows,opacity] duration-200 ease-out',
                        isExpanded ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0',
                      ].join(' ')}
                    >
                      <div className="overflow-hidden">
                        <div className="border-t border-rose-500/15 px-3 pb-2 pt-2.5">
                          <p
                            className={[
                              'px-1 pb-2 text-xs font-medium tracking-wide',
                              isExplore ? 'text-amber-300' : 'text-rose-200/75',
                            ].join(' ')}
                          >
                            {dropdown.header}
                          </p>
                          <div className="flex flex-col gap-0.5">
                            {dropdown.items.map((item) => {
                              const Icon = item.icon;
                              return (
                                <NavLink
                                  key={item.to}
                                  to={item.to}
                                  tabIndex={mobileMenuOpen && isExpanded ? 0 : -1}
                                  onClick={() => setMobileMenuOpen(false)}
                                  className={({ isActive: itemActive }) =>
                                    [
                                      'flex items-start gap-3 rounded-xl px-2.5 py-2.5 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400/60',
                                      itemActive
                                        ? 'bg-rose-500/15 text-rose-100'
                                        : 'text-stone-200 hover:bg-rose-500/10',
                                    ].join(' ')
                                  }
                                >
                                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-rose-400/15 bg-rose-500/10 text-rose-300">
                                    <Icon className="h-4 w-4" strokeWidth={1.75} />
                                  </span>
                                  <span className="min-w-0 flex-1">
                                    <span className="block font-serif text-[15px] font-medium leading-snug text-stone-100">
                                      {item.title}
                                    </span>
                                    <span className="mt-0.5 block text-xs leading-relaxed text-stone-400">
                                      {item.subtitle}
                                    </span>
                                  </span>
                                </NavLink>
                              );
                            })}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
}
