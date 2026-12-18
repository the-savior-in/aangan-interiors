import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { siteConfig } from '../config/siteConfig';
import { CloseIcon, MenuIcon } from './Icons';

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-[#FAF7EE]/95 backdrop-blur-sm border-b border-[#DFD8C5]">
      <div className="max-w-[1380px] mx-auto px-6 md:px-10 h-20 flex items-center justify-between">
        <Link
          to="/"
          onClick={() => setMobileOpen(false)}
          className="flex items-center gap-3 group"
        >
          <span className="font-serif text-2xl md:text-[26px] tracking-[0.14em] uppercase text-[#2E2718] font-medium">
            {siteConfig.brand.shortName}
          </span>
          <span className="hidden sm:inline-block text-[10px] tracking-[0.26em] uppercase text-[#5C5442] border-l border-[#DFD8C5] pl-3">
            Interiors
          </span>
        </Link>

        {/* Desktop navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-9"
        >
          {siteConfig.nav.links.map((item) => {
            const isHashLink = item.to.includes('#');
            if (isHashLink) {
              return (
                <Link
                  key={item.label}
                  to={item.to}
                  className="text-xs uppercase tracking-[0.2em] text-[#5C5442] hover:text-[#2E2718] transition-colors"
                >
                  {item.label}
                </Link>
              );
            }
            return (
              <NavLink
                key={item.label}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `text-xs uppercase tracking-[0.2em] transition-colors pb-0.5 ${
                    isActive
                      ? 'text-[#2E2718] border-b border-[#2E2718]'
                      : 'text-[#5C5442] hover:text-[#2E2718]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            );
          })}

          <Link
            to={siteConfig.nav.ctaTo}
            className="text-xs uppercase tracking-[0.18em] px-5 py-2.5 border border-[#2E2718] text-[#2E2718] hover:bg-[#2E2718] hover:text-[#FAF7EE] transition-colors"
          >
            {siteConfig.nav.ctaLabel}
          </Link>
        </nav>

        {/* Mobile menu trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="lg:hidden p-2 -mr-2 text-[#2E2718] hover:text-[#8C6239] transition-colors"
        >
          {mobileOpen ? <CloseIcon className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[#DFD8C5] bg-[#FAF7EE] px-6 py-6">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-5">
            {siteConfig.nav.links.map((item) => (
              <Link
                key={item.label}
                to={item.to}
                onClick={() => setMobileOpen(false)}
                className="text-sm uppercase tracking-[0.2em] text-[#2E2718] py-1 border-b border-[#DFD8C5]/70"
              >
                {item.label}
              </Link>
            ))}
            <Link
              to={siteConfig.nav.ctaTo}
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex justify-center items-center text-xs uppercase tracking-[0.2em] px-5 py-3 bg-[#2E2718] text-[#FAF7EE]"
            >
              {siteConfig.nav.ctaLabel}
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
