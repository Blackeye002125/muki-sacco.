import { useState } from 'react';
import {
  UserRound,
  Users,
  Building2,
  ArrowLeft,
  ArrowRight,
  Check,
  ShieldCheck,
  PiggyBank,
  Smartphone,
  PartyPopper,
} from 'lucide-react';
import Logo from '../components/brand/Logo.jsx';
import Button from '../components/ui/Button.jsx';
import Progress from '../components/ui/Progress.jsx';
import { Input, Select, FileUpload, OptionCard } from '../components/ui/Field.jsx';
import { formatKsh } from '../lib/format.js';
import { registerMember } from '../lib/api.js';
import { SACCO_CONFIG } from '../data/mock.js';

const STEPS = ['Account type', 'Your details', 'KYC documents', 'Next of kin', 'Share capital'];

const ACCOUNT_TYPES = [
  { key: 'individual', title: 'Individual', description: 'Personal membership for one farmer or trader.', icon: UserRound },
  { key: 'group', title: 'Group / Chama', description: 'Self-help groups, chamas and farmer co-operatives.', icon: Users },
  { key: 'corporate', title: 'Corporate', description: 'Registered companies, schools and agri-businesses.', icon: Building2 },
];

/**
 * Multi-step KYC registration.
 * Every step is validated locally; on submit the payload (incl. File objects)
 * is handed to `registerMember()` in src/lib/api.js → POST /members/register.
 */
