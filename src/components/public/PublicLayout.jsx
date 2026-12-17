import { Outlet } from 'react-router-dom';
import Footer from './Footer';
import Navbar from './Navbar';
import WhatsAppFloat from './WhatsAppFloat';

export default function PublicLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-cream text-ink">
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
