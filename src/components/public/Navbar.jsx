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
        {/* nav:cta */}
        {/* nav:toggle */}
      </div>
      {/* nav:mobile */}
    </header>
  );
}
