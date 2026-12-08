import { PiggyBank, Smartphone, CheckCircle2 } from 'lucide-react';
import Progress from '../ui/Progress.jsx';
import Button from '../ui/Button.jsx';
import { formatKsh, formatNumber } from '../../lib/format.js';
import { accounts, SACCO_CONFIG } from '../../data/mock.js';

/** Share-capital progress toward the Ksh 15,000 (150 shares) membership minimum. */
export default function ShareCapitalCard({ onTopUp }) {
  const { balance, minimum, shares, shareValue } = accounts.shares;
  const requiredShares = SACCO_CONFIG.requiredShares;
  const pct = (balance / minimum) * 100;
  const remaining = Math.max(0, minimum - balance);
  const complete = remaining === 0;

  return (
    <div className="m-card p-4">
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-2.5">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-brand-50 text-brand">
            <PiggyBank className="h-[18px] w-[18px]" strokeWidth={2.3} />
          </span>
          <div>
            <p className="text-[13px] font-bold text-ink">Share Capital</p>
            <p className="text-[10.5px] text-ink/45">
              {formatNumber(shares)} of {requiredShares} shares · Ksh {shareValue} each
            </p>
          </div>
        </div>
        {complete ? (
          <span className="m-chip bg-success/10 text-success">
            <CheckCircle2 className="h-3 w-3" /> Full member
          </span>
        ) : (
          <span className="m-chip bg-pending/10 text-[#B45309]">
            {formatNumber(requiredShares - shares)} to go
          </span>
        )}
      </div>

      <div className="mt-3.5 flex items-baseline gap-1.5">
        <span className="text-xl font-extrabold tracking-tight text-ink">{formatKsh(balance, { decimals: 0 })}</span>
        <span className="text-[11px] font-semibold text-ink/40">/ {formatKsh(minimum, { decimals: 0 })}</span>
      </div>

      <div className="mt-2">
        <Progress value={pct} tone={complete ? 'success' : 'brand'} />
      </div>

      <div className="mt-3 flex items-center justify-between gap-3">
        <p className="text-[11px] leading-tight text-ink/50">
          {complete
            ? 'You qualify for the full dividend and voting rights.'
            : `${formatKsh(remaining, { decimals: 0 })} left to unlock full membership.`}
        </p>
        <Button size="sm" variant={complete ? 'outline' : 'primary'} icon={Smartphone} onClick={onTopUp}>
          Top up
        </Button>
      </div>
    </div>
  );
}
