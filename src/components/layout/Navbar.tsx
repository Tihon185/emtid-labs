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
      className={`fixed top-0 inset-x-0 z-50 border-b transition-all duration-300 ${
        scrolled
          ? 'h-[66px] bg-[#0A0A0A]/94 border-white/10 backdrop-blur-lg'
          : 'h-[76px] bg-[#0A0A0A]/78 border-white/[0.07] backdrop-blur-lg'
      }`}
    >
      <nav
        aria-label="Main navigation"
        className="w-[min(1440px,calc(100%-40px))] sm:w-[min(1440px,calc(100%-84px))] mx-auto h-full flex items-center justify-between gap-6"
      >
        <button
          type="button"
          aria-label="EMTID Labs home"
          onClick={() => handleLinkClick('/')}
          className="group inline-flex items-center gap-2.5 shrink-0 font-display text-[17px] font-bold tracking-[-0.055em] text-[#EDEDED] cursor-pointer"
        >
          <span className="w-[26px] h-[26px] grid place-items-center rounded-full border border-white/25 text-[#DEDBD9] text-[12px] font-semibold transition-colors duration-300 group-hover:border-[#FFB7C5]/60 group-hover:text-[#FFB7C5]">
            E
          </span>
          <span>
            EMTID<span className="text-[#FFB7C5]">.</span>Labs
          </span>
        </button>

        <div aria-label="Primary pages" className="hidden md:flex items-center gap-8 lg:gap-9">
          {NAV_ITEMS.map((item) => {
            const active = isActive(item);
            return (
              <button
                key={item.route}
                type="button"
                onClick={() => handleLinkClick(item.route)}
                aria-current={active ? 'page' : undefined}
                className={`relative text-[12px] whitespace-nowrap transition-colors duration-200 cursor-pointer ${
                  active ? 'text-[#EDEDED]' : 'text-[#AAAAAA] hover:text-[#EDEDED]'
                }`}
              >
                {item.label}
                <span
                  className={`absolute left-0 right-0 -bottom-[7px] h-[1px] bg-[#FFB7C5]/70 origin-left transition-transform duration-300 ${
                    active ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                  }`}
                />
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => handleLinkClick('/contact')}
            className="inline-flex items-center justify-center gap-2.5 min-h-[38px] sm:min-h-[40px] px-4 border border-white/[0.23] rounded-full bg-white/[0.025] text-[#EDEDED] text-[11px] font-medium whitespace-nowrap transition-all duration-300 hover:bg-white/[0.085] hover:border-white/[0.46] hover:-translate-y-[1px] cursor-pointer"
          >
            <span>Let&apos;s talk</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>

          <button
            type="button"
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden w-[40px] h-[40px] grid place-items-center rounded-full border border-[#262626] text-[#EDEDED] cursor-pointer"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <div className="md:hidden absolute top-full inset-x-0 bg-[#0A0A0A]/98 border-b border-[#262626] px-5 py-3 flex flex-col">
          {NAV_ITEMS.map((item) => {
            const active = isActive(item);
            return (
              <button
                key={item.route}
                type="button"
                onClick={() => handleLinkClick(item.route)}
                className={`text-left py-3.5 border-b border-white/[0.07] text-[13px] cursor-pointer ${
                  active ? 'text-[#EDEDED]' : 'text-[#AAAAAA]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
          <button
            type="button"
            onClick={() => handleLinkClick('/contact')}
            className="mt-4 mb-2 py-3 px-4 rounded-full border border-white/25 text-center text-[12px] text-[#EDEDED] cursor-pointer"
          >
            Start a project ↗
          </button>
        </div>
      )}
    </header>
  );
};
