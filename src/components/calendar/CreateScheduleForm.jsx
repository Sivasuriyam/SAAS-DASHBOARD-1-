import { useState } from "react";
import { TextField, SelectField, TextAreaField } from "../ui/FormField";
import Button from "../ui/Button";

const COLORS = [
  { label: "Blue", value: "bg-info" },
  { label: "Purple", value: "bg-primary" },
  { label: "Pink", value: "bg-pink-500" },
  { label: "Orange", value: "bg-accentOrange" },
];

export default function CreateScheduleForm({ defaultDay, onSubmit, onCancel }) {
  const [form, setForm] = useState({
    title: "",
    day: defaultDay || 1,
    color: "bg-primary",
    notes: "",
  });

  const update = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(form);
  };

  return (
    <form onSubmit={handleSubmit}>
      <TextField label="Event Title" placeholder="Team Sync" value={form.title} onChange={update("title")} required />
      <TextField
        label="Day of Month"
        type="number"
        min={1}
        max={31}
        value={form.day}
        onChange={update("day")}
        required
      />
      <SelectField
        label="Color Tag"
        options={COLORS.map((c) => c.label)}
        onChange={(e) => setForm((f) => ({ ...f, color: COLORS.find((c) => c.label === e.target.value).value }))}
      />
      <TextAreaField label="Notes" placeholder="Add details about this event" value={form.notes} onChange={update("notes")} />
      <div className="flex gap-3 mt-6">
        <Button type="button" variant="outline" className="flex-1" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" className="flex-1">
          Create Schedule
        </Button>
      </div>
    </form>
  );
}
