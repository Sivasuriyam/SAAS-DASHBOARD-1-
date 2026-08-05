import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";

export default function PasswordField({ label = "Password", className = "", ...rest }) {
  const [visible, setVisible] = useState(false);

  return (
    <label className={`block mb-4 ${className}`}>
      <span className="block text-sm font-medium text-ink-700 mb-1.5">{label}</span>
      <div className="relative">
        <input
          type={visible ? "text" : "password"}
          className="w-full bg-surface rounded-xl px-4 py-3 pr-11 text-sm text-ink-900 placeholder:text-ink-400 border border-transparent focus:border-primary focus:bg-white outline-none transition-colors"
          {...rest}
        />
        <button
          type="button"
          onClick={() => setVisible((v) => !v)}
          className="absolute right-3.5 top-1/2 -translate-y-1/2 text-ink-400 hover:text-ink-700 transition-colors"
          aria-label={visible ? "Hide password" : "Show password"}
        >
          {visible ? <EyeOff size={17} /> : <Eye size={17} />}
        </button>
      </div>
    </label>
  );
}
