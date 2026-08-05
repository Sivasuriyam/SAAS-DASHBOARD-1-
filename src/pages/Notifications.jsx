import { useState } from "react";
import { Bell, Check } from "lucide-react";
import Topbar from "../components/layout/Topbar";
import Card from "../components/ui/Card";
import Button from "../components/ui/Button";
import IconTile from "../components/ui/IconTile";
import { useMobileMenu } from "../context/MobileMenuContext";
import { notifications as initial } from "../data/mockData";

export default function Notifications() {
  const { openMobile } = useMobileMenu();
  const [items, setItems] = useState(initial);

  const unreadCount = items.filter((n) => n.unread).length;

  const markAllRead = () => setItems((prev) => prev.map((n) => ({ ...n, unread: false })));
  const markRead = (id) =>
    setItems((prev) => prev.map((n) => (n.id === id ? { ...n, unread: false } : n)));

  return (
    <div className="max-w-3xl mx-auto">
      <Topbar
        title="Notification"
        onOpenMobile={openMobile}
        actions={
          unreadCount > 0 && (
            <Button variant="outline" size="sm" icon={Check} onClick={markAllRead}>
              Mark all as read
            </Button>
          )
        }
      />

      <Card padded={false} className="divide-y divide-surface-border">
        {items.map((n) => (
          <button
            key={n.id}
            onClick={() => markRead(n.id)}
            className={`w-full flex items-start gap-4 px-5 py-4 text-left transition-colors ${
              n.unread ? "bg-primary-50/40" : "hover:bg-surface"
            }`}
          >
            <IconTile icon={Bell} tint="info" size={40} rounded="rounded-xl" />
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <p className="text-sm font-semibold text-ink-900">{n.title}</p>
                {n.unread && <span className="w-2 h-2 rounded-full bg-primary shrink-0" />}
              </div>
              <p className="text-sm text-ink-500 mt-0.5">{n.detail}</p>
              <p className="text-xs text-ink-400 mt-1">{n.time}</p>
            </div>
          </button>
        ))}
      </Card>
    </div>
  );
}
