import { MoreVertical, Pencil, Trash2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";

export default function RowMenu({ onEdit, onDelete }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const onClick = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen((o) => !o)}
        aria-label="More actions"
        className="w-8 h-8 rounded-lg flex items-center justify-center text-ink-400 hover:bg-ink-900/5 hover:text-ink-700 transition-colors"
      >
        <MoreVertical size={17} />
      </button>
      {open && (
        <div className="absolute right-0 mt-1 w-36 bg-white rounded-xl shadow-pop border border-surface-border py-1.5 z-20 animate-[fadeIn_0.12s_ease-out]">
          <button
            onClick={() => {
              onEdit?.();
              setOpen(false);
            }}
            className="w-full flex items-center gap-2 px-3.5 py-2 text-sm text-ink-700 hover:bg-primary-50 hover:text-primary transition-colors"
          >
            <Pencil size={14} /> Edit
          </button>
          <button
            onClick={() => {
              onDelete?.();
              setOpen(false);
            }}
            className="w-full flex items-center gap-2 px-3.5 py-2 text-sm text-danger-text hover:bg-danger-bg transition-colors"
          >
            <Trash2 size={14} /> Delete
          </button>
        </div>
      )}
    </div>
  );
}
