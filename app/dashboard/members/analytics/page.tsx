import { TopNavigation } from "@/components/top-navigation";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Download } from "lucide-react";
import { MemberAnalytics } from "@/components/features/reports/member-analytics";
import { getMemberGrowth, getMemberStatistics } from "@/lib/services/members/reports";

export default async function MemberAnalyticsPage() {
  const [stats, growth] = await Promise.all([
    getMemberStatistics(),
    getMemberGrowth(),
  ]);

  const breadcrumbs = [
    { label: "Dashboard", href: "/dashboard" },
    { label: "Members", href: "/dashboard/members" },
    { label: "Analytics" },
  ];

  const actions = (
    <div className="flex items-center space-x-3">
      <Select defaultValue="6months">
        <SelectTrigger className="w-40">
          <SelectValue placeholder="Last 6 Months" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="1month">Last Month</SelectItem>
          <SelectItem value="3months">Last 3 Months</SelectItem>
          <SelectItem value="6months">Last 6 Months</SelectItem>
          <SelectItem value="1year">Last Year</SelectItem>
        </SelectContent>
      </Select>
      <Button size="sm">
        <Download className="mr-2 h-4 w-4" />
        Export Report
      </Button>
    </div>
  );

  return (
    <div>
      <TopNavigation breadcrumbs={breadcrumbs} actions={actions} />

      <div className="px-8 py-4 pt-20">
        <MemberAnalytics stats={stats} growth={growth} />
      </div>
    </div>
  );
}
