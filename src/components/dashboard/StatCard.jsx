import { Heart, Wallet, ShoppingBag, Briefcase } from "lucide-react";
import Card from "../ui/Card";
import IconTile from "../ui/IconTile";

const ICONS = { Heart, Wallet, Bag: ShoppingBag, Briefcase };

export default function StatCard({ label, value, icon, tint }) {
  const Icon = ICONS[icon] || Heart;
  return (
    <Card className="flex items-center gap-4">
      <IconTile icon={Icon} tint={tint} size={52} />
      <div>
        <p className="text-lg font-extrabold text-ink-900 leading-tight">{value}</p>
        <p className="text-xs text-ink-400 mt-0.5">{label}</p>
      </div>
    </Card>
  );
}
