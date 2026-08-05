import { ChevronDown } from "lucide-react";
import Avatar from "../ui/Avatar";
import Badge from "../ui/Badge";
import RowMenu from "../ui/RowMenu";

export default function CustomerTable({ customers, activeId, onSelect, onDelete }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm min-w-[640px]">
        <thead>
          <tr className="text-left text-ink-500">
            {["Name", "Email", "Phone number", "Gender"].map((c) => (
              <th key={c} className="pb-4 font-medium pr-4">
                <span className="inline-flex items-center gap-1">
                  {c} <ChevronDown size={13} className="text-ink-300" />
                </span>
              </th>
            ))}
            <th className="pb-4 w-10" />
          </tr>
        </thead>
        <tbody>
          {customers.map((c) => (
            <tr
              key={c.id}
              onClick={() => onSelect(c.id)}
              className={`cursor-pointer transition-colors ${
                activeId === c.id ? "bg-primary-50/60" : "hover:bg-surface"
              }`}
            >
              <td className="py-3 pr-4 rounded-l-2xl">
                <div className="flex items-center gap-2.5">
                  <Avatar src={c.avatar} name={c.name} size={32} />
                  <span className="font-medium text-ink-900 whitespace-nowrap">{c.name}</span>
                </div>
              </td>
              <td className="py-3 pr-4 text-ink-500 whitespace-nowrap">{c.email}</td>
              <td className="py-3 pr-4 text-ink-500 whitespace-nowrap">{c.phone}</td>
              <td className="py-3 pr-4">
                <Badge tint={c.gender === "Female" ? "danger" : "info"}>{c.gender}</Badge>
              </td>
              <td className="py-3 rounded-r-2xl" onClick={(e) => e.stopPropagation()}>
                <RowMenu onDelete={() => onDelete(c.id)} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {customers.length === 0 && (
        <div className="text-center py-16 text-ink-400 text-sm">No customers match your search.</div>
      )}
    </div>
  );
}
