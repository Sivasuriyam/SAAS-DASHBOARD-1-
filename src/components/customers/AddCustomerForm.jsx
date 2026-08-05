import { useState } from "react";
import { Camera } from "lucide-react";
import { TextField, SelectField } from "../ui/FormField";
import Button from "../ui/Button";

export default function AddCustomerForm({ onSubmit, onCancel }) {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    gender: "Male",
  });

  const update = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(form);
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="flex justify-center mb-6">
        <button
          type="button"
          className="w-24 h-24 rounded-full bg-surface border-2 border-dashed border-ink-300 flex items-center justify-center text-ink-400 hover:border-primary hover:text-primary transition-colors"
          aria-label="Upload photo"
        >
          <Camera size={26} />
        </button>
      </div>
      <TextField label="First Name" placeholder="John" value={form.firstName} onChange={update("firstName")} required />
      <TextField label="Last Name" placeholder="Deo" value={form.lastName} onChange={update("lastName")} required />
      <TextField label="Email" type="email" placeholder="Example@gmail.com" value={form.email} onChange={update("email")} required />
      <TextField label="Phone Number" placeholder="33757005467" value={form.phone} onChange={update("phone")} required />
      <SelectField label="Gender" options={["Male", "Female"]} value={form.gender} onChange={update("gender")} />
      <div className="flex gap-3 mt-6">
        <Button type="button" variant="outline" className="flex-1" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" className="flex-1">
          Add Customer
        </Button>
      </div>
    </form>
  );
}
