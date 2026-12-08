import { Smartphone, TrendingUp, Landmark, AlertTriangle, ArrowRight } from 'lucide-react';
import AccountCard from '../components/dashboard/AccountCard.jsx';
import QuickActions from '../components/dashboard/QuickActions.jsx';
import ShareCapitalCard from '../components/dashboard/ShareCapitalCard.jsx';
import SpecializedAccounts from '../components/dashboard/SpecializedAccounts.jsx';
import TransactionList from '../components/transactions/TransactionList.jsx';
import Badge from '../components/ui/Badge.jsx';
import Button from '../components/ui/Button.jsx';
import Progress from '../components/ui/Progress.jsx';
import { formatKsh, formatDate } from '../lib/format.js';
import { member, accounts, transactions, activeLoans } from '../data/mock.js';

/** Main member dashboard — web (2-col) and mobile (stacked) layouts. */
export default function Dashboard({ onAction, onNavigate }) {
  const overdue = activeLoans.find((l) => l.status === 'overdue');
  const totalDeposits = accounts.fosa.balance + accounts.bosa.balance + accounts.shares.balance;
  const borrowingPower = accounts.bosa.balance * 3;

  return (
    <div className="space-y-4 lg:space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-[12px] font-semibold text-ink/45">
            {new Date().toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' })}
          </p>
          <h1 className="mt-0.5 text-xl font-extrabold tracking-tight text-ink lg:text-2xl">
            Habari, {member.firstName} 👋
          </h1>
          <p className="mt-0.5 text-[12px] text-ink/50">
            {member.memberNo} · {member.branch} Branch · {member.occupation}
          </p>
        </div>
        <div className="hidden items-center gap-2 rounded-xl bg-white px-3.5 py-2 shadow-card ring-1 ring-navy-100/70 sm:flex">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-success/10 text-success">
            <TrendingUp className="h-4 w-4" />
          </span>
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-wide text-ink/40">Total deposits</p>
            <p className="text-[13px] font-extrabold text-ink">{formatKsh(totalDeposits, { decimals: 0 })}</p>
          </div>
        </div>
      </div>

      {overdue && (
        <div className="flex items-start gap-3 rounded-2xl border border-danger/20 bg-danger/5 p-3.5">
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-danger/10 text-danger">
            <AlertTriangle className="h-[18px] w-[18px]" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-[12.5px] font-bold text-ink">
              Overdue instalment — {overdue.product} #{overdue.id}
            </p>
            <p className="mt-0.5 text-[11.5px] text-ink/55">
              {formatKsh(overdue.monthly, { decimals: 0 })} was due on {formatDate(overdue.nextDue)}. Late
              payment attracts a 2% penalty.
            </p>
          </div>
          <Button size="sm" variant="danger" onClick={() => onAction('loan')}>
            Pay now
          </Button>
        </div>
      )}

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        <AccountCard account={accounts.fosa} onOpen={() => onNavigate('accounts')} />
        <AccountCard account={accounts.bosa} variant="navy" onOpen={() => onNavigate('accounts')} />
        <div className="sm:col-span-2 xl:col-span-1">
          <ShareCapitalCard onTopUp={() => onAction('shares')} />
        </div>
      </div>

      <div>
        <h2 className="mb-2.5 text-[13px] font-bold text-ink">Quick actions</h2>
        <QuickActions onAction={onAction} />
      </div>

      <div className="grid gap-4 xl:grid-cols-3">
        <div className="space-y-4 xl:col-span-2">
          <TransactionList
            items={transactions}
            layout="feed"
            limit={5}
            onExport={() => onAction('statement')}
            title="Recent Transactions"
          />
          <div className="hidden xl:block">
            <TransactionList items={transactions} layout="table" limit={6} title="Statement view" />
          </div>
        </div>

        <div className="space-y-4">
          <div className="m-card p-4">
            <div className="flex items-center justify-between">
              <h3 className="text-[13px] font-bold text-ink">Your borrowing power</h3>
              <Badge tone="brand">3× BOSA</Badge>
            </div>
            <p className="mt-2 text-2xl font-extrabold tracking-tight text-ink">
              {formatKsh(borrowingPower, { decimals: 0 })}
            </p>
            <p className="mt-0.5 text-[11px] text-ink/45">
              Based on {formatKsh(accounts.bosa.balance, { decimals: 0 })} BOSA deposits. Biashara loans go
              up to 5×.
            </p>
            <div className="mt-3 grid grid-cols-2 gap-2">
              <Button size="sm" variant="outline" icon={Landmark} onClick={() => onNavigate('loans')}>
                Loans
              </Button>
              <Button size="sm" icon={Smartphone} onClick={() => onAction('deposit')}>
                Add BOSA
              </Button>
            </div>
          </div>

          <div className="m-card p-4">
            <div className="flex items-center justify-between">
              <h3 className="text-[13px] font-bold text-ink">Active loans</h3>
              <button
                onClick={() => onNavigate('loans')}
                className="flex items-center gap-1 text-[11px] font-bold text-brand"
              >
                View all <ArrowRight className="h-3 w-3" />
              </button>
            </div>
            <div className="mt-3 space-y-3">
              {activeLoans.map((l) => (
                <div key={l.id} className="rounded-xl bg-ice p-3">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-[12px] font-bold text-ink">{l.product}</p>
                      <p className="text-[10px] font-mono text-ink/40">#{l.id}</p>
                    </div>
                    <Badge tone={l.status === 'overdue' ? 'danger' : 'brand'} className="capitalize">
                      {l.status}
                    </Badge>
                  </div>
                  <div className="mt-2 flex items-baseline justify-between">
                    <span className="text-[10.5px] text-ink/45">Balance</span>
                    <span className="text-[12.5px] font-extrabold text-ink">
                      {formatKsh(l.balance, { decimals: 0 })}
                    </span>
                  </div>
                  <div className="mt-1.5">
                    <Progress value={l.progress} tone={l.status === 'overdue' ? 'danger' : 'success'} height="h-1.5" />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <SpecializedAccounts onOpen={() => onNavigate('accounts')} />
        </div>
      </div>
    </div>
  );
}
