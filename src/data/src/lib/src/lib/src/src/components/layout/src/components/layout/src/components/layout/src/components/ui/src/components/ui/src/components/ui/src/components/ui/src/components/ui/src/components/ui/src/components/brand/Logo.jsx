import { Handshake } from 'lucide-react';

/**
 * Muki Sacco wordmark + handshake mark.
 * `variant="light"` is for use on the navy sidebar / headers.
 */
export default function Logo({ variant = 'dark', size = 'md', showSubtext = true }) {
  const sizes = {
    sm: { mark: 'h-8 w-8', text: 'text-lg', sub: 'text-[8px]' },
    md: { mark: 'h-10 w-10', text: 'text-2xl', sub: 'text-[9px]' },
    lg: { mark: 'h-14 w-14', text: 'text-4xl', sub: 'text-[11px]' },
  }[size];

  const light = variant === 'light';

  return (
    <div className="flex items-center gap-2.5">
      <div
        className={`${sizes.mark} grid place-items-center rounded-xl shadow-sm ${
          light ? 'bg-white/10 ring-1 ring-white/25' : 'bg-brand'
        }`}
      >
        <Handshake
          className={`${size === 'lg' ? 'h-7 w-7' : 'h-5 w-5'} text-white`}
          strokeWidth={2.2}
        />
      </div>
      <div className="leading-none">
        <div className={`${sizes.text} font-extrabold tracking-tight ${light ? 'text-white' : 'text-brand'}`}>
          MUKI
        </div>
        {showSubtext && (
          <div
            className={`${sizes.sub} mt-1 font-semibold uppercase tracking-[0.18em] ${
              light ? 'text-white/60' : 'text-navy'
            }`}
          >
            Sacco Society Ltd
          </div>
        )}
      </div>
    </div>
  );
}