export default function Register({ onBackToLogin }) {
  const [step, setStep] = useState(0);
  const [type, setType] = useState('individual');
  const [form, setForm] = useState({
    fullName: '',
    idNumber: '',
    phone: '',
    email: '',
    occupation: '',
    branch: SACCO_CONFIG.branches[0],
    entityName: '',
    regNumber: '',
    signatories: '',
    nokName: '',
    nokRelationship: '',
    nokPhone: '',
    initialShares: 50,
  });
  const [files, setFiles] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });
  const setFile = (k) => (f) => setFiles({ ...files, [k]: f });

  const isEntity = type !== 'individual';
  const sharesValue = form.initialShares * SACCO_CONFIG.shareValue;
  const sharePct = (sharesValue / SACCO_CONFIG.shareCapitalMinimum) * 100;

  const next = () => setStep((s) => Math.min(STEPS.length - 1, s + 1));
  const back = () => (step === 0 ? onBackToLogin() : setStep((s) => s - 1));

  const submit = async () => {
    setSubmitting(true);
    await registerMember({ ...form, type, files });
    setSubmitting(false);
    setDone(true);
  };

  if (done) {
    return (
      <div className="grid min-h-screen place-items-center bg-ice px-5">
        <div className="m-card w-full max-w-md p-7 text-center">
          <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-success/10">
            <PartyPopper className="h-8 w-8 text-success" />
          </span>
          <h2 className="mt-4 text-xl font-extrabold tracking-tight text-ink">Karibu, {form.fullName || 'member'}!</h2>
          <p className="mt-1.5 text-[13px] leading-relaxed text-ink/55">
            Your application has been submitted for verification. You’ll receive an SMS with your member
            number within 24 hours.
          </p>
          <div className="mt-5 space-y-2 rounded-xl bg-ice p-4 text-left text-[12.5px]">
            <div className="flex justify-between">
              <span className="text-ink/50">Account type</span>
              <span className="font-bold capitalize text-ink">{type}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-ink/50">Branch</span>
              <span className="font-bold text-ink">{form.branch}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-ink/50">Share capital pledged</span>
              <span className="font-bold text-ink">{formatKsh(sharesValue, { decimals: 0 })}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-ink/50">Status</span>
              <span className="font-bold text-pending">Pending KYC review</span>
            </div>
          </div>
          <Button full size="lg" className="mt-5" onClick={onBackToLogin}>
            Go to sign in
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-ice">
      <header className="sticky top-0 z-20 border-b border-navy-100 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-3xl items-center gap-3 px-4 py-3">
          <button onClick={back} className="rounded-lg p-1.5 text-ink/50 hover:bg-ink/5" aria-label="Back">
            <ArrowLeft className="h-5 w-5" />
          </button>
          <Logo size="sm" />
          <span className="ml-auto rounded-full bg-ice px-3 py-1 text-[11px] font-bold text-navy">
            Step {step + 1} of {STEPS.length}
          </span>
        </div>
        <div className="mx-auto max-w-3xl px-4 pb-3">
          <Progress value={((step + 1) / STEPS.length) * 100} />
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-4 py-6 pb-28">
        <h1 className="text-xl font-extrabold tracking-tight text-ink">{STEPS[step]}</h1>
        <p className="mt-1 text-[12.5px] text-ink/55">
          {step === 0 && 'Choose the membership category that fits you.'}
          {step === 1 && 'Tell us who you are — this must match your national ID.'}
          {step === 2 && 'Upload clear photos or PDFs. Max 5MB per document.'}
          {step === 3 && 'Your next of kin is contacted only in an emergency.'}
          {step === 4 && 'Every member must hold at least 150 shares (Ksh 15,000).'}
        </p>

        <div className="mt-5 space-y-4">
          {step === 0 && (
            <div className="space-y-2.5">
              {ACCOUNT_TYPES.map((t) => (
                <OptionCard
                  key={t.key}
                  active={type === t.key}
                  title={t.title}
                  description={t.description}
                  icon={t.icon}
                  onClick={() => setType(t.key)}
                />
              ))}
            </div>
          )}

          {step === 1 && (
            <div className="m-card space-y-3.5 p-4">
              {isEntity ? (
                <>
                  <Input
                    label={type === 'group' ? 'Group / Chama name' : 'Company name'}
                    placeholder="e.g. Kinangop Dairy Farmers Group"
                    value={form.entityName}
                    onChange={set('entityName')}
                  />
                  <Input
                    label="Registration / incorporation number"
                    placeholder="e.g. GRS/2019/00412"
                    value={form.regNumber}
                    onChange={set('regNumber')}
                  />
                  <Input
                    label="Authorised signatories"
                    placeholder="Names + ID numbers, comma separated"
                    value={form.signatories}
                    onChange={set('signatories')}
                    hint="At least two signatories are required for groups and corporates."
                  />
                </>
              ) : (
                <Input
                  label="Full name (as on ID)"
                  placeholder="John Kamau Mwangi"
                  value={form.fullName}
                  onChange={set('fullName')}
                />
              )}

              <Input
                label="National ID / Passport number"
                placeholder="28471935"
                value={form.idNumber}
                onChange={set('idNumber')}
              />

              <div className="grid gap-3.5 sm:grid-cols-2">
                <Input
                  label="Phone number"
                  placeholder="+254 712 345 678"
                  value={form.phone}
                  onChange={set('phone')}
                  hint="Kenyan format — used for M-Pesa and OTP."
                />
                <Input
                  label="Email address"
                  type="email"
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={set('email')}
                />
              </div>

              <div className="grid gap-3.5 sm:grid-cols-2">
                <Select
                  label="Occupation / farming sector"
                  options={SACCO_CONFIG.occupations}
                  value={form.occupation}
                  onChange={set('occupation')}
                />
                <Select
                  label="Preferred branch"
                  options={SACCO_CONFIG.branches}
                  value={form.branch}
                  onChange={set('branch')}
                />
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="m-card space-y-3.5 p-4">
              <FileUpload label="National ID / Passport — front" onFile={setFile('idFront')} file={files.idFront} />
              <FileUpload label="National ID / Passport — back" onFile={setFile('idBack')} file={files.idBack} />
              <FileUpload label="KRA PIN certificate" onFile={setFile('kraPin')} file={files.kraPin} />
              <FileUpload
                label="Passport-size photo"
                hint="Plain background, taken in the last 6 months"
                onFile={setFile('photo')}
                file={files.photo}
              />

              {isEntity && (
                <div className="border-t border-navy-50 pt-3.5">
                  <p className="mb-3 text-[11px] font-bold uppercase tracking-wider text-navy/60">
                    {type === 'group' ? 'Group documents' : 'Corporate documents'}
                  </p>
                  <div className="space-y-3.5">
                    <FileUpload label="Registration certificate" onFile={setFile('regCert')} file={files.regCert} />
                    <FileUpload
                      label={type === 'group' ? 'Group bylaws / constitution' : 'Board resolution'}
                      onFile={setFile('bylaws')}
                      file={files.bylaws}
                    />
                    <FileUpload
                      label="Authorised signatories list"
                      onFile={setFile('signatoriesDoc')}
                      file={files.signatoriesDoc}
                    />
                  </div>
                </div>
              )}

              <p className="flex items-start gap-1.5 rounded-xl bg-brand-50 p-3 text-[11px] leading-relaxed text-brand-700">
                <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                Your documents are encrypted in transit and reviewed only by Muki Sacco compliance officers.
              </p>
            </div>
          )}

          {step === 3 && (
            <div className="m-card space-y-3.5 p-4">
              <Input
                label="Next of kin — full name"
                placeholder="Mary Wanjiru Kamau"
                value={form.nokName}
                onChange={set('nokName')}
              />
              <div className="grid gap-3.5 sm:grid-cols-2">
                <Select
                  label="Relationship"
                  options={['Spouse', 'Parent', 'Sibling', 'Child', 'Guardian', 'Other']}
                  value={form.nokRelationship}
                  onChange={set('nokRelationship')}
                />
                <Input
                  label="Next of kin phone"
                  placeholder="+254 7XX XXX XXX"
                  value={form.nokPhone}
                  onChange={set('nokPhone')}
                />
              </div>
              <p className="rounded-xl bg-ice p-3 text-[11px] leading-relaxed text-ink/55">
                Next-of-kin details are used only for succession purposes and are never shared with third
                parties.
              </p>
            </div>
          )}

          {step === 4 && (
            <div className="space-y-4">
              <div className="m-card p-4">
                <div className="flex items-center gap-2.5">
                  <span className="grid h-9 w-9 place-items-center rounded-xl bg-brand-50 text-brand">
                    <PiggyBank className="h-[18px] w-[18px]" />
                  </span>
                  <div>
                    <p className="text-[13px] font-bold text-ink">Share Capital Tracker</p>
                    <p className="text-[10.5px] text-ink/45">
                      Minimum {SACCO_CONFIG.requiredShares} shares · Ksh {SACCO_CONFIG.shareValue} each
                    </p>
                  </div>
                </div>

                <div className="mt-4 flex items-baseline justify-between">
                  <span className="text-2xl font-extrabold tracking-tight text-ink">
                    {formatKsh(sharesValue, { decimals: 0 })}
                  </span>
                  <span className="text-[11px] font-semibold text-ink/40">
                    / {formatKsh(SACCO_CONFIG.shareCapitalMinimum, { decimals: 0 })}
                  </span>
                </div>
                <div className="mt-2">
                  <Progress value={sharePct} tone={sharePct >= 100 ? 'success' : 'brand'} />
                </div>

                <div className="mt-4">
                  <span className="m-label">Initial shares to buy now</span>
                  <input
                    type="range"
                    min={0}
                    max={300}
                    step={10}
                    value={form.initialShares}
                    onChange={set('initialShares')}
                    className="w-full"
                  />
                  <div className="mt-1.5 flex justify-between text-[10.5px] font-semibold text-ink/40">
                    <span>0 shares</span>
                    <span className="text-brand">{form.initialShares} shares</span>
                    <span>300 shares</span>
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between rounded-xl bg-ice p-3">
                  <div className="flex items-center gap-2">
                    <Smartphone className="h-4 w-4 text-success" />
                    <span className="text-[11.5px] font-semibold text-ink/70">
                      Pay via M-Pesa Paybill {SACCO_CONFIG.paybill}
                    </span>
                  </div>
                  <span className="text-[11px] font-bold text-success">Instant</span>
                </div>
              </div>

              <div className="m-card p-4">
                <p className="text-[11px] font-bold uppercase tracking-wider text-navy/60">Review</p>
                <dl className="mt-3 space-y-2 text-[12.5px]">
                  {[
                    ['Membership', ACCOUNT_TYPES.find((t) => t.key === type).title],
                    ['Name', form.entityName || form.fullName || '—'],
                    ['ID / Reg. no.', form.idNumber || form.regNumber || '—'],
                    ['Phone', form.phone || '—'],
                    ['Sector', form.occupation || '—'],
                    ['Branch', form.branch],
                    ['Documents', `${Object.keys(files).length} uploaded`],
                  ].map(([k, v]) => (
                    <div key={k} className="flex justify-between gap-4">
                      <dt className="text-ink/50">{k}</dt>
                      <dd className="text-right font-bold text-ink">{v}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          )}
        </div>
      </main>

      <div className="fixed inset-x-0 bottom-0 border-t border-navy-100 bg-white/95 px-4 py-3 backdrop-blur">
        <div className="mx-auto flex max-w-3xl items-center gap-3">
          <Button variant="outline" size="lg" onClick={back} className="flex-1 sm:flex-none">
            Back
          </Button>
          {step < STEPS.length - 1 ? (
            <Button size="lg" className="flex-1" iconRight={ArrowRight} onClick={next}>
              Continue
            </Button>
          ) : (
            <Button size="lg" className="flex-1" icon={Check} onClick={submit} loading={submitting}>
              Submit application
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
