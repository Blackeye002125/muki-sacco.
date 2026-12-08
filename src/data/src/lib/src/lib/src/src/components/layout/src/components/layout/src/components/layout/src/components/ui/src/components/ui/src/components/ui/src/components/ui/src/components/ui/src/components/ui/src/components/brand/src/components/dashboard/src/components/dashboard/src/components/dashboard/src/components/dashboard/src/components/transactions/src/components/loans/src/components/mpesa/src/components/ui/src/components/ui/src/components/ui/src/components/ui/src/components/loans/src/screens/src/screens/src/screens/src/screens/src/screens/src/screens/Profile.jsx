import {
  BadgeCheck,
  Fingerprint,
  Bell,
  ShieldCheck,
  FileText,
  ChevronRight,
  LogOut,
  Phone,
  Mail,
  MapPin,
  Briefcase,
  Users,
} from 'lucide-react';
import Badge from '../components/ui/Badge.jsx';
import Button from '../components/ui/Button.jsx';
import { member, accounts, SACCO_CONFIG } from '../data/mock.js';
import { formatKsh } from '../lib/format.js';

/** Profile, KYC status, security settings and support. */
export default function Profile({ onLogout, onAction }) {
  const sharePct = (accounts.shares.balance / accounts.shares.minimum) * 100;

  return (
    <div className="space-y-4">
      <div className="relative overflow-hidden rounded-2xl bg-navy p-5 text-white shadow-card">
        <div className="pointer-events-none absolute -right-12 -top-14 h-44 w-44 rounded-full bg-brand/30 blur-3xl" />
        <div className="relative flex items-center gap-4">
          <span className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-white/15 text-xl font-extrabold ring-1 ring-white/25">
            {member.avatarInitials}
          </span>
          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              <h1 className="truncate text-lg font-extrabold tracking-tight">{member.name}</h1>
              <BadgeCheck className="h-4 w-4 shrink-0 text-brand-300" />
            </div>
            <p className="text-[11.5px] text-white/55">{member.memberNo}</p>
            <div className="mt-1.5 flex flex-wrap gap-1.5">
              <span className="m-chip bg-white/15 text-white">KYC verified</span>
              <span className="m-chip bg-white/15 text-white">{member.branch}</span>
            </div>
          </div>
        </div>

        <div className="relative mt-4 rounded-xl bg-white/10 p-3 ring-1 ring-white/15">
          <div className="flex items-center justify-between text-[11px] font-semibold text-white/60">
            <span>Share capital progress</span>
            <span>{sharePct.toFixed(0)}%</span>
          </div>
          <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-white/20">
            <div className="h-full rounded-full bg-brand" style={{ width: `${sharePct}%` }} />
          </div>
          <p className="mt-1.5 text-[10.5px] text-white/50">
            {formatKsh(accounts.shares.balance, { decimals: 0 })} of{' '}
            {formatKsh(accounts.shares.minimum, { decimals: 0 })}
          </p>
        </div>
      </div>

      <div className="grid gap-4 xl:grid-cols-2">
        <div className="m-card p-4">
          <h2 className="text-[13px] font-bold text-ink">Personal details</h2>
          <dl className="mt-3 space-y-2.5 text-[12.5px]">
            {[
              [Phone, 'Phone', member.phone],
              [Mail, 'Email', member.email],
              [FileText, 'National ID', member.idNumber],
              [FileText, 'KRA PIN', member.kraPin],
              [Briefcase, 'Occupation', member.occupation],
              [MapPin, 'Branch', member.branch],
              [Users, 'Joined', member.joined],
            ].map(([Icon, k, v]) => (
              <div key={k} className="flex items-center gap-2.5">
                <span className="grid h-7 w-7 place-items-center rounded-lg bg-ice text-navy">
                  <Icon className="h-3.5 w-3.5" />
                </span>
                <dt className="text-ink/50">{k}</dt>
                <dd className="ml-auto text-right font-bold text-ink">{v}</dd>
              </div>
            ))}
          </dl>
          <Button variant="outline" full className="mt-3">
            Request a detail change
          </Button>
        </div>

        <div className="space-y-4">
          <div className="m-card p-4">
            <h2 className="text-[13px] font-bold text-ink">Security</h2>
            <div className="mt-3 space-y-2">
              {[
                { icon: Fingerprint, label: 'Biometric login', value: 'Enabled', tone: 'success' },
                { icon: ShieldCheck, label: 'Two-factor (SMS OTP)', value: 'Enabled', tone: 'success' },
                { icon: Bell, label: 'Transaction alerts', value: 'SMS + Push', tone: 'brand' },
              ].map(({ icon: Icon, label, value, tone }) => (
                <div key={label} className="flex items-center gap-2.5 rounded-xl bg-ice px-3 py-2.5">
                  <Icon className="h-4 w-4 text-navy" />
                  <span className="text-[12px] font-semibold text-ink">{label}</span>
                  <Badge tone={tone} className="ml-auto">
                    {value}
                  </Badge>
                </div>
              ))}
            </div>
            <Button variant="outline" full className="mt-3">
              Change PIN
            </Button>
          </div>

          <div className="m-card p-4">
            <h2 className="text-[13px] font-bold text-ink">Documents &amp; support</h2>
            <div className="mt-2 divide-y divide-navy-50">
              {[
                ['Mini-statement (PDF)', 'statement'],
                ['Loan statements', 'loan'],
                ['Dividend history', 'statement'],
                ['Contact support', 'support'],
              ].map(([label, key]) => (
                <button
                  key={label}
                  onClick={() => onAction?.(key)}
                  className="flex w-full items-center gap-2 py-2.5 text-[12.5px] font-semibold text-ink transition hover:text-brand"
                >
                  {label}
                  <ChevronRight className="ml-auto h-4 w-4 text-ink/30" />
                </button>
              ))}
            </div>
            <p className="mt-3 text-[11px] text-ink/45">
              {SACCO_CONFIG.supportPhone} · {SACCO_CONFIG.supportEmail}
            </p>
          </div>

          <Button variant="outline" full icon={LogOut} onClick={onLogout} className="text-danger">
            Sign out
          </Button>
        </div>
      </div>
    </div>
  );
}
