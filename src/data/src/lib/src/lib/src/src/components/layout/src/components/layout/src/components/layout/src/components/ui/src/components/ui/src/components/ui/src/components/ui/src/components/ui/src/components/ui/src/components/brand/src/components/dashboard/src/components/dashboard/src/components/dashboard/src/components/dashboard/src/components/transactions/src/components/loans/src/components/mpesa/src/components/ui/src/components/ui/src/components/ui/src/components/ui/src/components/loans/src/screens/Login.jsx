import { useState } from 'react';
import { Fingerprint, Delete, ShieldCheck, Smartphone, ArrowLeft, CheckCircle2, Lock } from 'lucide-react';
import Logo from '../components/brand/Logo.jsx';
import Button from '../components/ui/Button.jsx';
import { login, verifyOtp } from '../lib/api.js';
import { SACCO_CONFIG } from '../data/mock.js';

/**
 * Authentication flow: credentials → 4-digit PIN → 6-digit OTP.
 * Biometric toggle is shown on mobile widths only (WebAuthn / Face ID later).
 */
export default function Login({ onAuthenticated }) {
  const [step, setStep] = useState('credentials'); // credentials | pin | otp
  const [identifier, setIdentifier] = useState('MKI-004512');
  const [pin, setPin] = useState('');
  const [otp, setOtp] = useState('');
  const [biometric, setBiometric] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const pressPin = (d) => {
    setError('');
    if (pin.length < 4) setPin(pin + d);
  };

  const submitCredentials = async () => {
    if (!identifier.trim()) return setError('Enter your member number or phone.');
    setLoading(true);
    await login(identifier, pin);
    setLoading(false);
    setStep('pin');
  };

  const submitPin = async () => {
    if (pin.length !== 4) return setError('Your PIN must be 4 digits.');
    setLoading(true);
    await new Promise((r) => setTimeout(r, 600));
    setLoading(false);
    setStep('otp');
  };

  const submitOtp = async () => {
    if (otp.length !== 6) return setError('Enter the 6-digit code sent by SMS.');
    setLoading(true);
    const res = await verifyOtp(otp);
    setLoading(false);
    if (res.ok) onAuthenticated();
    else setError('That code is incorrect. Try again.');
  };

  return (
    <div className="flex min-h-screen flex-col bg-ice lg:flex-row">
      <div className="relative hidden w-[46%] flex-col justify-between overflow-hidden bg-navy p-10 text-white lg:flex">
        <div className="pointer-events-none absolute -right-24 top-10 h-72 w-72 rounded-full bg-brand/30 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -left-16 h-72 w-72 rounded-full bg-brand/20 blur-3xl" />
        <Logo variant="light" size="lg" />
        <div className="relative">
          <h1 className="max-w-sm text-4xl font-extrabold leading-[1.1] tracking-tight">
            Banking built for farmers, by farmers.
          </h1>
          <p className="mt-4 max-w-sm text-[13.5px] leading-relaxed text-white/60">
            Manage your FOSA and BOSA accounts, grow your share capital, and access agri-loans from
            anywhere — with M-Pesa at the centre of every transaction.
          </p>
          <div className="mt-8 grid grid-cols-3 gap-3">
            {[['24,800+', 'Members'], ['Ksh 1.2B', 'Loan book'], ['12%', 'FY25 dividend']].map(([v, l]) => (
              <div key={l} className="rounded-xl bg-white/10 p-3 ring-1 ring-white/15">
                <p className="text-base font-extrabold">{v}</p>
                <p className="text-[10.5px] text-white/55">{l}</p>
              </div>
            ))}
          </div>
        </div>
        <p className="relative text-[11px] text-white/40">
          Regulated by SASRA · {SACCO_CONFIG.supportPhone}
        </p>
      </div>

      <div className="flex flex-1 flex-col px-5 py-8 sm:px-10">
        <div className="lg:hidden">
          <Logo size="md" />
        </div>

        <div className="mx-auto flex w-full max-w-sm flex-1 flex-col justify-center py-8">
          {step !== 'credentials' && (
            <button
              onClick={() => {
                setStep(step === 'otp' ? 'pin' : 'credentials');
                setError('');
              }}
              className="mb-6 flex items-center gap-1.5 text-[12px] font-bold text-ink/50 hover:text-navy"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> Back
            </button>
          )}

          {step === 'credentials' && (
            <div className="animate-fade-up">
              <h2 className="text-2xl font-extrabold tracking-tight text-ink">Welcome back</h2>
              <p className="mt-1 text-[13px] text-ink/55">Sign in to your Muki Sacco member portal.</p>

              <div className="mt-7 space-y-4">
                <label className="block">
                  <span className="m-label">Member number or phone</span>
                  <div className="relative">
                    <Smartphone className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink/35" />
                    <input
                      value={identifier}
                      onChange={(e) => setIdentifier(e.target.value)}
                      className="m-input pl-10 font-semibold"
                      placeholder="MKI-004512 or 0712 345 678"
                    />
                  </div>
                </label>

                <div className="flex items-center justify-between rounded-xl bg-white p-3 ring-1 ring-navy-100">
                  <div className="flex items-center gap-2.5">
                    <span className="grid h-9 w-9 place-items-center rounded-lg bg-brand-50 text-brand">
                      <Fingerprint className="h-[18px] w-[18px]" />
                    </span>
                    <div>
                      <p className="text-[12.5px] font-bold text-ink">Biometric login</p>
                      <p className="text-[10.5px] text-ink/45">Face ID / fingerprint on this device</p>
                    </div>
                  </div>
                  <button
                    onClick={() => setBiometric((b) => !b)}
                    className={`relative h-6 w-11 rounded-full transition ${biometric ? 'bg-brand' : 'bg-navy-100'}`}
                    aria-label="Toggle biometric login"
                  >
                    <span
                      className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all ${
                        biometric ? 'left-[22px]' : 'left-0.5'
                      }`}
                    />
                  </button>
                </div>

                {error && <p className="text-[11.5px] font-semibold text-danger">{error}</p>}

                <Button full size="lg" onClick={submitCredentials} loading={loading}>
                  Continue
                </Button>

                <div className="flex items-center gap-3">
                  <span className="h-px flex-1 bg-navy-100" />
                  <span className="text-[10.5px] font-semibold uppercase tracking-wider text-ink/35">or</span>
                  <span className="h-px flex-1 bg-navy-100" />
                </div>

                <Button full size="lg" variant="outline" icon={Fingerprint} onClick={onAuthenticated}>
                  Use biometrics
                </Button>

                <p className="text-center text-[12px] text-ink/50">
                  Not a member yet?{' '}
                  <button onClick={() => onAuthenticated('register')} className="font-bold text-brand hover:underline">
                    Join Muki Sacco
                  </button>
                </p>
              </div>
            </div>
          )}

          {step === 'pin' && (
            <div className="animate-fade-up">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-navy-50 text-navy">
                <Lock className="h-5 w-5" />
              </span>
              <h2 className="mt-4 text-2xl font-extrabold tracking-tight text-ink">Enter your PIN</h2>
              <p className="mt-1 text-[13px] text-ink/55">
                Signing in as <span className="font-bold text-ink">{identifier}</span>
              </p>

              <div className="mt-7 flex justify-center gap-3">
                {[0, 1, 2, 3].map((i) => (
                  <span
                    key={i}
                    className={`grid h-14 w-12 place-items-center rounded-xl border-2 text-xl font-extrabold transition ${
                      pin.length > i ? 'border-brand bg-brand-50 text-brand' : 'border-navy-100 bg-white text-ink/20'
                    }`}
                  >
                    {pin.length > i ? '•' : ''}
                  </span>
                ))}
              </div>

              {error && <p className="mt-3 text-center text-[11.5px] font-semibold text-danger">{error}</p>}

              <div className="mx-auto mt-6 grid max-w-[260px] grid-cols-3 gap-2.5">
                {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map((d) => (
                  <button
                    key={d}
                    onClick={() => pressPin(d)}
                    className="rounded-xl bg-white py-3.5 text-lg font-bold text-ink shadow-sm ring-1 ring-navy-100 transition active:scale-95 hover:bg-ice"
                  >
                    {d}
                  </button>
                ))}
                <button onClick={() => setPin('')} className="rounded-xl py-3.5 text-[11px] font-bold text-ink/40 transition hover:text-danger">
                  Clear
                </button>
                <button
                  onClick={() => pressPin('0')}
                  className="rounded-xl bg-white py-3.5 text-lg font-bold text-ink shadow-sm ring-1 ring-navy-100 transition active:scale-95 hover:bg-ice"
                >
                  0
                </button>
                <button
                  onClick={() => setPin(pin.slice(0, -1))}
                  className="grid place-items-center rounded-xl py-3.5 text-ink/40 transition hover:text-danger"
                  aria-label="Delete"
                >
                  <Delete className="h-5 w-5" />
                </button>
              </div>

              <Button full size="lg" className="mt-6" onClick={submitPin} loading={loading}>
                Verify PIN
              </Button>
              <p className="mt-3 text-center text-[11.5px] text-ink/45">
                Forgot your PIN? Visit any branch or call {SACCO_CONFIG.supportPhone}
              </p>
            </div>
          )}

          {step === 'otp' && (
            <div className="animate-fade-up">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-success/10 text-success">
                <ShieldCheck className="h-5 w-5" />
              </span>
              <h2 className="mt-4 text-2xl font-extrabold tracking-tight text-ink">Verify it’s you</h2>
              <p className="mt-1 text-[13px] leading-relaxed text-ink/55">
                We sent a 6-digit code to your registered number ending{' '}
                <span className="font-bold text-ink">•••• 5678</span>.
              </p>

              <input
                value={otp}
                onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
                inputMode="numeric"
                placeholder="000000"
                className="m-input mt-6 text-center text-2xl font-extrabold tracking-[0.5em]"
              />

              {error && <p className="mt-2 text-center text-[11.5px] font-semibold text-danger">{error}</p>}

              <Button full size="lg" className="mt-5" onClick={submitOtp} loading={loading}>
                Verify &amp; sign in
              </Button>

              <div className="mt-4 flex items-center justify-center gap-1.5 text-[11.5px] text-ink/45">
                <CheckCircle2 className="h-3.5 w-3.5 text-success" /> Demo mode — any 6 digits work
              </div>

              <button className="mt-3 w-full text-center text-[12px] font-bold text-brand">
                Resend code (00:28)
              </button>
            </div>
          )}
        </div>

        <p className="text-center text-[10.5px] text-ink/35">
          © 2026 {SACCO_CONFIG.name} · All rights reserved
        </p>
      </div>
    </div>
  );
}
