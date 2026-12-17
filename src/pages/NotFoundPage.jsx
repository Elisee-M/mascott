import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center px-4 text-center">
      <p className="font-display text-7xl text-gold">404</p>
      <h1 className="mt-3 font-display text-3xl">This rack is empty.</h1>
      <p className="mt-2 max-w-sm text-sm text-ink/55">
        The page you are looking for does not exist - but the shop is still open.
      </p>
      <Link
        to="/"
        className="mt-6 rounded-full bg-ink px-6 py-3 text-xs font-medium uppercase tracking-wider text-cream transition hover:bg-gold hover:text-ink"
      >
        Back home
      </Link>
    </div>
  );
}
