import Topbar from "../components/layout/Topbar";
import Card, { CardHeader } from "../components/ui/Card";
import DatePill from "../components/ui/DatePill";
import TrendStatCard from "../components/dashboard/TrendStatCard";
import RevenueBarChart from "../components/charts/RevenueBarChart";
import DonutChart from "../components/charts/DonutChart";
import { useMobileMenu } from "../context/MobileMenuContext";
import { analyticsStats, revenueByCategory, trafficSources } from "../data/mockData";

export default function Analytics() {
  const { openMobile } = useMobileMenu();

  return (
    <div className="max-w-7xl mx-auto">
      <Topbar title="Analytics" onOpenMobile={openMobile} actions={<DatePill label="This Month" />} />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 mb-5 sm:mb-6">
        {analyticsStats.map((s) => (
          <TrendStatCard key={s.id} {...s} />
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-5 sm:gap-6">
        <Card className="xl:col-span-2">
          <CardHeader title="Revenue by Category" subtitle="Last 30 days" />
          <RevenueBarChart data={revenueByCategory} />
        </Card>

        <Card>
          <CardHeader title="Traffic Sources" />
          <DonutChart data={trafficSources} centerValue="24.8K" centerLabel="Visitors" />
          <div className="mt-4 space-y-2.5">
            {trafficSources.map((t) => (
              <div key={t.name} className="flex items-center justify-between text-sm">
                <span className="flex items-center gap-2 text-ink-700">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: t.color }} />
                  {t.name}
                </span>
                <span className="font-semibold text-ink-900">{t.value}%</span>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
