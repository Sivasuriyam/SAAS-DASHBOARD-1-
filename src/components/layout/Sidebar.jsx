import { NavLink, Link } from "react-router-dom";
import {
  LayoutGrid,
  BarChart2,
  CreditCard,
  Users,
  Calendar,
  MessageSquare,
  Bell,
  Settings,
  Waves,
  X,
  LogOut,
} from "lucide-react";
import Avatar from "../ui/Avatar";
import { currentUser } from "../../data/mockData";

const NAV_ITEMS = [
  { to: "/", label: "Dashboard", icon: LayoutGrid, end: true },
  { to: "/analytics", label: "Analytics", icon: BarChart2 },
  { to: "/invoices", label: "Invoice", icon: CreditCard },
  { to: "/customers", label: "Customers", icon: Users },
  { to: "/calendar", label: "Calendar", icon: Calendar },
  { to: "/messages", label: "Messages", icon: MessageSquare, badge: 49 },
  { to: "/notifications", label: "Notification", icon: Bell },
  { to: "/settings", label: "Settings", icon: Settings },
];

export default function Sidebar({ mobileOpen, onCloseMobile }) {
  return (
    <>
      {/* Mobile scrim */}
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-ink-900/40 z-40 lg:hidden"
          onClick={onCloseMobile}
        />
      )}

      <aside
        className={`fixed lg:sticky top-0 left-0 h-screen z-50 lg:z-0 bg-surface-card border-r border-surface-border
        flex flex-col w-[248px] shrink-0 transition-transform duration-300
        ${mobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}`}
      >
        <div className="flex items-center justify-between px-6 pt-6 pb-2">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-full bg-primary flex items-center justify-center">
              <Waves size={18} className="text-white" strokeWidth={2.5} />
            </div>
            <span className="text-xl font-extrabold text-ink-900 tracking-tight">Base</span>
          </div>
          <button
            className="lg:hidden text-ink-400 hover:text-ink-700"
            onClick={onCloseMobile}
            aria-label="Close navigation"
          >
            <X size={20} />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto scrollbar-none px-4 mt-4 space-y-1">
          {NAV_ITEMS.map(({ to, label, icon: Icon, end, badge }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              onClick={onCloseMobile}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors group ${
                  isActive
                    ? "bg-primary-50 text-primary"
                    : "text-ink-500 hover:bg-ink-900/5 hover:text-ink-700"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <Icon
                    size={19}
                    strokeWidth={isActive ? 2.4 : 2}
                    className={isActive ? "text-primary" : "text-ink-400 group-hover:text-ink-600"}
                  />
                  <span className="flex-1">{label}</span>
                  {badge && (
                    <span className="text-[11px] font-semibold text-danger-text bg-danger-bg px-1.5 py-0.5 rounded-md">
                      {badge}
                    </span>
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="px-4 pb-4">
          <div className="rounded-2xl bg-gradient-to-b from-primary-50 to-white p-4 text-center relative overflow-hidden border border-primary-100">
            <div className="mx-auto mb-3 w-16 h-16 rounded-full bg-primary-100 flex items-center justify-center">
              <div className="w-0 h-0 border-l-[14px] border-l-transparent border-r-[14px] border-r-transparent border-b-[22px] border-b-primary-300" />
            </div>
            <p className="text-xs text-ink-500 mb-3 leading-snug">
              Unlock all features and get unlimited access to your team
            </p>
            <button className="w-full bg-primary text-white text-sm font-semibold rounded-xl py-2.5 hover:bg-primary-600 transition-colors">
              Upgrade Now
            </button>
          </div>
        </div>

        <div className="flex items-center gap-3 px-6 py-4 border-t border-surface-border">
          <Avatar src={currentUser.avatar} name={currentUser.name} size={38} />
          <div className="min-w-0 flex-1">
            <p className="text-sm font-semibold text-ink-900 truncate">{currentUser.name}</p>
            <p className="text-xs text-ink-400">{currentUser.role}</p>
          </div>
          <Link
            to="/login"
            aria-label="Log out"
            title="Log out"
            className="text-ink-400 hover:text-danger-text transition-colors shrink-0"
          >
            <LogOut size={17} />
          </Link>
        </div>
      </aside>
    </>
  );
}
