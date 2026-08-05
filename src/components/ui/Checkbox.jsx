import { Check } from "lucide-react";

export default function Checkbox({ checked, onChange, className = "" }) {
  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={checked}
      onClick={() => onChange?.(!checked)}
      className={`w-5 h-5 rounded-md flex items-center justify-center border transition-colors shrink-0 ${
        checked
          ? "bg-primary border-primary"
          : "bg-white border-ink-300 hover:border-primary"
      } ${className}`}
    >
      {checked && <Check size={13} strokeWidth={3} className="text-white" />}
    </button>
  );
}
