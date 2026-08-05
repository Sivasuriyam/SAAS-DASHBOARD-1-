const VARIANTS = {
  primary:
    "bg-primary text-white hover:bg-primary-600 active:bg-primary-700 shadow-soft",
  secondary:
    "bg-primary-50 text-primary hover:bg-primary-100",
  outline:
    "bg-transparent text-ink-700 border border-surface-border hover:bg-ink-900/5",
  ghost: "bg-transparent text-ink-500 hover:bg-ink-900/5",
  danger: "bg-danger-bg text-danger-text hover:bg-danger/20",
};

const SIZES = {
  sm: "text-xs px-3 py-1.5 gap-1.5",
  md: "text-sm px-4 py-2.5 gap-2",
  lg: "text-sm px-6 py-3 gap-2",
};

export default function Button({
  children,
  variant = "primary",
  size = "md",
  className = "",
  icon: Icon,
  ...rest
}) {
  return (
    <button
      className={`inline-flex items-center justify-center rounded-xl font-semibold transition-colors duration-150 disabled:opacity-50 disabled:cursor-not-allowed ${VARIANTS[variant]} ${SIZES[size]} ${className}`}
      {...rest}
    >
      {Icon && <Icon size={16} />}
      {children}
    </button>
  );
}
