import { Home, Wallet, Plus, Landmark, UserRound } from 'lucide-react';

const ITEMS = [
  { key: 'dashboard', label: 'Home', icon: Home },
  { key: 'accounts', label: 'Accounts', icon: Wallet },
  { key: 'mpesa', label: 'Deposit', icon: Plus, center: true },
  { key: 'loans', label: 'Loans', icon: Landmark },
  { key: 'profile', label: 'Profile', icon: UserRound },
];

/** Mobile app bottom navigation with a raised centre "Deposit" action. */
export default function BottomNav({ active, onNavigate }) {
  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 border-t border-navy-100 bg-white/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-md lg:hidden">
      <div className="mx-auto flex max-w-lg items-end justify-around px-2 pt-1.5">
        {ITEMS.map(({ key, label, icon: Icon, center }) => {
          if (center) {
            return (
              <button
                key={key}
                onClick={() => onNavigate(key)}
                className="-mt-6 flex flex-col items-center gap-1"
                aria-label="Deposit via M-Pesa"
              >
                <span className="grid h-12 w-12 place-items-center rounded-full bg-brand text-white shadow-lg shadow-brand/40 ring-4 ring-white">
                  <Icon className="h-6 w-6" strokeWidth={2.6} />
                </span>
                <span className="text-[10px] font-bold text-brand">{label}</span>
              </button>
            );
          }
          const isActive = active === key;
          return (
            <button
              key={key}
              onClick={() => onNavigate(key)}
              className={`flex flex-1 flex-col items-center gap-1 rounded-lg py-1.5 transition ${
                isActive ? 'text-brand' : 'text-ink/40'
              }`}
            >
              <Icon className="h-[21px] w-[21px]" strokeWidth={isActive ? 2.5 : 2} />
              <span className={`text-[10px] ${isActive ? 'font-bold' : 'font-semibold'}`}>{label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
