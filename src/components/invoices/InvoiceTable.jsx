import { Star, Mail, Trash2, ChevronDown } from "lucide-react";
import Checkbox from "../ui/Checkbox";
import Avatar from "../ui/Avatar";
import { StatusBadge } from "../ui/Badge";
import RowMenu from "../ui/RowMenu";

const COLUMNS = ["Invoice Id", "Name", "Email", "Date", "Status"];

export default function InvoiceTable({
  invoices,
  selected,
  onToggleSelect,
  onToggleSelectAll,
  onToggleStar,
  onDelete,
}) {
  const allSelected = invoices.length > 0 && invoices.every((i) => selected.has(i.id));

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm min-w-[760px]">
        <thead>
          <tr className="text-left text-ink-500 text-sm">
            <th className="pb-4 pl-1 w-10">
              <Checkbox checked={allSelected} onChange={onToggleSelectAll} />
            </th>
            {COLUMNS.map((c) => (
              <th key={c} className="pb-4 font-medium pr-4">
                <span className="inline-flex items-center gap-1">
                  {c} <ChevronDown size={13} className="text-ink-300" />
                </span>
              </th>
            ))}
            <th className="pb-4 w-20 text-right pr-1">
              <button
                className="text-ink-400 hover:text-danger-text transition-colors"
                aria-label="Delete selected"
                onClick={onDelete}
              >
                <Trash2 size={17} />
              </button>
            </th>
          </tr>
        </thead>
        <tbody>
          {invoices.map((inv) => {
            const isSelected = selected.has(inv.id);
            return (
              <tr
                key={inv.id}
                className={`rounded-2xl transition-colors ${isSelected ? "bg-primary-50/60" : "hover:bg-surface"}`}
              >
                <td className="py-3 pl-1 rounded-l-2xl">
                  <Checkbox checked={isSelected} onChange={() => onToggleSelect(inv.id)} />
                </td>
                <td className="py-3 pr-4 font-semibold text-ink-900">{inv.id}</td>
                <td className="py-3 pr-4">
                  <div className="flex items-center gap-2.5">
                    <Avatar src={inv.avatar} name={inv.name} size={32} />
                    <span className="font-medium text-ink-900 whitespace-nowrap">{inv.name}</span>
                  </div>
                </td>
                <td className="py-3 pr-4 text-ink-500">
                  <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
                    <Mail size={13} className="text-success-text" />
                    {inv.email}
                  </span>
                </td>
                <td className="py-3 pr-4 text-ink-500 whitespace-nowrap">{inv.date}</td>
                <td className="py-3 pr-4">
                  <StatusBadge status={inv.status} />
                </td>
                <td className="py-3 pr-1 rounded-r-2xl">
                  <div className="flex items-center justify-end gap-1">
                    <button
                      onClick={() => onToggleStar(inv.id)}
                      aria-label="Toggle favorite"
                      className="p-1.5"
                    >
                      <Star
                        size={17}
                        className={inv.starred ? "text-accentYellow fill-accentYellow" : "text-ink-300"}
                      />
                    </button>
                    <RowMenu onDelete={() => onDelete([inv.id])} />
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
      {invoices.length === 0 && (
        <div className="text-center py-16 text-ink-400 text-sm">
          No invoices match your search.
        </div>
      )}
    </div>
  );
}
