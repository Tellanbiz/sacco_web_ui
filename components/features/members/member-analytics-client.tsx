"use client";

import { useMemo } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { TopNavigation } from "@/components/top-navigation";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import { Users, TrendingUp, UserPlus, Download } from "lucide-react";
import type { MemberReport, MonthlyMembersStat } from "@/lib/services/members/data";

interface MemberAnalyticsClientProps {
  stats: MemberReport[];
  growth: MonthlyMembersStat[];
}

export default function MemberAnalyticsClient({ stats, growth }: MemberAnalyticsClientProps) {
  const numberFormatter = useMemo(() => new Intl.NumberFormat("en-KE"), []);

  const statsArray = useMemo(() => {
    if (Array.isArray(stats)) return stats;
    return stats ? [stats] : [];
  }, [stats]);

  const growthArray = useMemo(() => {
    if (Array.isArray(growth)) return growth;
    return growth ? [growth] : [];
  }, [growth]);

  const aggregated = useMemo(
    () =>
      statsArray.reduce(
        (acc, item) => ({
          totalMembers: acc.totalMembers + (item.total_members ?? 0),
          newThisMonth: acc.newThisMonth + (item.new_members_this_month ?? 0),
          newLastMonth: acc.newLastMonth + (item.new_members_last_month ?? 0),
          maleMembers: acc.maleMembers + (item.male_count ?? 0),
          femaleMembers: acc.femaleMembers + (item.female_count ?? 0),
        }),
        {
          totalMembers: 0,
          newThisMonth: 0,
          newLastMonth: 0,
          maleMembers: 0,
          femaleMembers: 0,
        }
      ),
    [statsArray]
  );

  const percentageChange = useMemo(() => {
    if (aggregated.newLastMonth > 0) {
      const change = ((aggregated.newThisMonth - aggregated.newLastMonth) / aggregated.newLastMonth) * 100;
      return Number.isFinite(change) ? change : 0;
    }
    return aggregated.newThisMonth > 0 ? 100 : 0;
  }, [aggregated]);

  const growthData = useMemo(
    () =>
      growthArray.map((item) => ({
        month: item.month ? item.month.charAt(0) + item.month.slice(1).toLowerCase() : "",
        members: item.members ?? 0,
      })),
    [growthArray]
  );

  const genderData = useMemo(() => {
    const data = [
      { name: "Male", value: aggregated.maleMembers, color: "#3b82f6" },
      { name: "Female", value: aggregated.femaleMembers, color: "#ec4899" },
    ];
    const hasData = data.some((entry) => entry.value > 0);
    return hasData ? data : [];
  }, [aggregated]);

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

  const totalMembersFormatted = numberFormatter.format(aggregated.totalMembers);
  const newThisMonthFormatted = numberFormatter.format(aggregated.newThisMonth);
  const newLastMonthFormatted = numberFormatter.format(aggregated.newLastMonth);
  const maleMembersFormatted = numberFormatter.format(aggregated.maleMembers);
  const femaleMembersFormatted = numberFormatter.format(aggregated.femaleMembers);

  return (
    <div>
      <TopNavigation breadcrumbs={breadcrumbs} actions={actions} />

      <div className="px-8 py-4 pt-20">
        <div className="mb-6 space-y-1">
          <h1 className="text-2xl font-bold">Member Analytics</h1>
          <p className="text-sm text-muted-foreground">
            Overview of membership performance and growth trends
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-4 mb-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Members</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{totalMembersFormatted}</div>
              <p className="text-xs text-muted-foreground">Current total membership</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">New This Month</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{newThisMonthFormatted}</div>
              <p className="text-xs text-muted-foreground">Members joined in the current month</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Last Month</CardTitle>
              <UserPlus className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{newLastMonthFormatted}</div>
              <p className="text-xs text-muted-foreground">Members joined in the previous month</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Change vs Last Month</CardTitle>
              <TrendingUp className={`h-4 w-4 ${percentageChange >= 0 ? "text-green-500" : "text-red-500"}`} />
            </CardHeader>
            <CardContent>
              <div className={`text-2xl font-bold ${percentageChange >= 0 ? "text-green-600" : "text-red-600"}`}>
                {Number.isFinite(percentageChange) ? `${percentageChange.toFixed(1)}%` : "0%"}
              </div>
              <p className="text-xs text-muted-foreground">Growth rate compared to last month</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Membership Growth</CardTitle>
              <CardDescription>Monthly member count trend</CardDescription>
            </CardHeader>
            <CardContent>
              {growthData.length > 0 ? (
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={growthData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis allowDecimals={false} />
                    <Tooltip />
                    <Line type="monotone" dataKey="members" stroke="#3b82f6" strokeWidth={2} />
                  </LineChart>
                </ResponsiveContainer>
              ) : (
                <div className="flex h-[300px] items-center justify-center text-sm text-muted-foreground">
                  No growth data available
                </div>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Gender Distribution</CardTitle>
              <CardDescription>Member breakdown by gender</CardDescription>
            </CardHeader>
            <CardContent>
              {genderData.length > 0 ? (
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie data={genderData} dataKey="value" cx="50%" cy="50%" outerRadius={100}>
                      {genderData.map((entry) => (
                        <Cell key={entry.name} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              ) : (
                <div className="flex h-[300px] items-center justify-center text-sm text-muted-foreground">
                  No gender distribution data available
                </div>
              )}
              <div className="mt-4 flex justify-center gap-4">
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <span className="inline-block h-3 w-3 rounded-full" style={{ backgroundColor: "#3b82f6" }} />
                  <span>Male: {maleMembersFormatted}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <span className="inline-block h-3 w-3 rounded-full" style={{ backgroundColor: "#ec4899" }} />
                  <span>Female: {femaleMembersFormatted}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
