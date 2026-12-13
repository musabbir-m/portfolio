'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { navItems, site } from '@/data/site';
import { ThemeToggle } from '@/components/theme-toggle';
import { EASE } from '@/components/section';

// Sections tracked for the active-link highlight.
const SECTION_IDS = [...navItems.map((n) => n.id)];

export function Header({ onOpenPalette }: { onOpenPalette: () => void }) {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string>('');
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Highlight the section currently in view.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: '-40% 0px -55% 0px' }
    );
    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  // Lock scroll while the mobile overlay is open.
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
          scrolled ? 'bg-background/80 backdrop-blur-md border-b border-line' : 'bg-transparent'
        }`}
      >
        <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between px-5 md:px-8">
          <a href="#top" className="text-lg font-extrabold tracking-tight">
            {site.name}
            <span className="text-cobalt">.</span>
          </a>

          <nav className="hidden items-center gap-8 md:flex" aria-label="Primary">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={active === item.id ? 'true' : undefined}
                className={`group relative py-2 text-sm transition-colors duration-200 ${
                  active === item.id ? 'text-ink' : 'text-muted hover:text-ink'
                }`}
              >
                {item.label}
                <span
                  className={`absolute inset-x-0 bottom-0 h-px origin-left bg-ink transition-transform duration-300 ease-out-expo ${
                    active === item.id ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                  }`}
                />
              </a>
            ))}
            <button
              type="button"
              onClick={onOpenPalette}
              aria-label="Open command palette"
              className="flex h-11 items-center gap-2 rounded-md border border-line px-3 font-mono-label text-muted transition-colors duration-200 hover:border-ink hover:text-ink"
            >
              <kbd>⌘K</kbd>
            </button>
            <ThemeToggle />
          </nav>

          <div className="flex items-center gap-3 md:hidden">
            <button
              type="button"
              onClick={onOpenPalette}
              aria-label="Open command palette"
              className="flex h-11 items-center rounded-md border border-line px-3 font-mono-label text-muted"
            >
              <kbd>⌘K</kbd>
            </button>
            <ThemeToggle />
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              className="flex h-11 w-11 items-center justify-center rounded-md border border-line"
            >
              <Menu size={18} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile full-screen overlay with staggered links */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: EASE }}
            className="fixed inset-0 z-[70] flex flex-col bg-background"
            role="dialog"
            aria-modal="true"
          >
            <div className="flex h-16 items-center justify-between px-5">
              <span className="text-lg font-extrabold tracking-tight">
                {site.name}
                <span className="text-cobalt">.</span>
              </span>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close menu"
                className="flex h-11 w-11 items-center justify-center rounded-md border border-line"
              >
                <X size={18} />
              </button>
            </div>
            <nav className="flex flex-1 flex-col justify-center gap-2 px-6" aria-label="Mobile">
              {navItems.map((item, i) => (
                <div key={item.id} className="reveal-mask">
                  <motion.a
                    href={`#${item.id}`}
                    onClick={() => setOpen(false)}
                    initial={{ y: '110%' }}
                    animate={{ y: 0 }}
                    exit={{ y: '110%' }}
                    transition={{ duration: 0.5, ease: EASE, delay: 0.06 * i }}
                    className="flex items-baseline gap-4 py-2 text-5xl font-extrabold tracking-tight"
                  >
                    <span className="font-mono-label text-cobalt">{item.number}</span>
                    {item.label}
                  </motion.a>
                </div>
              ))}
            </nav>
            <p className="px-6 pb-10 font-mono-label text-muted">{site.monoRow}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
