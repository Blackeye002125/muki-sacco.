import {
  LayoutDashboard,
  Wallet,
  Landmark,
  ArrowLeftRight,
  Target,
  UserRound,
  Headphones,
  LogOut,
  ShieldCheck,
} from 'lucide-react';
import Logo from '../brand/Logo.jsx';
import { member } from '../../data/mock.js';

const NAV = [
  { key: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { key: 'accounts', label: 'My Accounts', icon: Wallet },
  { key: 'loans', label: 'Loans & Agri', icon: Landmark },
  { key: 'transactions', label: 'Transactions', icon: ArrowLeftRight },
  { key: 'savings', label: 'Savings & Dividends', icon: Target },
  { key: 'profile', label: 'Profile & KYC', icon: UserRound },
];

/** Desktop-only left navigation rail. */
export default function Sidebar({ active, onNavigate, onLogout }) {
  return (
    <aside className="hidden w-[264px] shrink-0 flex-col bg-navy text-white lg:flex">
      <div className="px-5 py-6">
        <Logo variant="light" />
      </div>

      <nav className="flex-1 space-y-1 px-3">
        {NAV.map(({ key, label, icon: Icon }) => {
          const isActive = active === key;
          return (
            <button
              key={key}
              onClick={() => onNavigate(key)}
              className={`flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-[13.5px] font-semibold transition ${
                isActive ? 'bg-white text-navy shadow-sm' : 'text-white/70 hover:bg-white/10 hover:text-white'
              }`}
            >
              <Icon className="h-[18px] w-[18px]" strokeWidth={2.2} />
              {label}
              {isActive && <span className="ml-auto h-1.5 w-1.5 rounded-full bg-brand" />}
            </button>
          );
        })}
      </nav>

      <div className="mx-3 mb-3 rounded-xl bg-white/10 p-3.5 ring-1 ring-white/15">
        <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-white/60">
          <ShieldCheck className="h-3.5 w-3.5" /> Share Capital
        </div>
        <p className="mt-1.5 text-lg font-extrabold">
          Ksh 11,500 <span className="text-[11px] font-semibold text-white/50">/ 15,000</span>
        </p>
        <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/20">
          <div className="h-full w-[77%] rounded-full bg-brand" />
        </div>
        <p className="mt-1.5 text-[10.5px] text-white/55">35 shares to full membership</p>
      </div>

      <div className="border-t border-white/10 px-3 py-3">
        <button className="flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-[13px] font-semibold text-white/70 transition hover:bg-white/10 hover:text-white">
          <Headphones className="h-[18px] w-[18px]" /> Support
        </button>
        <button
          onClick={onLogout}
          className="flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-[13px] font-semibold text-white/70 transition hover:bg-white/10 hover:text-white"
        >
          <LogOut className="h-[18px] w-[18px]" /> Sign out
        </button>
        <div className="mt-2 flex items-center gap-2.5 rounded-xl bg-white/5 px-3 py-2.5">
          <span className="grid h-8 w-8 place-items-center rounded-full bg-brand text-[11px] font-bold">
            {member.avatarInitials}
          </span>
          <div className="min-w-0">
            <p className="truncate text-[12px] font-bold">{member.name}</p>
            <p className="truncate text-[10.5px] text-white/50">{member.memberNo}</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
