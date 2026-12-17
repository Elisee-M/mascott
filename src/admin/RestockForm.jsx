import { useState } from 'react';

export default function RestockForm() {
  return (
    <form className="rounded-2xl border border-ink/10 bg-white/70 p-5 sm:p-6">
      <h2 className="font-display text-xl">Add stock</h2>
      <p className="mt-1 text-xs text-ink/40">Restock a size and color when new pieces arrive.</p>
      <div className="mt-4 space-y-4">
        {/* restock:product */}
        {/* restock:variant */}
        {/* restock:qty */}
        {/* restock:note */}
        {/* restock:actions */}
      </div>
    </form>
  );
}
