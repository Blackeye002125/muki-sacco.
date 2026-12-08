import { UploadCloud, CheckCircle2 } from 'lucide-react';

/** Text / tel / email / date input with label + error. */
export function Input({ label, error, hint, className = '', ...props }) {
  return (
    <label className="block">
      {label && <span className="m-label">{label}</span>}
      <input className={`m-input ${error ? 'border-danger' : ''} ${className}`} {...props} />
      {error ? (
        <span className="mt-1 block text-[11px] font-medium text-danger">{error}</span>
      ) : (
        hint && <span className="mt-1 block text-[11px] text-ink/45">{hint}</span>
      )}
    </label>
  );
}

/** Select with the same styling as Input. */
export function Select({ label, error, options = [], className = '', ...props }) {
  return (
    <label className="block">
      {label && <span className="m-label">{label}</span>}
      <select className={`m-input appearance-none ${error ? 'border-danger' : ''} ${className}`} {...props}>
        <option value="">Select…</option>
        {options.map((o) => (
          <option key={o.value ?? o} value={o.value ?? o}>
            {o.label ?? o}
          </option>
        ))}
      </select>
      {error && <span className="mt-1 block text-[11px] font-medium text-danger">{error}</span>}
    </label>
  );
}

/**
 * KYC document upload tile.
 * `onFile` receives the File object — POST it to your backend as multipart/form-data.
 */
export function FileUpload({ label, hint, onFile, file, accept = 'image/*,application/pdf' }) {
  return (
    <div>
      <span className="m-label">{label}</span>
      <label
        className={`flex cursor-pointer items-center gap-3 rounded-xl border border-dashed px-3.5 py-3 transition
          ${
            file
              ? 'border-success/50 bg-success/5'
              : 'border-navy-200 bg-ice/60 hover:border-brand hover:bg-brand-50/60'
          }`}
      >
        <span
          className={`grid h-9 w-9 shrink-0 place-items-center rounded-lg ${
            file ? 'bg-success/15 text-success' : 'bg-white text-brand ring-1 ring-navy-100'
          }`}
        >
          {file ? <CheckCircle2 className="h-5 w-5" /> : <UploadCloud className="h-5 w-5" />}
        </span>
        <span className="min-w-0">
          <span className="block truncate text-[13px] font-semibold text-ink">
            {file ? file.name : 'Tap to upload'}
          </span>
          <span className="block text-[11px] text-ink/45">{hint || 'JPG, PNG or PDF · max 5MB'}</span>
        </span>
        <input
          type="file"
          accept={accept}
          className="hidden"
          onChange={(e) => e.target.files?.[0] && onFile?.(e.target.files[0])}
        />
      </label>
    </div>
  );
}

/** Radio-style selectable card, used for account type + loan product pickers. */
export function OptionCard({ active, title, description, icon: Icon, onClick, badge }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`w-full rounded-xl border p-3.5 text-left transition ${
        active
          ? 'border-brand bg-brand-50/70 ring-2 ring-brand/20'
          : 'border-navy-100 bg-white hover:border-brand/50'
      }`}
    >
      <div className="flex items-start gap-3">
        {Icon && (
          <span
            className={`grid h-9 w-9 shrink-0 place-items-center rounded-lg ${
              active ? 'bg-brand text-white' : 'bg-ice text-navy'
            }`}
          >
            <Icon className="h-[18px] w-[18px]" strokeWidth={2.2} />
          </span>
        )}
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <span className="text-[13.5px] font-bold text-ink">{title}</span>
            {badge}
          </div>
          {description && <p className="mt-0.5 text-[11.5px] leading-snug text-ink/55">{description}</p>}
        </div>
        <span
          className={`mt-1 grid h-4 w-4 shrink-0 place-items-center rounded-full border-2 ${
            active ? 'border-brand bg-brand' : 'border-navy-200'
          }`}
        >
          {active && <span className="h-1.5 w-1.5 rounded-full bg-white" />}
        </span>
      </div>
    </button>
  );
}
