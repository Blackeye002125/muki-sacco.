import { useState, useEffect } from 'react';
import {
  Smartphone,
  ShieldCheck,
  CheckCircle2,
  Loader2,
  Copy,
  ArrowRight,
  Wallet,
  Landmark,
  PiggyBank,
  ReceiptText,
} from 'lucide-react';
import Modal from '../ui/Modal.jsx';
import Button from '../ui/Button.jsx';
import { formatKsh, normalisePhone } from '../../lib/format.js';
import { initiateStkPush, pollStkStatus } from '../../lib/api.js';
import { member, accounts, SACCO_CONFIG } from '../../data/mock.js';

const DESTINATIONS = [
  { key: 'fosa', label: 'FOSA Account', hint: 'Withdraw anytime', icon: Wallet, ref: accounts.fosa.accountNo },
  { key: 'bosa', label: 'BOSA Deposits', hint: 'Boosts loan multiplier', icon: Landmark, ref: accounts.bosa.accountNo },
  { key: 'shares', label: 'Share Capital', hint: 'Ksh 100 per share', icon: PiggyBank, ref: accounts.shares.accountNo },
  { key: 'loan', label: 'Loan Repayment', hint: 'Biashara #LN-2291', icon: ReceiptText, ref: 'LN-2291' },
];

const QUICK_AMOUNTS = [500, 1000, 2000, 5000, 10000];

/**
 * M-Pesa STK Push modal.
 * Flow: choose destination + amount → STK push → member enters PIN → receipt.
 * The actual Daraja call lives in `src/lib/api.js → initiateStkPush`.
 */
