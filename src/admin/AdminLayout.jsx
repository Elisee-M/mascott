import { useState } from 'react';
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import { signOutAdmin } from '../lib/db';
import Logo from '../components/ui/Logo';
import { cx } from '../lib/utils';

const navItems = [
  { to: '/admin', label: 'Dashboard', icon: '◈', end: true },
  { to: '/admin/products', label: 'Products', icon: '▤' },
  { to: '/admin/orders', label: 'Orders', icon: '✦' },
  { to: '/admin/sales', label: 'Record sale', icon: '₣' },
  { to: '/admin/restock', label: 'Restock', icon: '+' },
  { to: '/admin/history', label: 'History', icon: '◷' },
  { to: '/admin/reports', label: 'Reports', icon: '◔' },
];

export default function AdminLayout() {
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  function handleSignOut() {
    signOutAdmin();
    navigate('/admin/login', { replace: true });
  }

  return (
    <div className="min-h-screen bg-cream text-ink lg:flex">
      <aside className="hidden w-64 shrink-0 flex-col bg-ink text-cream lg:flex">
        <div className="border-b border-cream/10 px-6 py-5">
          <Logo dark />
          <p className="mt-1 text-[10px] uppercase tracking-[0.25em] text-cream/30">Inventory</p>
        </div>
        <nav className="flex-1 space-y-1 p-4">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                cx(
                  'flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition',
                  isActive
                    ? 'bg-gold text-ink'
                    : 'text-cream/60 hover:bg-cream/5 hover:text-cream',
                )
              }
            >
              <span className="w-4 text-center text-xs">{item.icon}</span>
              {item.label}
            </NavLink>
          ))}
        </nav>
        <div className="border-t border-cream/10 p-4">
          <Link
            to="/"
            className="block rounded-full border border-cream/15 px-4 py-2 text-center text-xs text-cream/60 transition hover:border-gold hover:text-gold"
          >
            View store
          </Link>
          <button
            type="button"
            onClick={handleSignOut}
            className="mt-2 w-full rounded-full px-4 py-2 text-xs text-cream/40 transition hover:text-gold"
          >
            Sign out
          </button>
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex items-center justify-between border-b border-ink/10 bg-cream px-4 py-3 lg:hidden">
          <Logo compact />
          <div className="flex items-center gap-2">
            <Link to="/" className="rounded-full border border-ink/15 px-3 py-1.5 text-[10px] uppercase tracking-wider">
              Store
            </Link>
            <button
              type="button"
              onClick={() => setMenuOpen((value) => !value)}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-ink/10"
              aria-label="Toggle admin menu"
              aria-expanded={menuOpen}
            >
              {menuOpen ? '×' : '☰'}
            </button>
          </div>
        </header>

        {menuOpen && (
          <nav className="border-b border-ink/10 bg-ink px-4 py-3 text-cream lg:hidden">
            <div className="grid grid-cols-2 gap-1">
              {navItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  onClick={() => setMenuOpen(false)}
                  className={({ isActive }) =>
                    cx(
                      'rounded-lg px-3 py-2 text-sm',
                      isActive ? 'bg-gold text-ink' : 'text-cream/60',
                    )
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </div>
            <button
              type="button"
              onClick={handleSignOut}
              className="mt-2 w-full rounded-lg border border-cream/15 px-3 py-2 text-xs text-cream/50"
            >
              Sign out
            </button>
          </nav>
        )}

        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
