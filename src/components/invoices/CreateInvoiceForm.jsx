import { useState } from "react";
import { TextField, SelectField } from "../ui/FormField";
import Button from "../ui/Button";

export default function CreateInvoiceForm({ onSubmit, onCancel }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    price: "",
    status: "Pending",
  });

  const update = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(form);
  };

  return (
    <form onSubmit={handleSubmit}>
      <TextField
        label="Customer Name"
        placeholder="Arrora gaur"
        value={form.name}
        onChange={update("name")}
        required
      />
      <TextField
        label="Email"
        type="email"
        placeholder="example@gmail.com"
        value={form.email}
        onChange={update("email")}
        required
      />
      <TextField
        label="Amount"
        type="number"
        placeholder="178"
        value={form.price}
        onChange={update("price")}
        required
      />
      <SelectField
        label="Status"
        options={["Pending", "Complete", "Cancel"]}
        value={form.status}
        onChange={update("status")}
      />
      <div className="flex gap-3 mt-6">
        <Button type="button" variant="outline" className="flex-1" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" className="flex-1">
          Create Invoice
        </Button>
      </div>
    </form>
  );
}
