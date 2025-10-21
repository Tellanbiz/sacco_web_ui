import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Users, PiggyBank, FileText, TrendingUp } from "lucide-react";
import { TopNavigation } from "@/components/top-navigation";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { AlertCircle } from "lucide-react";
import { TransactionAnalytics } from "@/components/features/reports/transaction-analytics";
import { MemberAnalytics } from "@/components/features/reports/member-analytics";
import { getMemberGrowth, getMemberStatistics } from "@/lib/services/members/reports";

interface HomePageProps {
  searchParams: { error?: string };
}

export default async function HomePage({ searchParams }: HomePageProps) {
  // Fetch member analytics data
  const [memberStats, memberGrowth] = await Promise.all([
    getMemberStatistics(),
    getMemberGrowth(),
  ]);
  return (
    <div>
      <TopNavigation breadcrumbs={[{ label: "Dashboard" }]} />

      <div className="px-8 pt-16">
        {searchParams.error && (
          <Alert variant="destructive" className="mb-6">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>
              Authentication Error: {decodeURIComponent(searchParams.error)}
            </AlertDescription>
          </Alert>
        )}

     
        {/* Member Analytics Section */}
        <div className="mt-8">
          <MemberAnalytics stats={memberStats} growth={memberGrowth} />
        </div>

        {/* Transaction Analytics Section */}
        <div className="mt-8">
          <TransactionAnalytics timeRange="6months" />
        </div>
      </div>
    </div>
  );
}
