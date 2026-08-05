import { useState } from "react";
import { Send } from "lucide-react";
import Topbar from "../components/layout/Topbar";
import Card from "../components/ui/Card";
import Avatar from "../components/ui/Avatar";
import { useMobileMenu } from "../context/MobileMenuContext";
import { messages as initialMessages, scheduleContacts } from "../data/mockData";

export default function Messages() {
  const { openMobile } = useMobileMenu();
  const [threads, setThreads] = useState(initialMessages);
  const [activeId, setActiveId] = useState(initialMessages[0]?.id);
  const [draft, setDraft] = useState("");

  const active = threads.find((t) => t.id === activeId);
  const contact = scheduleContacts.find((c) => c.name === active?.name) || scheduleContacts[0];

  const openThread = (id) => {
    setActiveId(id);
    setThreads((prev) => prev.map((t) => (t.id === id ? { ...t, unread: 0 } : t)));
  };

  const sendMessage = (e) => {
    e.preventDefault();
    if (!draft.trim()) return;
    setThreads((prev) =>
      prev.map((t) => (t.id === activeId ? { ...t, preview: draft, time: "Just now" } : t))
    );
    setDraft("");
  };

  return (
    <div className="max-w-7xl mx-auto">
      <Topbar title="Messages" onOpenMobile={openMobile} />

      <Card padded={false} className="grid grid-cols-1 md:grid-cols-[300px_1fr] overflow-hidden min-h-[520px]">
        <div className="border-b md:border-b-0 md:border-r border-surface-border">
          {threads.map((t) => (
            <button
              key={t.id}
              onClick={() => openThread(t.id)}
              className={`w-full flex items-center gap-3 px-5 py-4 text-left border-b border-surface-border transition-colors ${
                activeId === t.id ? "bg-primary-50/60" : "hover:bg-surface"
              }`}
            >
              <Avatar name={t.name} size={40} />
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold text-ink-900 truncate">{t.name}</p>
                <p className="text-xs text-ink-400 truncate">{t.preview}</p>
              </div>
              <div className="flex flex-col items-end gap-1 shrink-0">
                <span className="text-[11px] text-ink-400">{t.time}</span>
                {t.unread > 0 && (
                  <span className="text-[10px] font-bold text-white bg-primary rounded-full w-4 h-4 flex items-center justify-center">
                    {t.unread}
                  </span>
                )}
              </div>
            </button>
          ))}
        </div>

        <div className="flex flex-col">
          {active ? (
            <>
              <div className="flex items-center gap-3 px-5 py-4 border-b border-surface-border">
                <Avatar name={active.name} size={38} />
                <p className="text-sm font-semibold text-ink-900">{active.name}</p>
              </div>
              <div className="flex-1 px-5 py-6 space-y-3 overflow-y-auto">
                <div className="max-w-xs bg-surface rounded-2xl rounded-tl-sm px-4 py-2.5 text-sm text-ink-700">
                  {active.preview}
                </div>
              </div>
              <form onSubmit={sendMessage} className="flex items-center gap-3 px-5 py-4 border-t border-surface-border">
                <input
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  placeholder="Type a message"
                  className="flex-1 bg-surface rounded-xl px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-primary-200"
                />
                <button
                  type="submit"
                  className="w-10 h-10 rounded-xl bg-primary text-white flex items-center justify-center hover:bg-primary-600 transition-colors shrink-0"
                  aria-label="Send message"
                >
                  <Send size={16} />
                </button>
              </form>
            </>
          ) : (
            <div className="flex-1 flex items-center justify-center text-ink-400 text-sm">
              Select a conversation
            </div>
          )}
        </div>
      </Card>
    </div>
  );
}
