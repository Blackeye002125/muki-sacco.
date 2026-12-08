import { Bell, Search, ChevronDown, MapPin } from 'lucide-react';
import Logo from '../brand/Logo.jsx';
import { member, notifications } from '../../data/mock.js';

/** Sticky top bar: mobile shows the wordmark, desktop shows search + profile. */
export default function TopBar({ onOpenNotifications, unread = notifications.length }) {
  return (
    <header className="sticky top-0 z-30 border-b border-navy-100/70 bg-white/85 backdrop-blur-md">
      <div className="flex items-center gap-3 px-4 py-3 lg:px-8">
        <div className="lg:hidden">
          <Logo size="sm" />
        </div>

        <div className="hidden flex-1 items-center gap-2 rounded-xl border border-navy-100 bg-ice/70 px-3 py-2 lg:flex lg:max-w-md">
          <Search className="h-4 w-4 text-ink/40" />
          <input
            placeholder="Search transactions, loans, members…"
            className="w-full bg-transparent text-[13px] text-ink outline-none placeholder:text-ink/40"
          />
        </div>

        <div className="ml-auto flex items-center gap-2">
          <div className="hidden items-center gap-1.5 rounded-full bg-ice px-3 py-1.5 text-[11.5px] font-semibold text-navy sm:flex">
            <MapPin className="h-3.5 w-3.5 text-brand" />
            {member.branch} Branch
          </div>

          <button
            onClick={onOpenNotifications}
            className="relative rounded-xl border border-navy-100 bg-white p-2 text-ink/60 transition hover:text-navy"
            aria-label="Notifications"
          >
            <Bell className="h-[18px] w-[18px]" />
            {unread > 0 && (
              <span className="absolute -right-0.5 -top-0.5 grid h-4 w-4 place-items-center rounded-full bg-danger text-[9px] font-bold text-white ring-2 ring-white">
                {unread}
              </span>
            )}
          </button>

          <button className="flex items-center gap-2 rounded-xl border border-navy-100 bg-white py-1.5 pl-1.5 pr-2.5 transition hover:border-brand/40">
            <span className="grid h-7 w-7 place-items-center rounded-lg bg-navy text-[10.5px] font-bold text-white">
              {member.avatarInitials}
            </span>
            <span className="hidden text-left sm:block">
              <span className="block text-[12px] font-bold leading-tight text-ink">{member.name}</span>
              <span className="block text-[10px] leading-tight text-ink/45">{member.memberNo}</span>
            </span>
            <ChevronDown className="hidden h-3.5 w-3.5 text-ink/40 sm:block" />
          </button>
        </div>
      </div>
    </header>
  );
}
