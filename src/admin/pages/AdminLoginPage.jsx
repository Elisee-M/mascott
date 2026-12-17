import { useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import Logo from '../../components/ui/Logo';
import { isAdminAuthed, signInAdmin } from '../../lib/db';

export default function AdminLoginPage() {
  const navigate = useNavigate();
  const [pin, setPin] = useState('');
  const [error, setError] = useState('');

  if (isAdminAuthed()) return <Navigate to="/admin" replace />;

  function handleSubmit(event) {
    event.preventDefault();
    try {
      signInAdmin(pin);
      navigate('/admin', { replace: true });
    } catch {
      setError('That PIN is not right. Try 1234 for the demo.');
      setPin('');
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-ink px-4 text-cream">
      <div className="w-full max-w-sm">
        <div className="text-center">
          <Logo dark />
        </div>
        <form
          onSubmit={handleSubmit}
          className="mt-8 rounded-3xl border border-cream/10 bg-cream/5 p-6 backdrop-blur sm:p-8"
        >
          <h1 className="font-display text-3xl">Staff access</h1>
          <p className="mt-2 text-sm text-cream/50">
            Enter your PIN to manage products, stock and sales.
          </p>
          <label htmlFor="pin" className="mt-6 block text-[10px] font-semibold uppercase tracking-[0.25em] text-gold">
            Inventory PIN
          </label>
          <input
            id="pin"
            inputMode="numeric"
            pattern="[0-9]*"
            maxLength={4}
            autoFocus
            value={pin}
            onChange={(event) => {
              setPin(event.target.value.replace(/\D/g, ''));
              setError('');
            }}
            placeholder="••••"
            className="mt-2 w-full rounded-xl border border-cream/15 bg-ink px-4 py-3 text-center text-2xl tracking-[0.6em] text-cream outline-none transition focus:border-gold"
          />
          {error && <p className="mt-2 text-xs text-red-400">{error}</p>}
          <button
            type="submit"
            disabled={pin.length < 4}
            className="mt-4 w-full rounded-full bg-gold px-5 py-3 text-sm font-semibold text-ink transition hover:bg-cream disabled:cursor-not-allowed disabled:opacity-40"
          >
            Enter inventory
          </button>
          <p className="mt-4 text-center text-[11px] text-cream/40">Demo PIN: 1234</p>
        </form>
      </div>
    </div>
  );
}
