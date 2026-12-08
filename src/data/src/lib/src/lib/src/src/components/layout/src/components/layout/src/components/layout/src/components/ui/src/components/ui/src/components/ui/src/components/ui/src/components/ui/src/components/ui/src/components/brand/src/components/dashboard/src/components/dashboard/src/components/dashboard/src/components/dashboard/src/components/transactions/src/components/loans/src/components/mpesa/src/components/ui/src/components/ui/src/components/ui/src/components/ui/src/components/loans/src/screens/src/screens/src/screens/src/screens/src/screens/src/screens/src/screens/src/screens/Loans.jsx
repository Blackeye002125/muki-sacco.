import { useMemo, useState } from 'react';
import {
  Calculator,
  Landmark,
  Users,
  Plus,
  Check,
  X,
  Send,
  Info,
  ArrowRight,
  ShieldCheck,
} from 'lucide-react';
import Badge from '../components/ui/Badge.jsx';
import Button from '../components/ui/Button.jsx';
import Progress from '../components/ui/Progress.jsx';
import Modal from '../components/ui/Modal.jsx';
import AmortisationTable from '../components/loans/AmortisationTable.jsx';
import { OptionCard } from '../components/ui/Field.jsx';
import { formatKsh, formatDate, monthlyInstalment } from '../lib/format.js';
import { loanProducts, activeLoans, guarantors as seedGuarantors, accounts } from '../data/mock.js';
import { submitLoanApplication, requestGuarantors } from '../lib/api.js';

