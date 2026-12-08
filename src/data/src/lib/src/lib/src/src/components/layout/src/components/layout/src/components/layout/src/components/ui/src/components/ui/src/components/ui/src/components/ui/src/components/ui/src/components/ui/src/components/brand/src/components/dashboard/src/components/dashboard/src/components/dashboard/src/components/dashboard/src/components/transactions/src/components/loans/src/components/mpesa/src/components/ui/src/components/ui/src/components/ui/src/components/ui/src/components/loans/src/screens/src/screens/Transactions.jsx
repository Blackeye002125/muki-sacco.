import { useMemo, useState } from 'react';
import { Search, Download, SlidersHorizontal } from 'lucide-react';
import TransactionList from '../components/transactions/TransactionList.jsx';
import Button from '../components/ui/Button.jsx';
import { formatKsh } from '../lib/format.js';
import { transactions } from '../data/mock.js';

const FILTERS = ['All', 'M-Pesa', 'Loan', 'Milk', 'Transfer', 'Shares'];

/** Full statement with search, channel filters and PDF export. */
export default function Transactions({ onExport }) {
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState('All');

  const filtered = useMemo(
    () =>
      transactions.filter((t) => {
        const matchesFilter = filter === 'All' || t.channel === filter;
        const q = query.toLowerCase();
        const matchesQuery =
          !q || t.description.toLowerCase().includes(q) || t.id.toLowerCase().includes(q);
        return matchesFilter && matchesQuery;
      }),
    [query, filter]
  );

  const moneyIn = filtered.filter((t) => t.direction === 'in').reduce((s, t) => s + t.amount, 0);
  const moneyOut = filtered.filter((t) => t.direction === 'out').reduce((s, t) => s + t.amount, 0);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-xl font-extrabold tracking-tight text-ink lg:text-2xl">Transactions</h1>
          <p className="mt-0.5 text-[12px] text-ink/50">Every deposit, payout and repayment in one place.</p>
        </div>
        <Button variant="outline" icon={Download} onClick={onExport}>
          Export mini-statement (PDF)
        </Button>
      </div>

      <div className="grid gap-3 sm:grid-cols-3">
        {[
          { label: 'Money in', value: moneyIn, tone: 'text-success' },
          { label: 'Money out', value: moneyOut, tone: 'text-ink' },
          { label: 'Net movement', value: moneyIn - moneyOut, tone: 'text-brand' },
        ].map((s) => (
          <div key={s.label} className="m-card p-4">
            <p className="text-[10.5px] font-semibold uppercase tracking-wide text-ink/40">{s.label}</p>
            <p className={`mt-1 text-lg font-extrabold tracking-tight ${s.tone}`}>
              {formatKsh(s.value, { decimals: 0 })}
            </p>
          </div>
        ))}
      </div>

      <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
        <div className="flex flex-1 items-center gap-2 rounded-xl border border-navy-100 bg-white px-3 py-2.5">
          <Search className="h-4 w-4 text-ink/40" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search description or reference…"
            className="w-full bg-transparent text-[13px] outline-none placeholder:text-ink/40"
          />
        </div>
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
          <SlidersHorizontal className="h-4 w-4 shrink-0 text-ink/30" />
          {FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`m-tab ${filter === f ? 'bg-navy text-white' : 'bg-white text-ink/60 ring-1 ring-navy-100'}`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className="lg:hidden">
        <TransactionList items={filtered} layout="feed" />
      </div>
      <div className="hidden lg:block">
        <TransactionList items={filtered} layout="table" title="Statement" />
      </div>
    </div>
  );
}
