import { useMemo, useState } from "react";
import { Plus } from "lucide-react";
import Topbar from "../components/layout/Topbar";
import Card from "../components/ui/Card";
import Button from "../components/ui/Button";
import SearchInput from "../components/ui/SearchInput";
import Drawer from "../components/ui/Drawer";
import InvoiceTable from "../components/invoices/InvoiceTable";
import CreateInvoiceForm from "../components/invoices/CreateInvoiceForm";
import { useMobileMenu } from "../context/MobileMenuContext";
import { invoices as initialInvoices } from "../data/mockData";

export default function Invoices() {
  const { openMobile } = useMobileMenu();
  const [invoices, setInvoices] = useState(initialInvoices);
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(new Set());
  const [drawerOpen, setDrawerOpen] = useState(false);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return invoices;
    return invoices.filter(
      (i) =>
        i.name.toLowerCase().includes(q) ||
        i.email.toLowerCase().includes(q) ||
        i.id.toLowerCase().includes(q)
    );
  }, [invoices, query]);

  const toggleSelect = (id) =>
    setSelected((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });

  const toggleSelectAll = () =>
    setSelected((prev) =>
      filtered.every((i) => prev.has(i.id)) ? new Set() : new Set(filtered.map((i) => i.id))
    );

  const toggleStar = (id) =>
    setInvoices((prev) => prev.map((i) => (i.id === id ? { ...i, starred: !i.starred } : i)));

  const deleteInvoices = (ids) => {
    const idSet = new Set(ids && ids.length ? ids : selected);
    setInvoices((prev) => prev.filter((i) => !idSet.has(i.id)));
    setSelected(new Set());
  };

  const handleCreate = (form) => {
    const newInvoice = {
      id: `#${Math.floor(870000 + Math.random() * 9000)}`,
      name: form.name,
      email: form.email,
      date: new Date().toLocaleDateString("en-US", { day: "2-digit", month: "short", year: "numeric" }),
      status: form.status,
      starred: false,
      avatar: `https://i.pravatar.cc/150?u=${encodeURIComponent(form.name)}`,
    };
    setInvoices((prev) => [newInvoice, ...prev]);
    setDrawerOpen(false);
  };

  return (
    <div className="max-w-7xl mx-auto">
      <Topbar
        title="Invoice List"
        onOpenMobile={openMobile}
        actions={
          <>
            <SearchInput value={query} onChange={setQuery} placeholder="Search invoices" className="flex-1 sm:flex-none sm:w-56" />
            <Button icon={Plus} onClick={() => setDrawerOpen(true)}>
              Add New
            </Button>
          </>
        }
      />

      <Card>
        <InvoiceTable
          invoices={filtered}
          selected={selected}
          onToggleSelect={toggleSelect}
          onToggleSelectAll={toggleSelectAll}
          onToggleStar={toggleStar}
          onDelete={deleteInvoices}
        />
      </Card>

      <Drawer open={drawerOpen} onClose={() => setDrawerOpen(false)} title="Create Invoice">
        <CreateInvoiceForm onSubmit={handleCreate} onCancel={() => setDrawerOpen(false)} />
      </Drawer>
    </div>
  );
}
