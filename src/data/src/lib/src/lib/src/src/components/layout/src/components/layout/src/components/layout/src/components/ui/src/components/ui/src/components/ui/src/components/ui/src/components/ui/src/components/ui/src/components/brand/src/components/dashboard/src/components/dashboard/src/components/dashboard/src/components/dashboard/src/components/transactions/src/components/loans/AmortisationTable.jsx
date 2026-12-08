import { useMemo } from 'react';
import { formatKsh } from '../../lib/format.js';

/**
 * Month-by-month amortisation schedule.
 * Uses the same flat-rate model as `monthlyInstalment()` in lib/format.js so the
 * numbers always agree with the calculator. Swap `buildSchedule` for a
 * reducing-balance loop if your credit policy uses one.
 */
export function buildSchedule(principal, annualRate, months) {
  const totalInterest = principal * (annualRate / 100) * (months / 12);
  const principalPart = principal / months;
  const interestPart = totalInterest / months;
  let balance = principal;
  const rows = [];
  for (let m = 1; m <= months; m++) {
    balance = Math.max(0, balance - principalPart);
    rows.push({
      month: m,
      principal: principalPart,
      interest: interestPart,
      instalment: principalPart + interestPart,
      balance,
    });
  }
  return rows;
}

export default function AmortisationTable({ principal, annualRate, months }) {
  const rows = useMemo(() => buildSchedule(principal, annualRate, months), [principal, annualRate, months]);
  const totalInterest = rows.reduce((s, r) => s + r.interest, 0);

  return (
    <div>
      <div className="mb-3 grid grid-cols-3 gap-2">
        {[
          ['Principal', formatKsh(principal, { decimals: 0 })],
          ['Total interest', formatKsh(totalInterest, { decimals: 0 })],
          ['Instalment', formatKsh(rows[0]?.instalment || 0, { decimals: 0 })],
        ].map(([k, v]) => (
          <div key={k} className="rounded-xl bg-ice px-2.5 py-2">
            <p className="text-[9.5px] font-semibold uppercase tracking-wide text-ink/40">{k}</p>
            <p className="text-[12px] font-extrabold text-ink">{v}</p>
          </div>
        ))}
      </div>

      <div className="overflow-hidden rounded-xl ring-1 ring-navy-100">
        <table className="w-full text-left text-[11.5px]">
          <thead className="bg-navy text-white">
            <tr>
              <th className="px-3 py-2 font-bold">#</th>
              <th className="px-3 py-2 text-right font-bold">Principal</th>
              <th className="px-3 py-2 text-right font-bold">Interest</th>
              <th className="px-3 py-2 text-right font-bold">Instalment</th>
              <th className="px-3 py-2 text-right font-bold">Balance</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-navy-50">
            {rows.map((r) => (
              <tr key={r.month} className="odd:bg-white even:bg-ice/50">
                <td className="px-3 py-1.5 font-semibold text-ink/50">{r.month}</td>
                <td className="px-3 py-1.5 text-right text-ink">{formatKsh(r.principal, { decimals: 0 })}</td>
                <td className="px-3 py-1.5 text-right text-ink/60">{formatKsh(r.interest, { decimals: 0 })}</td>
                <td className="px-3 py-1.5 text-right font-bold text-ink">
                  {formatKsh(r.instalment, { decimals: 0 })}
                </td>
                <td className="px-3 py-1.5 text-right font-semibold text-navy">
                  {formatKsh(r.balance, { decimals: 0 })}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-2 text-[10.5px] text-ink/40">
        Flat-rate schedule · {annualRate}% p.a. over {months} months.
      </p>
    </div>
  );
}
