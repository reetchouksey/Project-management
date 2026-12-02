import React, { useState, useEffect } from 'react';
import { BRAND_COMPANY, BRAND_SUBTITLE, DEMO_URL, LOGIN_URL, NAVIGATION_LINKS } from '../../config';
import { Button } from '../ui/Button';
import { Menu, X } from 'lucide-react';

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 30) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/90 dark:bg-[#07122B]/90 backdrop-blur-md border-b border-slate-200/80 dark:border-white/10 shadow-sm py-3.5'
          : 'bg-transparent py-5'
      }`}
    >
      {/* responsive fix: Full-width header so logo starts from screen edge */}
      <div className="w-full px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand Logo */}
        <a href="#" className="flex items-center gap-3 group focus:outline-none focus:ring-2 focus:ring-brand-sky/50 rounded-lg p-1">
          {/* Logo Tile: White rounded square with blue "N" */}
          <div className="w-10 h-10 rounded-xl bg-white shadow-md border border-slate-200 flex items-center justify-center shrink-0 transition-transform group-hover:scale-105">
            <span className="font-black text-[#0284C7] text-xl leading-none font-sans">
              N
            </span>
          </div>

          <div className="flex flex-col leading-tight">
            <span className="text-xs font-extrabold tracking-widest text-[#38BDF8] uppercase">
              {BRAND_COMPANY}
            </span>
            <span
              className={`text-sm font-bold tracking-tight transition-colors ${
                scrolled
                  ? 'text-slate-900 dark:text-white'
                  : 'text-white'
              }`}
            >
              {BRAND_SUBTITLE}
            </span>
          </div>
        </a>

        {/* Desktop Navigation Links */}
        <div className="hidden lg:flex items-center gap-8">
          {NAVIGATION_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className={`text-sm font-medium transition-colors hover:text-[#38BDF8] ${
                scrolled
                  ? 'text-slate-600 dark:text-slate-300'
                  : 'text-slate-200 hover:text-white'
              }`}
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* CTA Buttons */}
        <div className="hidden sm:flex items-center gap-3">
          <Button
            asLink
            href={LOGIN_URL}
            variant="outline"
            size="sm"
            className={
              scrolled
                ? '!text-slate-700 dark:!text-white !border-slate-300 dark:!border-white/20 hover:!bg-slate-100 dark:hover:!bg-white/10'
                : '!text-white !border-white/30 hover:!bg-white/10'
            }
          >
            Log in
          </Button>
          <Button
            asLink
            href={DEMO_URL}
            variant="primary"
            size="sm"
            className="shadow-md shadow-sky-950/20"
          >
            Request a demo
          </Button>
        </div>

        {/* Mobile menu trigger */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className={`lg:hidden p-2.5 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg border ${
            scrolled
              ? 'border-slate-300 dark:border-white/20 text-slate-800 dark:text-white'
              : 'border-white/20 text-white'
          }`}
          aria-label="Toggle navigation menu"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-slate-900/95 backdrop-blur-xl border-b border-white/10 px-6 py-6 space-y-4">
          <div className="flex flex-col space-y-3">
            {NAVIGATION_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-base font-medium text-slate-200 hover:text-[#38BDF8] py-1"
              >
                {link.label}
              </a>
            ))}
          </div>
          <div className="pt-4 border-t border-white/10 flex flex-col gap-3">
            <Button
              asLink
              href={LOGIN_URL}
              variant="outline"
              size="md"
              className="w-full text-center"
            >
              Log in
            </Button>
            <Button
              asLink
              href={DEMO_URL}
              variant="primary"
              size="md"
              className="w-full text-center"
            >
              Request a demo
            </Button>
          </div>
        </div>
      )}
    </nav>
  );
};

