import { useState } from 'react';
import {
  Wallet,
  Landmark,
  PiggyBank,
  Smartphone,
  ArrowLeftRight,
  ArrowDownToLine,
  Sparkles,
  Palmtree,
  Baby,
  Flower2,
  ArrowUpRight,
} from 'lucide-react';
import AccountCard from '../components/dashboard/AccountCard.jsx';
import ShareCapitalCard from '../components/dashboard/ShareCapitalCard.jsx';
import Badge from '../components/ui/Badge.jsx';
import Button from '../components/ui/Button.jsx';
import { formatKsh } from '../lib/format.js';
import { accounts, specializedAccounts } from '../data/mock.js';

const ICONS = { Sparkles, PiggyBank, Palmtree, Baby, Flower2 };

/** Full account overview: core accounts, share capital and specialised products. */
export default function Accounts({ onAction }) {
  const [tab, setTab] = useState('core');

  const TABS = [
    { key: 'core', label: 'Core accounts' },
    { key: 'special', label: 'Specialised' },
    { key: 'shares', label: 'Share capital' },
  ];

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-xl font-extrabold tracking-tight text-ink lg:text-2xl">My Accounts</h1>
        <p className="mt-0.5 text-[12px] text-ink/50">
          FOSA for everyday transactions, BOSA for growth, shares for ownership.
        </p>
      </div>

      <div className="flex gap-1.5 overflow-x-auto no-scrollbar">
        {TABS.map((t) => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            className={`m-tab ${tab === t.key ? 'bg-navy text-white' : 'bg-white text-ink/60 ring-1 ring-navy-100'}`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === 'core' && (
        <div className="animate-fade-up space-y-4">
          <div className="grid gap-3 sm:grid-cols-2">
            <AccountCard account={accounts.fosa} />
            <AccountCard account={accounts.bosa} variant="navy" />
          </div>

          <div className="m-card p-4">
            <h3 className="text-[13px] font-bold text-ink">Move money</h3>
            <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
              {[
                { label: 'Deposit', icon: Smartphone, key: 'deposit', primary: true },
                { label: 'Withdraw', icon: ArrowDownToLine, key: 'withdraw' },
                { label: 'Transfer', icon: ArrowLeftRight, key: 'transfer' },
                { label: 'Statement', icon: Wallet, key: 'statement' },
              ].map(({ label, icon: Icon, key, primary }) => (
                <button
                  key={key}
                  onClick={() => onAction(key)}
                  className={`flex flex-col items-center gap-1.5 rounded-xl border p-3 text-[11.5px] font-bold transition ${
                    primary
                      ? 'border-brand bg-brand text-white hover:bg-brand-600'
                      : 'border-navy-100 bg-white text-navy hover:border-brand/50'
                  }`}
                >
                  <Icon className="h-[18px] w-[18px]" strokeWidth={2.3} />
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div className="m-card p-4">
            <h3 className="text-[13px] font-bold text-ink">Account details</h3>
            <dl className="mt-3 divide-y divide-navy-50 text-[12.5px]">
              {[
                ['FOSA account number', accounts.fosa.accountNo],
                ['BOSA account number', accounts.bosa.accountNo],
                ['Available balance (FOSA)', formatKsh(accounts.fosa.available)],
                ['Loan multiplier', '3× BOSA (5× for Biashara)'],
                ['M-Pesa Paybill', '469988'],
              ].map(([k, v]) => (
                <div key={k} className="flex items-center justify-between gap-4 py-2.5">
                  <dt className="text-ink/50">{k}</dt>
                  <dd className="text-right font-bold text-ink">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      )}

      {tab === 'special' && (
        <div className="animate-fade-up grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {specializedAccounts.map((a) => {
            const Icon = ICONS[a.icon] || PiggyBank;
            return (
              <div key={a.key} className="m-card p-4 transition hover:shadow-lift">
                <div className="flex items-start justify-between">
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-50 text-brand">
                    <Icon className="h-5 w-5" strokeWidth={2.2} />
                  </span>
                  <Badge tone="success">{a.rate}</Badge>
                </div>
                <p className="mt-3 text-[13px] font-bold text-ink">{a.label}</p>
                <p className="text-[10.5px] leading-snug text-ink/45">{a.note}</p>
                <p className="mt-2.5 text-lg font-extrabold tracking-tight text-ink">{formatKsh(a.balance)}</p>
                <div className="mt-3 flex gap-2">
                  <Button size="sm" variant="outline" className="flex-1" onClick={() => onAction('deposit')}>
                    Deposit
                  </Button>
                  <Button size="sm" variant="ghost" icon={ArrowUpRight} onClick={() => onAction('transfer')}>
                    Move
                  </Button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {tab === 'shares' && (
        <div className="animate-fade-up space-y-4">
          <ShareCapitalCard onTopUp={() => onAction('shares')} />
          <div className="m-card p-4">
            <h3 className="text-[13px] font-bold text-ink">Why share capital matters</h3>
            <ul className="mt-3 space-y-2.5 text-[12px] leading-relaxed text-ink/60">
              {[
                'Full membership and voting rights at the AGM.',
                'Annual dividend paid on your share balance (12% for FY2025).',
                'Guarantees your access to BOSA-backed loans.',
                'Refundable on exit after 60 days’ notice.',
              ].map((t) => (
                <li key={t} className="flex gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
                  {t}
                </li>
              ))}
            </ul>
            <Button full className="mt-4" icon={PiggyBank} onClick={() => onAction('shares')}>
              Buy more shares
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
