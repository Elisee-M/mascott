import { Outlet } from 'react-router-dom';
import Footer from './Footer';
import Navbar from './Navbar';
import WhatsAppFloat from './WhatsAppFloat';

export default function PublicLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-cream text-ink">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-xs focus:text-cream"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main-content" className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
