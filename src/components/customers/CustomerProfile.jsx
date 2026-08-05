import { Mail, Phone, MapPin } from "lucide-react";
import Avatar from "../ui/Avatar";
import Card, { CardHeader } from "../ui/Card";
import DonutChart from "../charts/DonutChart";
import MiniBarChart from "../charts/MiniBarChart";

export default function CustomerProfile({ customer }) {
  if (!customer) {
    return (
      <Card className="flex items-center justify-center text-ink-400 text-sm h-full min-h-[300px]">
        Select a customer to view their profile
      </Card>
    );
  }

  return (
    <div className="space-y-5">
      <Card className="text-center">
        <Avatar src={customer.avatar} name={customer.name} size={88} className="mx-auto mb-3" />
        <h3 className="text-lg font-bold text-ink-900">{customer.name}</h3>
        <p className="text-sm text-ink-400">{customer.role}</p>
      </Card>

      <Card>
        <CardHeader title="Contact Info" />
        <div className="space-y-3 text-sm">
          <div className="flex items-center gap-3 text-ink-700">
            <Mail size={16} className="text-ink-400 shrink-0" />
            <span className="truncate">{customer.email}</span>
          </div>
          <div className="flex items-center gap-3 text-ink-700">
            <Phone size={16} className="text-ink-400 shrink-0" />
            {customer.phone}
          </div>
          <div className="flex items-center gap-3 text-ink-700">
            <MapPin size={16} className="text-ink-400 shrink-0" />
            {customer.address}
          </div>
        </div>
      </Card>

      <Card>
        <CardHeader title="Performance" />
        <MiniBarChart data={customer.performance} highlightIndex={1} />
        <div className="flex gap-4 mt-2">
          <div className="flex-1">
            <DonutChart
              data={[
                { name: "Done", value: 70, color: "#FFC632" },
                { name: "Rest", value: 30, color: "#FBE8D5" },
              ]}
              centerValue="70%"
              centerLabel=""
              size={110}
            />
          </div>
          <div className="flex-1">
            <DonutChart
              data={[
                { name: "Done", value: 60, color: "#5B93FF" },
                { name: "Rest", value: 40, color: "#EFF5FF" },
              ]}
              centerValue="60%"
              centerLabel=""
              size={110}
            />
          </div>
        </div>
      </Card>
    </div>
  );
}
