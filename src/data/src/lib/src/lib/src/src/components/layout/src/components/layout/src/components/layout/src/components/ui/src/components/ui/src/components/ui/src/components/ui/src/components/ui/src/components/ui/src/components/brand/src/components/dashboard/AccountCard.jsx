import { ArrowUpRight, Eye, EyeOff } from 'lucide-react';
import { useState } from 'react';
import { formatKsh } from '../../lib/format.js';

/**
 * Balance card for FOSA / BOSA / Share Capital.
 * `variant="navy"` renders the dark hero card used for BOSA.
 */
export default function AccountCard({ account, variant = 'light', onOpen }) {
  const [hidden, setHidden] = useState(false);
  const dark = variant === 'navy';

  return (
    <div
      className={`relative overflow-hidden rounded-2xl p-4 shadow-card ring-1 transition hover:shadow-lift ${
        dark ? 'bg-navy text-white ring-navy-600' : 'bg-white ring-navy-100/70'
      }`}
    >
      <div
        className={`pointer-events-none absolute -right-8 -top-10 h-28 w-28 rounded-full blur-2xl ${
          dark ? 'bg-brand/40' : 'bg-brand/10'
        }`}
      />

      <div className="relative flex items-start justify-between">
        <div>
          <p className={`text-[11.5px] font-bold uppercase tracking-wider ${dark ? 'text-white/60' : 'text-ink/45'}`}>
            {account.label}
          </p>
          <p className={`mt-0.5 text-[10.5px] ${dark ? 'text-white/45' : 'text-ink/40'}`}>
            A/C {account.accountNo}
          </p>
        </div>
        <button
          onClick={() => setHidden((h) => !h)}
          className={`rounded-lg p-1.5 transition ${
            dark ? 'text-white/50 hover:bg-white/10' : 'text-ink/35 hover:bg-ink/5'
          }`}
          aria-label="Toggle balance visibility"
        >
          {hidden ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
        </button>
      </div>

      <p className={`relative mt-3 text-[26px] font-extrabold leading-none tracking-tight ${dark ? 'text-white' : 'text-ink'}`}>
        {hidden ? 'Ksh ••••••' : formatKsh(account.balance)}
      </p>

      <div className="relative mt-3 flex items-end justify-between gap-2">
        <p className={`text-[10.5px] leading-tight ${dark ? 'text-white/50' : 'text-ink/45'}`}>
          {account.note}
        </p>
        {onOpen && (
          <button
            onClick={onOpen}
            className={`flex shrink-0 items-center gap-1 rounded-lg px-2 py-1 text-[11px] font-bold transition ${
              dark ? 'bg-white/15 text-white hover:bg-white/25' : 'bg-brand-50 text-brand-700 hover:bg-brand-100'
            }`}
          >
            Details <ArrowUpRight className="h-3 w-3" />
          </button>
        )}
      </div>
    </div>
  );
}
