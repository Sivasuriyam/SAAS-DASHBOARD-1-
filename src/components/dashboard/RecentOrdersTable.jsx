import { MoreHorizontal, Camera, Shirt, Droplet, Sparkles, Mouse } from "lucide-react";
import { CardHeader } from "../ui/Card";
import IconTile from "../ui/IconTile";

const ICONS = { "Camera Lens": Camera, "Black Sleep Dress": Shirt, "Argan Oil": Droplet, "EAU DE Parfum": Sparkles, "Wireless Mouse": Mouse };

export default function RecentOrdersTable({ orders }) {
  return (
    <div>
      <CardHeader
        title="Recent Orders"
        action={
          <button className="text-ink-400 hover:text-ink-700" aria-label="More options">
            <MoreHorizontal size={18} />
          </button>
        }
      />
      <div className="overflow-x-auto -mx-1">
        <table className="w-full text-sm min-w-[560px]">
          <thead>
            <tr className="text-left text-ink-400 text-xs">
              <th className="font-medium pb-3 px-1">Tracking no</th>
              <th className="font-medium pb-3 px-1">Product Name</th>
              <th className="font-medium pb-3 px-1">Price</th>
              <th className="font-medium pb-3 px-1">Total Order</th>
              <th className="font-medium pb-3 px-1 text-right">Total Amount</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((o) => {
              const Icon = ICONS[o.product] || Camera;
              return (
                <tr key={o.id} className="border-t border-surface-border">
                  <td className="py-3 px-1 text-ink-500">{o.id}</td>
                  <td className="py-3 px-1">
                    <div className="flex items-center gap-3">
                      <IconTile icon={Icon} tint={o.tint} size={34} rounded="rounded-lg" />
                      <span className="font-medium text-ink-900 whitespace-nowrap">{o.product}</span>
                    </div>
                  </td>
                  <td className="py-3 px-1 text-ink-700">${o.price}</td>
                  <td className="py-3 px-1">
                    <span className="bg-info-bg text-info-text font-semibold px-2.5 py-1 rounded-lg text-xs">
                      {o.orders}
                    </span>
                  </td>
                  <td className="py-3 px-1 text-right font-semibold text-ink-900">
                    ${o.total.toLocaleString()}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
