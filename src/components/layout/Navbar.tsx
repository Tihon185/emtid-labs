import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { RoutePath } from '../../types/studio';

interface NavbarProps {
  currentRoute: RoutePath;
  onNavigate: (route: RoutePath) => void;
}

const NAV_ITEMS: { label: string; route: RoutePath; matchPrefix?: string }[] = [
  { label: 'Home', route: '/' },
  { label: 'Work', route: '/work', matchPrefix: '/work' },
  { label: 'Capabilities', route: '/capabilities' },
  { label: 'Studio', route: '/studio' },
];

export const Navbar: React.FC<NavbarProps> = ({ currentRoute, onNavigate }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMobileOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const isActive = (item: { route: RoutePath; matchPrefix?: string }) => {
    if (item.matchPrefix) return currentRoute.startsWith(item.matchPrefix);
    return currentRoute === item.route;
  };

  const handleLinkClick = (route: RoutePath) => {
    setMobileOpen(false);
    onNavigate(route);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 h-[72px] border-b transition-[background-color,border-color] duration-300 ${
        scrolled
          ? 'bg-[#0A0A0A] border-white/10'
          : 'bg-[#0A0A0A]/96 border-white/[0.07]'
      }`}
    >
      <nav
        aria-label="Main navigation"
        className="site-container h-full flex items-center justify-between gap-6"
      >
        <a
          href="/"
          aria-label="EMTID Labs home"
          onClick={(event) => { event.preventDefault(); handleLinkClick('/'); }}
          className="group inline-flex items-center gap-2.5 shrink-0 font-display text-[17px] font-bold tracking-[-0.055em] text-[#EDEDED] cursor-pointer"
        >
          <span className="w-[26px] h-[26px] grid place-items-center rounded-full border border-white/25 text-[#DEDBD9] text-[12px] font-semibold transition-colors duration-300 group-hover:border-[#FFB7C5]/60 group-hover:text-[#FFB7C5]">
            E
          </span>
          <span>
            EMTID<span className="text-[#FFB7C5]">.</span>Labs
          </span>
        </a>

        <div aria-label="Primary pages" className="hidden lg:flex items-center gap-8 xl:gap-9">
          {NAV_ITEMS.map((item) => {
            const active = isActive(item);
            return (
              <a
                key={item.route}
                href={item.route}
                onClick={(event) => { event.preventDefault(); handleLinkClick(item.route); }}
                aria-current={active ? 'page' : undefined}
                className={`group relative min-h-[44px] flex items-center text-[12px] whitespace-nowrap transition-colors duration-200 cursor-pointer ${
                  active ? 'text-[#EDEDED]' : 'text-[#AAAAAA] hover:text-[#EDEDED]'
                }`}
              >
                {item.label}
                <span
                  className={`absolute left-0 right-0 -bottom-[7px] h-[1px] bg-[#FFB7C5]/70 origin-left transition-transform duration-300 ${
                    active ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                  }`}
                />
              </a>
            );
          })}
        </div>

        <div className="flex items-center gap-2.5">
          <div className="hidden md:block">
            <button
              type="button"
              onClick={() => handleLinkClick('/contact')}
              className="studio-button"
            >
              <span>Start a project</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>

          <button
            type="button"
            aria-expanded={mobileOpen}
            aria-controls="mobile-primary-navigation"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden w-11 h-11 grid place-items-center rounded-full border border-[#262626] text-[#EDEDED] cursor-pointer"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <nav id="mobile-primary-navigation" aria-label="Mobile navigation" className="lg:hidden absolute top-full inset-x-0 bg-[#0A0A0A] border-b border-[#262626] px-5 py-3 flex flex-col">
          {NAV_ITEMS.map((item) => {
            const active = isActive(item);
            return (
              <a
                key={item.route}
                href={item.route}
                onClick={(event) => { event.preventDefault(); handleLinkClick(item.route); }}
                className={`block text-left py-3.5 border-b border-white/[0.07] text-[13px] cursor-pointer ${
                  active ? 'text-[#EDEDED]' : 'text-[#AAAAAA]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
          <button
            type="button"
            onClick={() => handleLinkClick('/contact')}
            className="mt-4 mb-2 studio-button"
          >
            Start a project
          </button>
        </nav>
      )}
    </header>
  );
};
