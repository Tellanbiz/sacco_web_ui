import MemberAnalyticsClient from "@/components/features/members/member-analytics-client";
import { getMemberGrowth, getMemberStatistics } from "@/lib/services/members/reports";

export default async function MemberAnalyticsPage() {
  const [stats, growth] = await Promise.all([
    getMemberStatistics(),
    getMemberGrowth(),
  ]);

  return <MemberAnalyticsClient stats={stats} growth={growth} />;
}
