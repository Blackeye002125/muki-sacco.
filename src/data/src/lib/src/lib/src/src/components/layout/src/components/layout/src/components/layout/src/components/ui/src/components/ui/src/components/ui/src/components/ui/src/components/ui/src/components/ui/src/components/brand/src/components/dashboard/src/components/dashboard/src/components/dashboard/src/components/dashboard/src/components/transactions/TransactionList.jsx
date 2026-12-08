import {
  Milk,
  Smartphone,
  Landmark,
  ArrowLeftRight,
  PiggyBank,
  ArrowDownLeft,
  ArrowUpRight,
  Download,
} from 'lucide-react';
import Badge, { statusTone } from '../ui/Badge.jsx';
import { formatKsh, formatDate } from '../../lib/format.js';

const CHANNEL_ICON = {
  Milk: Milk,
  'M-Pesa': Smartphone,
  Loan: Landmark,
  Transfer: ArrowLeftRight,
  Shares: PiggyBank,
};

/**
 * Recent transactions.
 * `layout="table"` for desktop, `layout="feed"` for mobile cards.
 */
export default function TransactionList({ items, layout = 'feed', limit, onExport, title = 'Recent Transactions' }) {
  const rows = limit ? items.slice(0, limit) : items;

  return (
    <div className="m-card overflow-hidden">
      <div className="flex items-center justify-between border-b border-navy-50 px-4 py-3.5">
        <h3 className="text-[13px] font-bold text-ink">{title}</h3>
        {onExport && (
          <button
            onClick={onExport}
            className="flex items-center gap-1.5 rounded-lg bg-ice px-2.5 py-1.5 text-[11px] font-bold text-navy transition hover:bg-brand-50"
          >
            <Download className="h-3.5 w-3.5" /> PDF
          </button>
        )}
      </div>

      {layout === 'table' ? (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] text-left">
            <thead>
              <tr className="bg-ice/60 text-[10.5px] uppercase tracking-wider text-ink/45">
                <th className="px-4 py-2.5 font-bold">Date</th>
                <th className="px-4 py-2.5 font-bold">Reference</th>
                <th className="px-4 py-2.5 font-bold">Description</th>
                <th className="px-4 py-2.5 text-right font-bold">Amount</th>
                <th className="px-4 py-2.5 text-right font-bold">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-navy-50">
              {rows.map((t) => (
                <tr key={t.id} className="text-[12.5px] transition hover:bg-ice/50">
                  <td className="whitespace-nowrap px-4 py-3 text-ink/55">{formatDate(t.date)}</td>
                  <td className="whitespace-nowrap px-4 py-3 font-mono text-[11px] font-semibold text-navy">{t.id}</td>
                  <td className="px-4 py-3 font-semibold text-ink">{t.description}</td>
                  <td
                    className={`whitespace-nowrap px-4 py-3 text-right font-extrabold ${
                      t.direction === 'in' ? 'text-success' : 'text-ink'
                    }`}
                  >
                    {t.direction === 'in' ? '+' : '−'} {formatKsh(t.amount)}
                  </td>
                  <td className="px-4 py-3 text-right">
                    <Badge tone={statusTone(t.status)} className="capitalize">
                      {t.status}
                    </Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <ul className="divide-y divide-navy-50">
          {rows.map((t) => {
            const Icon = CHANNEL_ICON[t.channel] || ArrowLeftRight;
            const isIn = t.direction === 'in';
            return (
              <li key={t.id} className="flex items-center gap-3 px-4 py-3 transition hover:bg-ice/50">
                <span
                  className={`grid h-9 w-9 shrink-0 place-items-center rounded-xl ${
                    isIn ? 'bg-success/10 text-success' : 'bg-navy-50 text-navy'
                  }`}
                >
                  <Icon className="h-4 w-4" strokeWidth={2.3} />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[12.5px] font-bold text-ink">{t.description}</p>
                  <p className="mt-0.5 flex items-center gap-1.5 text-[10.5px] text-ink/45">
                    {formatDate(t.date)} · <span className="font-mono">{t.id}</span>
                  </p>
                </div>
                <div className="shrink-0 text-right">
                  <p className={`text-[12.5px] font-extrabold ${isIn ? 'text-success' : 'text-ink'}`}>
                    {isIn ? '+' : '−'} {formatKsh(t.amount, { decimals: 0 })}
                  </p>
                  <div className="mt-1 flex justify-end">
                    <Badge tone={statusTone(t.status)} className="capitalize">
                      {t.status}
                    </Badge>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      )}

      {rows.length === 0 && (
        <p className="px-4 py-10 text-center text-[12.5px] text-ink/40">No transactions yet.</p>
      )}
    </div>
  );
}

export { ArrowDownLeft, ArrowUpRight };
