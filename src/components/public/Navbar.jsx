import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { cx } from '../../lib/utils';
import Logo from '../ui/Logo';

const links = [
  { to: '/', label: 'Home' },
  { to: '/shop', label: 'Shop' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-ink/10 bg-cream/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Logo />
        <nav className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                cx(
                  'text-xs font-medium uppercase tracking-[0.2em] transition hover:text-gold',
                  isActive ? 'text-ink' : 'text-ink/50',
                )
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>
        <div className="hidden md:block">
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-xs font-medium uppercase tracking-[0.15em] text-cream transition hover:bg-gold hover:text-ink"
          >
            Shop Now
          </Link>
        </div>
        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-ink/10 md:hidden"
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          <span className="text-lg leading-none">{open ? '×' : '☰'}</span>
        </button>
      </div>
      {open && (
        <div className="border-t border-ink/10 bg-cream px-4 py-4 md:hidden">
          <nav className="flex flex-col gap-1">
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  cx(
                    'rounded-xl px-3 py-2.5 text-sm transition',
                    isActive ? 'bg-ink text-cream' : 'text-ink/70 hover:bg-sand',
                  )
                }
              >
                {link.label}
              </NavLink>
            ))}
            <Link
              to="/shop"
              onClick={() => setOpen(false)}
              className="mt-2 rounded-xl bg-gold px-3 py-2.5 text-center text-sm font-medium text-ink"
            >
              Shop the collection
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
