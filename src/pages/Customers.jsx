import { useMemo, useState } from "react";
import { Plus } from "lucide-react";
import Topbar from "../components/layout/Topbar";
import Card from "../components/ui/Card";
import Button from "../components/ui/Button";
import SearchInput from "../components/ui/SearchInput";
import Drawer from "../components/ui/Drawer";
import CustomerTable from "../components/customers/CustomerTable";
import CustomerProfile from "../components/customers/CustomerProfile";
import AddCustomerForm from "../components/customers/AddCustomerForm";
import { useMobileMenu } from "../context/MobileMenuContext";
import { customers as initialCustomers } from "../data/mockData";

export default function Customers() {
  const { openMobile } = useMobileMenu();
  const [customers, setCustomers] = useState(initialCustomers);
  const [query, setQuery] = useState("");
  const [activeId, setActiveId] = useState(initialCustomers[0]?.id);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return customers;
    return customers.filter(
      (c) => c.name.toLowerCase().includes(q) || c.email.toLowerCase().includes(q)
    );
  }, [customers, query]);

  const activeCustomer = customers.find((c) => c.id === activeId) || filtered[0];

  const handleDelete = (id) => {
    setCustomers((prev) => prev.filter((c) => c.id !== id));
    if (activeId === id) setActiveId(undefined);
  };

  const handleCreate = (form) => {
    const name = `${form.firstName} ${form.lastName}`.trim();
    const newCustomer = {
      id: Date.now(),
      name,
      email: form.email,
      phone: form.phone,
      gender: form.gender,
      role: "New Customer",
      address: "Not provided yet",
      avatar: `https://i.pravatar.cc/150?u=${encodeURIComponent(name)}`,
      performance: [
        { month: "Jan", value: 20 }, { month: "Feb", value: 30 }, { month: "Mar", value: 25 },
        { month: "Apr", value: 40 }, { month: "May", value: 35 }, { month: "Jun", value: 50 },
      ],
    };
    setCustomers((prev) => [newCustomer, ...prev]);
    setActiveId(newCustomer.id);
    setDrawerOpen(false);
  };

  return (
    <div className="max-w-7xl mx-auto">
      <Topbar
        title="Customer List"
        onOpenMobile={openMobile}
        actions={
          <>
            <SearchInput value={query} onChange={setQuery} placeholder="Search customers" className="flex-1 sm:flex-none sm:w-56" />
            <Button icon={Plus} onClick={() => setDrawerOpen(true)}>
              Add Customer
            </Button>
          </>
        }
      />

      <div className="grid grid-cols-1 xl:grid-cols-[1fr_320px] gap-6 items-start">
        <Card>
          <CustomerTable
            customers={filtered}
            activeId={activeCustomer?.id}
            onSelect={setActiveId}
            onDelete={handleDelete}
          />
        </Card>
        <CustomerProfile customer={activeCustomer} />
      </div>

      <Drawer open={drawerOpen} onClose={() => setDrawerOpen(false)} title="Add Customer">
        <AddCustomerForm onSubmit={handleCreate} onCancel={() => setDrawerOpen(false)} />
      </Drawer>
    </div>
  );
}
