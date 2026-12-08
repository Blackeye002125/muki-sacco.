import { useState } from 'react';
import { Sparkles, PiggyBank, Palmtree, Baby, Flower2, ArrowUpRight } from 'lucide-react';
import { formatKsh } from '../../lib/format.js';
import { specializedAccounts } from '../../data/mock.js';

const ICONS = { Sparkles, PiggyBank, Palmtree, Baby, Flower2 };

/**
 * Tabs + quick-view cards for the specialised savings products.
 * On mobile the tab strip scrolls horizontally.
 */
export default function SpecializedAccounts({ onOpen }) {
  const [active, setActive] = useState(specializedAccounts[0].key);
  const current = specializedAccounts.find((a) => a.key === active);
  const Icon = ICONS[current.icon] || PiggyBank;

  return (
    <div className="m-card overflow-hidden">
      <div className="flex items-center justify-between px-4 pt-4">
        <h3 className="text-[13px] font-bold text-ink">Specialised Accounts</h3>
        <span className="text-[10.5px] font-semibold text-ink/40">{specializedAccounts.length} products</span>
      </div>

      <div className="mt-3 overflow-x-auto px-4 no-scrollbar">
        <div className="flex gap-1.5 pb-1">
          {specializedAccounts.map((a) => {
            const TabIcon = ICONS[a.icon] || PiggyBank;
            const isActive = a.key === active;
            return (
              <button
                key={a.key}
                onClick={() => setActive(a.key)}
                className={`m-tab flex items-center gap-1.5 ${
                  isActive ? 'bg-navy text-white' : 'bg-ice text-ink/60 hover:bg-brand-50 hover:text-navy'
                }`}
              >
                <TabIcon className="h-3.5 w-3.5" /> {a.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="m-4 mt-3 rounded-xl bg-ice p-4">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-2.5">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-white text-brand shadow-sm ring-1 ring-navy-100">
              <Icon className="h-5 w-5" strokeWidth={2.2} />
            </span>
            <div>
              <p className="text-[13px] font-bold text-ink">{current.label}</p>
              <p className="text-[10.5px] text-ink/50">{current.note}</p>
            </div>
          </div>
          <span className="m-chip bg-success/10 text-success">{current.rate}</span>
        </div>

        <div className="mt-3 flex items-end justify-between">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-wide text-ink/40">Balance</p>
            <p className="text-xl font-extrabold tracking-tight text-ink">{formatKsh(current.balance)}</p>
          </div>
          <button
            onClick={() => onOpen?.(current)}
            className="flex items-center gap-1 rounded-lg bg-white px-2.5 py-1.5 text-[11px] font-bold text-navy ring-1 ring-navy-100 transition hover:border-brand hover:text-brand"
          >
            Manage <ArrowUpRight className="h-3 w-3" />
          </button>
        </div>
      </div>
    </div>
  );
}
