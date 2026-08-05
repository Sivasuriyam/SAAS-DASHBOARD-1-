import Topbar from "../components/layout/Topbar";
import Card, { CardHeader } from "../components/ui/Card";
import DatePill from "../components/ui/DatePill";
import StatCard from "../components/dashboard/StatCard";
import ReportsLineChart from "../components/charts/ReportsLineChart";
import DonutChart from "../components/charts/DonutChart";
import RecentOrdersTable from "../components/dashboard/RecentOrdersTable";
import TopSellingProducts from "../components/dashboard/TopSellingProducts";
import { useMobileMenu } from "../context/MobileMenuContext";
import {
  statCards,
  reportsSeries,
  analyticsBreakdown,
  recentOrders,
  topSellingProducts,
} from "../data/mockData";

export default function Dashboard() {
  const { openMobile } = useMobileMenu();

  return (
    <div className="max-w-7xl mx-auto">
      <Topbar
        title="Dashboard"
        onOpenMobile={openMobile}
        actions={
          <>
            <DatePill label="10-06-2021" />
            <DatePill label="10-10-2021" />
          </>
        }
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 mb-5 sm:mb-6">
        {statCards.map((s) => (
          <StatCard key={s.id} {...s} />
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-5 sm:gap-6 mb-5 sm:mb-6">
        <Card className="xl:col-span-2">
          <CardHeader title="Reports" subtitle="Sales activity over the last 12 hours" />
          <ReportsLineChart data={reportsSeries} />
        </Card>

        <Card>
          <CardHeader title="Analytics" />
          <DonutChart
            data={analyticsBreakdown}
            centerValue="80%"
            centerLabel="Transactions"
          />
          <div className="flex items-center justify-center gap-5 mt-4 flex-wrap">
            {analyticsBreakdown.map((d) => (
              <div key={d.name} className="flex items-center gap-2 text-sm text-ink-700">
                <span
                  className="w-2.5 h-2.5 rounded-full"
                  style={{ backgroundColor: d.color }}
                />
                {d.name}
              </div>
            ))}
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-5 sm:gap-6">
        <Card className="xl:col-span-2">
          <RecentOrdersTable orders={recentOrders} />
        </Card>
        <Card>
          <TopSellingProducts products={topSellingProducts} />
        </Card>
      </div>
    </div>
  );
}
