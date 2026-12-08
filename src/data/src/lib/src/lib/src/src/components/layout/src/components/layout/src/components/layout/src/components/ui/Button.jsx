import { Loader2 } from 'lucide-react';

/**
 * Primary button component.
 * variant: primary (brand) | navy | outline | ghost | success | danger | soft
 * size: sm | md | lg
 */
export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  loading = false,
  icon: Icon,
  iconRight: IconRight,
  className = '',
  full = false,
  ...props
}) {
  const base =
    'inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition ' +
    'focus:outline-none focus-visible:ring-4 focus-visible:ring-brand/25 disabled:opacity-50 ' +
    'disabled:cursor-not-allowed active:scale-[.985]';

  const variants = {
    primary: 'bg-brand text-white hover:bg-brand-600 shadow-sm shadow-brand/25',
    navy: 'bg-navy text-white hover:bg-navy-600 shadow-sm shadow-navy/25',
    outline: 'border border-navy-100 bg-white text-navy hover:border-brand hover:text-brand',
    ghost: 'text-navy hover:bg-brand-50',
    success: 'bg-success text-white hover:brightness-95',
    danger: 'bg-danger text-white hover:brightness-95',
    soft: 'bg-brand-50 text-brand-700 hover:bg-brand-100',
  };

  const sizes = {
    sm: 'px-3 py-2 text-[13px]',
    md: 'px-4 py-2.5 text-sm',
    lg: 'px-5 py-3.5 text-[15px]',
  };

  return (
    <button
      className={`${base} ${variants[variant]} ${sizes[size]} ${full ? 'w-full' : ''} ${className}`}
      disabled={loading || props.disabled}
      {...props}
    >
      {loading ? (
        <Loader2 className="h-4 w-4 animate-spin" />
      ) : (
        Icon && <Icon className="h-4 w-4" strokeWidth={2.2} />
      )}
      {children}
      {IconRight && !loading && <IconRight className="h-4 w-4" strokeWidth={2.2} />}
    </button>
  );
}
