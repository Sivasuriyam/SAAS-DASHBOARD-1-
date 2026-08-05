import { useState } from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import { MobileMenuContext } from "../../context/MobileMenuContext";

export default function DashboardLayout() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-surface">
      <Sidebar mobileOpen={mobileOpen} onCloseMobile={() => setMobileOpen(false)} />
      <main className="flex-1 min-w-0 px-4 py-5 sm:px-8 sm:py-8">
        <MobileMenuContext.Provider value={{ openMobile: () => setMobileOpen(true) }}>
          <Outlet />
        </MobileMenuContext.Provider>
      </main>
    </div>
  );
}