export default function MpesaModal({ open, onClose, defaultDestination = 'fosa', onSuccess }) {
  const [step, setStep] = useState('form'); // form | pushing | success
  const [destination, setDestination] = useState(defaultDestination);
  const [amount, setAmount] = useState('1000');
  const [phone, setPhone] = useState(member.phone);
  const [receipt, setReceipt] = useState(null);
  const [copied, setCopied] = useState(false);

  // Reset whenever the modal is reopened
  useEffect(() => {
    if (open) {
      setStep('form');
      setDestination(defaultDestination);
      setAmount('1000');
      setReceipt(null);
    }
  }, [open, defaultDestination]);

  const active = DESTINATIONS.find((d) => d.key === destination);
  const numericAmount = Number(amount || 0);

  const handlePush = async () => {
    if (numericAmount < 10) return;
    setStep('pushing');
    try {
      await initiateStkPush({ phone: normalisePhone(phone), amount: numericAmount, destination });
      await pollStkStatus();
      setReceipt({
        code: 'SJ' + Math.floor(Math.random() * 9000000 + 1000000) + 'K',
        amount: numericAmount,
        destination: active.label,
        account: active.ref,
      });
      setStep('success');
      onSuccess?.(numericAmount, active.label);
    } catch {
      setStep('form');
    }
  };

  const copyPaybill = () => {
    navigator.clipboard?.writeText(SACCO_CONFIG.paybill);
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={step === 'success' ? 'Deposit received' : 'Deposit via M-Pesa'}
      subtitle={
        step === 'success'
          ? 'Your account has been updated'
          : `Paybill ${SACCO_CONFIG.paybill} · ${member.memberNo}`
      }
      footer={
        step === 'form' ? (
          <Button full size="lg" icon={Smartphone} onClick={handlePush} disabled={numericAmount < 10}>
            Send STK Push · {formatKsh(numericAmount, { decimals: 0 })}
          </Button>
        ) : step === 'success' ? (
          <Button full size="lg" onClick={onClose}>
            Done
          </Button>
        ) : null
      }
    >
      {/* ------------------------------ FORM ------------------------------ */}
      {step === 'form' && (
        <div className="space-y-4">
          <div>
            <span className="m-label">Fund which account?</span>
            <div className="grid grid-cols-2 gap-2">
              {DESTINATIONS.map(({ key, label, hint, icon: Icon }) => {
                const isActive = destination === key;
                return (
                  <button
                    key={key}
                    onClick={() => setDestination(key)}
                    className={`rounded-xl border p-3 text-left transition ${
                      isActive
                        ? 'border-brand bg-brand-50/70 ring-2 ring-brand/20'
                        : 'border-navy-100 hover:border-brand/50'
                    }`}
                  >
                    <Icon
                      className={`h-[18px] w-[18px] ${isActive ? 'text-brand' : 'text-navy/60'}`}
                      strokeWidth={2.2}
                    />
                    <p className="mt-1.5 text-[12.5px] font-bold leading-tight text-ink">{label}</p>
                    <p className="mt-0.5 text-[10.5px] leading-tight text-ink/50">{hint}</p>
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <span className="m-label">Amount (Ksh)</span>
            <div className="relative">
              <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-sm font-bold text-ink/40">
                Ksh
              </span>
              <input
                type="number"
                inputMode="numeric"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="m-input pl-12 text-lg font-extrabold tracking-tight"
                placeholder="0"
              />
            </div>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {QUICK_AMOUNTS.map((v) => (
                <button
                  key={v}
                  onClick={() => setAmount(String(v))}
                  className={`rounded-lg px-2.5 py-1 text-[11.5px] font-bold transition ${
                    Number(amount) === v ? 'bg-brand text-white' : 'bg-ice text-navy hover:bg-brand-50'
                  }`}
                >
                  {v.toLocaleString()}
                </button>
              ))}
            </div>
          </div>

          <div>
            <span className="m-label">M-Pesa number</span>
            <div className="relative">
              <Smartphone className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink/35" />
              <input
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="m-input pl-10 font-semibold"
                placeholder="+254 7XX XXX XXX"
              />
            </div>
          </div>

          {/* Manual paybill fallback */}
          <div className="rounded-xl bg-ice p-3.5">
            <p className="text-[11px] font-bold uppercase tracking-wide text-navy/60">
              Or pay manually
            </p>
            <div className="mt-1.5 flex items-center justify-between gap-2">
              <div className="text-[12.5px] text-ink/70">
                Paybill <span className="font-extrabold text-ink">{SACCO_CONFIG.paybill}</span> · Acc{' '}
                <span className="font-extrabold text-ink">{active.ref}</span>
              </div>
              <button
                onClick={copyPaybill}
                className="flex items-center gap-1 rounded-lg bg-white px-2 py-1 text-[11px] font-bold text-navy ring-1 ring-navy-100"
              >
                <Copy className="h-3 w-3" /> {copied ? 'Copied' : 'Copy'}
              </button>
            </div>
          </div>

          <p className="flex items-center gap-1.5 text-[11px] text-ink/45">
            <ShieldCheck className="h-3.5 w-3.5 text-success" />
            Secured by Safaricom Daraja. You will confirm with your M-Pesa PIN.
          </p>
        </div>
      )}

      {/* ----------------------------- PUSHING ---------------------------- */}
      {step === 'pushing' && (
        <div className="flex flex-col items-center py-8 text-center">
          <div className="relative grid h-20 w-20 place-items-center">
            <span className="absolute inset-0 animate-ping rounded-full bg-brand/20" />
            <span className="relative grid h-16 w-16 place-items-center rounded-full bg-brand text-white">
              <Smartphone className="h-7 w-7" />
            </span>
          </div>
          <h4 className="mt-5 text-base font-bold text-ink">Check your phone</h4>
          <p className="mt-1 max-w-[260px] text-[12.5px] leading-relaxed text-ink/55">
            An M-Pesa prompt for{' '}
            <span className="font-bold text-ink">{formatKsh(numericAmount, { decimals: 0 })}</span> has
            been sent to <span className="font-bold text-ink">{phone}</span>. Enter your PIN to confirm.
          </p>
          <div className="mt-5 flex items-center gap-2 rounded-full bg-ice px-3.5 py-1.5 text-[11.5px] font-semibold text-navy">
            <Loader2 className="h-3.5 w-3.5 animate-spin" /> Waiting for confirmation…
          </div>
        </div>
      )}

      {/* ----------------------------- SUCCESS ---------------------------- */}
      {step === 'success' && receipt && (
        <div className="py-2">
          <div className="flex flex-col items-center text-center">
            <span className="grid h-16 w-16 place-items-center rounded-full bg-success/10">
              <CheckCircle2 className="h-9 w-9 text-success" />
            </span>
            <p className="mt-3 text-2xl font-extrabold tracking-tight text-ink">
              {formatKsh(receipt.amount, { decimals: 0 })}
            </p>
            <p className="mt-0.5 text-[12.5px] text-ink/55">credited to {receipt.destination}</p>
          </div>

          <div className="mt-5 space-y-2.5 rounded-xl bg-ice p-4 text-[12.5px]">
            {[
              ['M-Pesa Receipt', receipt.code],
              ['Paybill', SACCO_CONFIG.paybill],
              ['Account', receipt.account],
              ['Member', `${member.name} · ${member.memberNo}`],
              ['Date', new Date().toLocaleString('en-GB', { dateStyle: 'medium', timeStyle: 'short' })],
            ].map(([k, v]) => (
              <div key={k} className="flex items-center justify-between gap-3">
                <span className="text-ink/50">{k}</span>
                <span className="text-right font-bold text-ink">{v}</span>
              </div>
            ))}
          </div>

          <button
            onClick={onClose}
            className="mt-3 flex w-full items-center justify-center gap-1.5 text-[12px] font-bold text-brand"
          >
            View mini-statement <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      )}
    </Modal>
  );
}
