import { useState } from 'react';
import { Link, Outlet } from 'react-router-dom';
import Logo from '../components/ui/Logo';

export default function AdminLayout() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-cream text-ink lg:flex">
      <aside className="hidden w-64 shrink-0 flex-col bg-ink text-cream lg:flex">
        <div className="border-b border-cream/10 px-6 py-5">
          <Logo dark />
          <p className="mt-1 text-[10px] uppercase tracking-[0.25em] text-cream/30">Inventory</p>
        </div>
        {/* sidebar:nav */}
        {/* sidebar:footer */}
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

        {/* mobile:nav */}

        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