/** Loans & agribusiness: eligibility, calculator, application + guarantors. */
export default function Loans({ notify }) {
  const [tab, setTab] = useState('apply');
  const [productId, setProductId] = useState('biashara');
  const [amount, setAmount] = useState(150_000);
  const [months, setMonths] = useState(24);
  const [guarantors, setGuarantors] = useState(seedGuarantors);
  const [guarantorInput, setGuarantorInput] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(null);
  const [schedule, setSchedule] = useState(null);

  const product = loanProducts.find((p) => p.id === productId);
  const maxByDeposit = accounts.bosa.balance * product.multiplier;
  const maxAmount = Math.min(product.maxAmount, maxByDeposit);
  const eligible = maxByDeposit >= 10_000;

  const instalment = useMemo(
    () => monthlyInstalment(amount, product.rate, months),
    [amount, product.rate, months]
  );
  const totalInterest = amount * (product.rate / 100) * (months / 12);
  const totalPayable = amount + totalInterest;

  const addGuarantor = () => {
    const no = guarantorInput.trim().toUpperCase();
    if (!no || guarantors.some((g) => g.memberNo === no)) return;
    setGuarantors([...guarantors, { memberNo: no, name: 'Awaiting response', status: 'pending' }]);
    setGuarantorInput('');
  };

  const submit = async () => {
    setSubmitting(true);
    await requestGuarantors(guarantors.map((g) => g.memberNo));
    const res = await submitLoanApplication({
      productId,
      amount,
      months,
      guarantors: guarantors.map((g) => g.memberNo),
    });
    setSubmitting(false);
    setSubmitted(res.applicationId);
    notify?.({
      tone: 'success',
      title: 'Application submitted',
      body: `Ref ${res.applicationId}. Guarantor SMS requests have been sent.`,
    });
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-xl font-extrabold tracking-tight text-ink lg:text-2xl">Loans &amp; Agribusiness</h1>
          <p className="mt-0.5 text-[12px] text-ink/50">
            Borrow up to 5× your BOSA deposits — repaid from milk, crops or business income.
          </p>
        </div>
        <div className="flex gap-1.5">
          {[
            { key: 'apply', label: 'Apply' },
            { key: 'active', label: `My loans (${activeLoans.length})` },
          ].map((t) => (
            <button
              key={t.key}
              onClick={() => setTab(t.key)}
              className={`m-tab ${tab === t.key ? 'bg-navy text-white' : 'bg-white text-ink/60 ring-1 ring-navy-100'}`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      <div className="relative overflow-hidden rounded-2xl bg-navy p-4 text-white shadow-card">
        <div className="pointer-events-none absolute -right-10 -top-12 h-40 w-40 rounded-full bg-brand/30 blur-3xl" />
        <div className="relative flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-white/55">
              <Calculator className="h-3.5 w-3.5" /> Loan eligibility
            </p>
            <p className="mt-1 text-2xl font-extrabold tracking-tight">
              {formatKsh(maxByDeposit, { decimals: 0 })}
            </p>
            <p className="mt-0.5 text-[11.5px] text-white/55">
              {product.multiplier}× your {formatKsh(accounts.bosa.balance, { decimals: 0 })} BOSA deposits ·{' '}
              {product.name}
            </p>
          </div>
          <div className="flex gap-2">
            {[3, 4, 5].map((m) => (
              <div
                key={m}
                className={`rounded-xl px-3 py-2 text-center ring-1 ${
                  product.multiplier === m ? 'bg-white/15 ring-white/30' : 'bg-white/5 ring-white/10'
                }`}
              >
                <p className="text-[13px] font-extrabold">{m}×</p>
                <p className="text-[9.5px] text-white/50">
                  {m === 3 ? 'Normal' : m === 4 ? 'Asset' : 'Biashara'}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {tab === 'apply' && (
        <div className="grid gap-4 xl:grid-cols-3">
          <div className="m-card p-4 xl:col-span-2">
            <h3 className="text-[13px] font-bold text-ink">1. Choose a loan product</h3>
            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              {loanProducts.map((p) => (
                <OptionCard
                  key={p.id}
                  active={productId === p.id}
                  title={p.name}
                  description={`${p.multiplier}× BOSA · ${p.rate}% p.a. · up to ${p.maxMonths} months`}
                  icon={Landmark}
                  onClick={() => {
                    setProductId(p.id);
                    setSubmitted(null);
                  }}
                />
              ))}
            </div>

            <div className="mt-5 border-t border-navy-50 pt-4">
              <h3 className="text-[13px] font-bold text-ink">2. Amount &amp; repayment period</h3>

              <div className="mt-3 flex items-baseline justify-between">
                <span className="text-2xl font-extrabold tracking-tight text-ink">
                  {formatKsh(amount, { decimals: 0 })}
                </span>
                <span className="text-[11px] font-semibold text-ink/40">
                  max {formatKsh(maxAmount, { decimals: 0 })}
                </span>
              </div>
              <input
                type="range"
                min={5_000}
                max={maxAmount}
                step={5_000}
                value={Math.min(amount, maxAmount)}
                onChange={(e) => setAmount(Number(e.target.value))}
                className="mt-2 w-full"
              />
              <div className="mt-1 flex justify-between text-[10.5px] font-semibold text-ink/40">
                <span>Ksh 5,000</span>
                <span>{formatKsh(maxAmount, { decimals: 0, compact: true })}</span>
              </div>

              <div className="mt-4">
                <span className="m-label">Repayment period</span>
                <div className="flex flex-wrap gap-1.5">
                  {[6, 12, 18, 24, 36, 48]
                    .filter((m) => m <= product.maxMonths)
                    .map((m) => (
                      <button
                        key={m}
                        onClick={() => setMonths(m)}
                        className={`rounded-lg px-3 py-1.5 text-[12px] font-bold transition ${
                          months === m ? 'bg-brand text-white' : 'bg-ice text-navy hover:bg-brand-50'
                        }`}
                      >
                        {m} mo
                      </button>
                    ))}
                </div>
              </div>
            </div>

            <div className="mt-5 border-t border-navy-50 pt-4">
              <h3 className="flex items-center gap-1.5 text-[13px] font-bold text-ink">
                <Users className="h-4 w-4 text-brand" /> 3. Digital guarantors
              </h3>
              <p className="mt-0.5 text-[11px] text-ink/45">
                Add member numbers — they receive an SMS and in-app approval request instantly.
              </p>

              <div className="mt-3 flex gap-2">
                <input
                  value={guarantorInput}
                  onChange={(e) => setGuarantorInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && addGuarantor()}
                  placeholder="e.g. MKI-002118"
                  className="m-input flex-1"
                />
                <Button variant="outline" icon={Plus} onClick={addGuarantor}>
                  Add
                </Button>
              </div>

              <ul className="mt-3 space-y-2">
                {guarantors.map((g) => (
                  <li key={g.memberNo} className="flex items-center gap-2.5 rounded-xl bg-ice px-3 py-2.5">
                    <span className="grid h-8 w-8 place-items-center rounded-lg bg-white text-[10px] font-bold text-navy ring-1 ring-navy-100">
                      {g.name === 'Awaiting response' ? '?' : g.name.split(' ').map((n) => n[0]).join('')}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[12px] font-bold text-ink">{g.name}</p>
                      <p className="font-mono text-[10px] text-ink/45">{g.memberNo}</p>
                    </div>
                    <Badge tone={g.status === 'approved' ? 'success' : 'pending'} className="capitalize">
                      {g.status === 'approved' ? <Check className="h-3 w-3" /> : <span className="h-1.5 w-1.5 rounded-full bg-pending" />}
                      {g.status}
                    </Badge>
                    <button
                      onClick={() => setGuarantors(guarantors.filter((x) => x.memberNo !== g.memberNo))}
                      className="text-ink/30 hover:text-danger"
                      aria-label="Remove guarantor"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="space-y-4">
            <div className="m-card p-4">
              <h3 className="text-[13px] font-bold text-ink">Repayment breakdown</h3>
              <p className="mt-3 text-[10px] font-semibold uppercase tracking-wide text-ink/40">
                Monthly instalment
              </p>
              <p className="text-2xl font-extrabold tracking-tight text-brand">
                {formatKsh(instalment, { decimals: 0 })}
              </p>
              <p className="text-[11px] text-ink/45">for {months} months</p>

              <dl className="mt-3 space-y-2 border-t border-navy-50 pt-3 text-[12px]">
                {[
                  ['Principal', formatKsh(amount, { decimals: 0 })],
                  [`Interest @ ${product.rate}% p.a.`, formatKsh(totalInterest, { decimals: 0 })],
                  ['Processing fee (1%)', formatKsh(amount * 0.01, { decimals: 0 })],
                ].map(([k, v]) => (
                  <div key={k} className="flex justify-between gap-3">
                    <dt className="text-ink/50">{k}</dt>
                    <dd className="font-bold text-ink">{v}</dd>
                  </div>
                ))}
                <div className="flex justify-between gap-3 border-t border-navy-50 pt-2">
                  <dt className="font-bold text-ink">Total payable</dt>
                  <dd className="font-extrabold text-navy">{formatKsh(totalPayable, { decimals: 0 })}</dd>
                </div>
              </dl>

              <div className="mt-3">
                <Progress value={(amount / Math.max(maxAmount, 1)) * 100} label="Of your eligible limit" height="h-1.5" />
              </div>

              <Button
                full
                variant="outline"
                className="mt-3"
                icon={Calculator}
                onClick={() =>
                  setSchedule({
                    principal: amount,
                    rate: product.rate,
                    months,
                    title: `${product.name} — repayment schedule`,
                  })
                }
              >
                View amortisation schedule
              </Button>

              <Button
                full
                size="lg"
                className="mt-3"
                icon={submitted ? Check : Send}
                loading={submitting}
                onClick={submit}
                disabled={!eligible || guarantors.length < 2}
              >
                {submitted ? 'Application sent' : 'Submit application'}
              </Button>
              {guarantors.length < 2 && (
                <p className="mt-2 text-center text-[10.5px] font-semibold text-pending">
                  At least 2 guarantors are required.
                </p>
              )}
              {submitted && (
                <p className="mt-2 text-center text-[10.5px] font-semibold text-success">
                  Ref {submitted} · under review
                </p>
              )}
            </div>

            <div className="m-card p-4">
              <h3 className="flex items-center gap-1.5 text-[13px] font-bold text-ink">
                <Info className="h-4 w-4 text-brand" /> Good to know
              </h3>
              <ul className="mt-2.5 space-y-2 text-[11.5px] leading-relaxed text-ink/55">
                <li>• Loans are disbursed to your FOSA account within 24 hours of approval.</li>
                <li>• Ng’ombe Dairy loans can be repaid directly from milk payouts.</li>
                <li>• Late instalments attract a 2% monthly penalty.</li>
              </ul>
              <p className="mt-3 flex items-center gap-1.5 text-[10.5px] text-ink/40">
                <ShieldCheck className="h-3.5 w-3.5 text-success" /> Regulated by SASRA
              </p>
            </div>
          </div>
        </div>
      )}

      {tab === 'active' && (
        <div className="animate-fade-up space-y-3">
          {activeLoans.map((l) => (
            <div key={l.id} className="m-card p-4">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-[14px] font-bold text-ink">{l.product}</h3>
                    <Badge tone={l.status === 'overdue' ? 'danger' : 'brand'} className="capitalize">
                      {l.status}
                    </Badge>
                  </div>
                  <p className="mt-0.5 font-mono text-[10.5px] text-ink/40">#{l.id}</p>
                </div>
                <Button size="sm" variant={l.status === 'overdue' ? 'danger' : 'primary'}>
                  Repay {formatKsh(l.monthly, { decimals: 0 })}
                </Button>
              </div>

              <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {[
                  ['Principal', formatKsh(l.principal, { decimals: 0 })],
                  ['Balance', formatKsh(l.balance, { decimals: 0 })],
                  ['Monthly', formatKsh(l.monthly, { decimals: 0 })],
                  ['Next due', formatDate(l.nextDue)],
                ].map(([k, v]) => (
                  <div key={k} className="rounded-lg bg-ice px-2.5 py-2">
                    <p className="text-[9.5px] font-semibold uppercase tracking-wide text-ink/40">{k}</p>
                    <p className="text-[12px] font-extrabold text-ink">{v}</p>
                  </div>
                ))}
              </div>

              <div className="mt-3">
                <Progress value={l.progress} tone={l.status === 'overdue' ? 'danger' : 'success'} label="Repaid" />
              </div>

              <button
                onClick={() =>
                  setSchedule({
                    principal: l.principal,
                    rate: 14,
                    months: 36,
                    title: `${l.product} #${l.id} — schedule`,
                  })
                }
                className="mt-3 flex items-center gap-1 text-[11.5px] font-bold text-brand"
              >
                View repayment schedule <ArrowRight className="h-3 w-3" />
              </button>
            </div>
          ))}
        </div>
      )}

      <Modal
        open={!!schedule}
        onClose={() => setSchedule(null)}
        title={schedule?.title || 'Repayment schedule'}
        subtitle="Month-by-month principal, interest and running balance"
        size="lg"
      >
        {schedule && (
          <AmortisationTable
            principal={schedule.principal}
            annualRate={schedule.rate}
            months={schedule.months}
          />
        )}
      </Modal>
    </div>
  );
}
