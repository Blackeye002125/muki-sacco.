import { useState } from 'react';
import { Target, Plus, Gift, TrendingUp, CalendarDays, ArrowDownToLine, CheckCircle2, Sparkles } from 'lucide-react';
import Badge from '../components/ui/Badge.jsx';
import Button from '../components/ui/Button.jsx';
import Progress from '../components/ui/Progress.jsx';
import Modal from '../components/ui/Modal.jsx';
import { Input, Select } from '../components/ui/Field.jsx';
import { formatKsh, formatDate } from '../lib/format.js';
import { savingsGoals, dividends, accounts } from '../data/mock.js';

/** Savings goals + dividend history. */
export default function Savings({ onAction, notify }) {
  const [goals, setGoals] = useState(savingsGoals);
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState({ name: '', target: '', monthly: '', account: 'Super Savers' });

  const totalSaved = goals.reduce((s, g) => s + g.saved, 0);
  const totalTarget = goals.reduce((s, g) => s + g.target, 0);

  const createGoal = () => {
    if (!draft.name || !draft.target) return;
    setGoals([
      ...goals,
      {
        id: 'g' + (goals.length + 1),
        name: draft.name,
        target: Number(draft.target),
        saved: 0,
        monthly: Number(draft.monthly || 0),
        account: draft.account,
        deadline: '2027-12-31',
        icon: 'Target',
      },
    ]);
    setOpen(false);
    setDraft({ name: '', target: '', monthly: '', account: 'Super Savers' });
    notify?.({ tone: 'success', title: 'Goal created', body: 'Start saving with M-Pesa any time.' });
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-xl font-extrabold tracking-tight text-ink lg:text-2xl">Savings &amp; Dividends</h1>
          <p className="mt-0.5 text-[12px] text-ink/50">
            Set goals, automate deposits, and track what your shares have earned.
          </p>
        </div>
        <Button icon={Plus} onClick={() => setOpen(true)}>
          New savings goal
        </Button>
      </div>

      <div className="grid gap-3 sm:grid-cols-3">
        <div className="m-card p-4">
          <p className="text-[10.5px] font-semibold uppercase tracking-wide text-ink/40">Saved toward goals</p>
          <p className="mt-1 text-lg font-extrabold tracking-tight text-ink">{formatKsh(totalSaved, { decimals: 0 })}</p>
          <div className="mt-2">
            <Progress value={(totalSaved / Math.max(totalTarget, 1)) * 100} height="h-1.5" />
          </div>
        </div>
        <div className="m-card p-4">
          <p className="text-[10.5px] font-semibold uppercase tracking-wide text-ink/40">Dividends earned (FY25)</p>
          <p className="mt-1 text-lg font-extrabold tracking-tight text-success">
            {formatKsh(dividends[0].amount, { decimals: 0 })}
          </p>
          <p className="mt-1 text-[10.5px] text-ink/45">{dividends[0].rate}% on share capital</p>
        </div>
        <div className="m-card p-4">
          <p className="text-[10.5px] font-semibold uppercase tracking-wide text-ink/40">Interest earned</p>
          <p className="mt-1 text-lg font-extrabold tracking-tight text-brand">{formatKsh(18_640, { decimals: 0 })}</p>
          <p className="mt-1 text-[10.5px] text-ink/45">Across BOSA + specialised accounts</p>
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {goals.map((g) => {
          const pct = (g.saved / g.target) * 100;
          const done = pct >= 100;
          return (
            <div key={g.id} className="m-card p-4">
              <div className="flex items-start justify-between">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-50 text-brand">
                  <Target className="h-5 w-5" strokeWidth={2.2} />
                </span>
                <Badge tone={done ? 'success' : 'brand'}>{done ? 'Achieved' : `${pct.toFixed(0)}%`}</Badge>
              </div>
              <p className="mt-3 text-[13px] font-bold text-ink">{g.name}</p>
              <p className="text-[10.5px] text-ink/45">
                {g.account} · by {formatDate(g.deadline)}
              </p>
              <div className="mt-2.5 flex items-baseline justify-between">
                <span className="text-[15px] font-extrabold text-ink">{formatKsh(g.saved, { decimals: 0 })}</span>
                <span className="text-[10.5px] font-semibold text-ink/40">of {formatKsh(g.target, { decimals: 0 })}</span>
              </div>
              <div className="mt-1.5">
                <Progress value={pct} tone={done ? 'success' : 'brand'} height="h-1.5" />
              </div>
              <div className="mt-3 flex items-center justify-between">
                <p className="text-[10.5px] text-ink/45">
                  {g.monthly ? `${formatKsh(g.monthly, { decimals: 0 })}/month` : 'No auto-debit'}
                </p>
                <Button size="sm" variant="soft" onClick={() => onAction('deposit')}>
                  Add funds
                </Button>
              </div>
            </div>
          );
        })}
      </div>

      <div className="m-card overflow-hidden">
        <div className="flex items-center justify-between border-b border-navy-50 px-4 py-3.5">
          <h3 className="flex items-center gap-1.5 text-[13px] font-bold text-ink">
            <Gift className="h-4 w-4 text-brand" /> Dividend history
          </h3>
          <Badge tone="success">
            <TrendingUp className="h-3 w-3" /> 12% FY2025
          </Badge>
        </div>

        <ul className="divide-y divide-navy-50">
          {dividends.map((d) => (
            <li key={d.year} className="flex items-center gap-3 px-4 py-3">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-success/10 text-success">
                <CheckCircle2 className="h-4 w-4" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-[12.5px] font-bold text-ink">FY{d.year} dividend · {d.rate}%</p>
                <p className="text-[10.5px] text-ink/45">
                  Paid {formatDate(d.paidOn)} · to FOSA {accounts.fosa.accountNo}
                </p>
              </div>
              <p className="text-[12.5px] font-extrabold text-success">+ {formatKsh(d.amount, { decimals: 0 })}</p>
            </li>
          ))}
        </ul>

        <div className="flex flex-wrap items-center justify-between gap-2 bg-ice px-4 py-3">
          <p className="flex items-center gap-1.5 text-[11px] text-ink/55">
            <CalendarDays className="h-3.5 w-3.5 text-navy" /> Next AGM: March 2027 · Nairobi
          </p>
          <Button size="sm" variant="outline" icon={ArrowDownToLine} onClick={() => onAction('statement')}>
            Dividend statement
          </Button>
        </div>
      </div>

      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title="New savings goal"
        subtitle="We’ll remind you each month and auto-debit from FOSA."
        footer={
          <Button full size="lg" icon={Sparkles} onClick={createGoal}>
            Create goal
          </Button>
        }
      >
        <div className="space-y-3.5">
          <Input
            label="Goal name"
            placeholder="e.g. Dairy shed expansion"
            value={draft.name}
            onChange={(e) => setDraft({ ...draft, name: e.target.value })}
          />
          <Input
            label="Target amount (Ksh)"
            type="number"
            placeholder="120000"
            value={draft.target}
            onChange={(e) => setDraft({ ...draft, target: e.target.value })}
          />
          <Input
            label="Monthly contribution (Ksh)"
            type="number"
            placeholder="5000"
            value={draft.monthly}
            onChange={(e) => setDraft({ ...draft, monthly: e.target.value })}
            hint="Optional — you can also save ad-hoc via M-Pesa."
          />
          <Select
            label="Save into"
            options={['Super Savers', 'Golden Account', 'Holiday Account', 'Inua Dada', 'BOSA Deposits']}
            value={draft.account}
            onChange={(e) => setDraft({ ...draft, account: e.target.value })}
          />
        </div>
      </Modal>
    </div>
  );
}
