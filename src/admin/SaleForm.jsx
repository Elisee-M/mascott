import { useState } from 'react';

export default function SaleForm() {
  return (
    <form className="rounded-2xl border border-ink/10 bg-white/70 p-5 sm:p-6">
      <h2 className="font-display text-xl">New sale</h2>
      <p className="mt-1 text-xs text-ink/40">Stock is reduced automatically when you save.</p>
      <div className="mt-4 space-y-4">
        {/* sale:product */}
        {/* sale:variant */}
        {/* sale:qty */}
        {/* sale:customer */}
        {/* sale:total */}
        {/* sale:actions */}
      </div>
    </form>
  );
}
