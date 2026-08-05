export function TextField({ label, className = "", ...rest }) {
  return (
    <label className={`block mb-4 ${className}`}>
      <span className="block text-sm font-medium text-ink-700 mb-1.5">{label}</span>
      <input
        className="w-full bg-surface rounded-xl px-4 py-3 text-sm text-ink-900 placeholder:text-ink-400 border border-transparent focus:border-primary focus:bg-white outline-none transition-colors"
        {...rest}
      />
    </label>
  );
}

export function SelectField({ label, options = [], className = "", ...rest }) {
  return (
    <label className={`block mb-4 ${className}`}>
      <span className="block text-sm font-medium text-ink-700 mb-1.5">{label}</span>
      <select
        className="w-full bg-surface rounded-xl px-4 py-3 text-sm text-ink-900 border border-transparent focus:border-primary focus:bg-white outline-none transition-colors appearance-none"
        {...rest}
      >
        {options.map((opt) => (
          <option key={opt} value={opt}>
            {opt}
          </option>
        ))}
      </select>
    </label>
  );
}

export function TextAreaField({ label, className = "", ...rest }) {
  return (
    <label className={`block mb-4 ${className}`}>
      <span className="block text-sm font-medium text-ink-700 mb-1.5">{label}</span>
      <textarea
        rows={4}
        className="w-full bg-surface rounded-xl px-4 py-3 text-sm text-ink-900 placeholder:text-ink-400 border border-transparent focus:border-primary focus:bg-white outline-none transition-colors resize-none"
        {...rest}
      />
    </label>
  );
}
