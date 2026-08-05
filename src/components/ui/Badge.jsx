const TINTS = {
  success: "bg-success-bg text-success-text",
  warning: "bg-warning-bg text-warning-text",
  danger: "bg-danger-bg text-danger-text",
  info: "bg-info-bg text-info-text",
  neutral: "bg-ink-900/5 text-ink-500",
};

const STATUS_TINT = {
  Complete: "success",
  Pending: "warning",
  Cancel: "danger",
};

export default function Badge({ children, tint = "neutral", className = "" }) {
  return (
    <span
      className={`inline-flex items-center justify-center px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap ${TINTS[tint]} ${className}`}
    >
      {children}
    </span>
  );
}

export function StatusBadge({ status, className = "" }) {
  return (
    <Badge tint={STATUS_TINT[status] || "neutral"} className={className}>
      {status}
    </Badge>
  );
}
