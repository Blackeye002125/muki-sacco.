import { Smartphone, Landmark, ArrowDownToLine, ArrowLeftRight, FileText } from 'lucide-react';

const ACTIONS = [
  { key: 'deposit', label: 'Deposit', sub: 'via M-Pesa', icon: Smartphone, primary: true },
  { key: 'loan', label: 'Apply for Loan', sub: 'up to 5× BOSA', icon: Landmark },
  { key: 'withdraw', label: 'Withdraw', sub: 'to M-Pesa', icon: ArrowDownToLine },
  { key: 'transfer', label: 'Transfer', sub: 'internal', icon: ArrowLeftRight },
  { key: 'statement', label: 'Mini-Statement', sub: 'PDF export', icon: FileText },
];

/** Horizontal quick-action strip — scrolls on mobile, grid on desktop. */
export default function QuickActions({ onAction }) {
  return (
    <div className="-mx-4 overflow-x-auto px-4 no-scrollbar lg:mx-0 lg:overflow-visible lg:px-0">
      <div className="flex gap-2.5 lg:grid lg:grid-cols-5">
        {ACTIONS.map(({ key, label, sub, icon: Icon, primary }) => (
          <button
            key={key}
            onClick={() => onAction(key)}
            className={`group flex min-w-[104px] flex-col items-start gap-2 rounded-2xl border p-3 text-left transition active:scale-[.98] lg:min-w-0 ${
              primary
                ? 'border-brand bg-brand text-white shadow-sm shadow-brand/25 hover:bg-brand-600'
                : 'border-navy-100 bg-white hover:border-brand/50 hover:shadow-card'
            }`}
          >
            <span
              className={`grid h-9 w-9 place-items-center rounded-xl ${
                primary ? 'bg-white/20' : 'bg-ice text-brand group-hover:bg-brand-50'
              }`}
            >
              <Icon className="h-[18px] w-[18px]" strokeWidth={2.3} />
            </span>
            <span>
              <span className={`block text-[12px] font-bold leading-tight ${primary ? 'text-white' : 'text-ink'}`}>
                {label}
              </span>
              <span className={`block text-[10px] leading-tight ${primary ? 'text-white/70' : 'text-ink/45'}`}>
                {sub}
              </span>
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
