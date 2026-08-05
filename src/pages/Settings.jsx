import { useState } from "react";
import Topbar from "../components/layout/Topbar";
import Card, { CardHeader } from "../components/ui/Card";
import Button from "../components/ui/Button";
import Avatar from "../components/ui/Avatar";
import { TextField, SelectField } from "../components/ui/FormField";
import { useMobileMenu } from "../context/MobileMenuContext";
import { currentUser } from "../data/mockData";

const TABS = ["Profile", "Notifications", "Security"];

export default function Settings() {
  const { openMobile } = useMobileMenu();
  const [tab, setTab] = useState("Profile");
  const [saved, setSaved] = useState(false);
  const [form, setForm] = useState({ name: currentUser.name, email: "easin@example.com", role: "Free Account" });

  const update = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const handleSave = (e) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div className="max-w-3xl mx-auto">
      <Topbar title="Settings" onOpenMobile={openMobile} />

      <div className="flex gap-2 mb-6 border-b border-surface-border">
        {TABS.map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`px-4 py-2.5 text-sm font-semibold border-b-2 -mb-px transition-colors ${
              tab === t ? "border-primary text-primary" : "border-transparent text-ink-400 hover:text-ink-700"
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      {tab === "Profile" && (
        <Card>
          <CardHeader title="Profile Information" subtitle="Update your personal details" />
          <form onSubmit={handleSave}>
            <div className="flex items-center gap-4 mb-6">
              <Avatar src={currentUser.avatar} name={currentUser.name} size={64} />
              <Button type="button" variant="outline" size="sm">
                Change Photo
              </Button>
            </div>
            <TextField label="Full Name" value={form.name} onChange={update("name")} />
            <TextField label="Email Address" type="email" value={form.email} onChange={update("email")} />
            <SelectField label="Plan" options={["Free Account", "Pro Account", "Business Account"]} value={form.role} onChange={update("role")} />
            <div className="flex items-center gap-3 mt-2">
              <Button type="submit">Save Changes</Button>
              {saved && <span className="text-sm text-success-text font-medium">Saved!</span>}
            </div>
          </form>
        </Card>
      )}

      {tab === "Notifications" && (
        <Card>
          <CardHeader title="Notification Preferences" />
          <div className="space-y-4">
            {["Email notifications", "Push notifications", "Weekly summary"].map((label) => (
              <ToggleRow key={label} label={label} />
            ))}
          </div>
        </Card>
      )}

      {tab === "Security" && (
        <Card>
          <CardHeader title="Password" subtitle="Update your password regularly to keep your account secure" />
          <TextField label="Current Password" type="password" placeholder="••••••••" />
          <TextField label="New Password" type="password" placeholder="••••••••" />
          <Button type="button">Update Password</Button>
        </Card>
      )}
    </div>
  );
}

function ToggleRow({ label }) {
  const [on, setOn] = useState(true);
  return (
    <div className="flex items-center justify-between">
      <span className="text-sm text-ink-700">{label}</span>
      <button
        onClick={() => setOn((v) => !v)}
        className={`w-11 h-6 rounded-full flex items-center px-0.5 transition-colors ${on ? "bg-primary justify-end" : "bg-ink-300 justify-start"}`}
        aria-pressed={on}
      >
        <span className="w-5 h-5 rounded-full bg-white shadow" />
      </button>
    </div>
  );
}
