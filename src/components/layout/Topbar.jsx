import { Menu } from "lucide-react";

export default function Topbar({ title, onOpenMobile, actions }) {
  return (
    <header className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6 sm:mb-8">
      <div className="flex items-center gap-3">
        <button
          className="lg:hidden w-10 h-10 rounded-xl bg-surface-card border border-surface-border flex items-center justify-center text-ink-700 shrink-0"
          onClick={onOpenMobile}
          aria-label="Open navigation"
        >
          <Menu size={19} />
        </button>
        <h1 className="text-xl sm:text-2xl font-extrabold text-ink-900 tracking-tight whitespace-nowrap">{title}</h1>
      </div>
      {actions && (
        <div className="flex items-center gap-3 flex-wrap sm:justify-end w-full sm:w-auto">{actions}</div>
      )}
    </header>
  );
}
