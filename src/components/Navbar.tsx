import { useState } from 'react';

const NAV_LINKS = [
  { href: '#about', label: 'about' },
  { href: '#laptop', label: 'laptop' },
  { href: '#scrapbook', label: 'scrapbook' },
  { href: '#scribble', label: 'draw' },
  { href: '#adore', label: 'adore' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-40 bg-primary text-on-primary border-b-2 border-outline">
      <div className="max-w-6xl mx-auto px-6 md:px-8 py-3.5 flex items-center justify-between gap-4">
        <a
          href="#hero"
          className="font-headline text-headline-md text-on-primary tracking-tight hover:-rotate-2 transition-transform duration-150 whitespace-nowrap shrink-0"
        >
          tayyaba.
        </a>

        <nav className="hidden md:flex items-center gap-6" aria-label="Primary navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-headline text-title-md text-on-primary hover:-rotate-2 transition-transform duration-150 whitespace-nowrap shrink-0"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            className="cartoon-press px-4 py-1.5 rounded-full bg-tertiary text-on-tertiary border-2 border-outline font-label text-label-lg shadow-[2px_2px_0_#604734] hover:-translate-y-0.5 whitespace-nowrap shrink-0"
          >
            say hi
          </a>
        </nav>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          className="cartoon-press md:hidden w-10 h-10 rounded-full bg-surface-container-low text-on-surface border-2 border-outline flex items-center justify-center shadow-[2px_2px_0_#604734] cursor-pointer"
        >
          <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
            {mobileOpen ? 'close' : 'menu'}
          </span>
        </button>
      </div>

      {/* Mobile Nav Drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-primary border-t-2 border-outline px-6 py-4">
          <nav className="flex flex-col gap-3" aria-label="Mobile navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="font-headline text-title-md text-on-primary py-1"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="font-headline text-title-md text-on-primary py-1"
            >
              say hi
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
