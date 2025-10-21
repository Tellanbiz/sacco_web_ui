"use client";

import { useState, useEffect } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { TopNavigation } from "@/components/top-navigation";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
} from "recharts";
import {
  TrendingUp,
  TrendingDown,
  ArrowUpRight,
  Calendar,
  Download,
  Loader2,
} from "lucide-react";
import {
  getMonthlyTransactionVolume,
  getTransactionTypeDistribution,
  getDailyTransactionPatterns,
  getTransactionSummaryMetrics,
} from "@/lib/services/transactions/get";
import {
  MonthlyVolume,
  TypeDistribution,
  DailyPattern,
  SummaryMetrics,
} from "@/lib/services/transactions/models";

const COLORS = [
  "#3b82f6",
  "#ef4444",
  "#10b981",
  "#f59e0b",
  "#8b5cf6",
  "#06b6d4",
  "#84cc16",
];

const DAY_NAMES = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

// Helper function to format transaction type names
const formatTransactionType = (type: string): string => {
  return type
    .split("_")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
};

export default function TransactionAnalyticsPage() {
  const [timeRange, setTimeRange] = useState("6months");
  const [transactionType, setTransactionType] = useState("loan_disbursement");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // State for analytics data
  const [monthlyVolume, setMonthlyVolume] = useState<MonthlyVolume[]>([]);
  const [typeDistribution, setTypeDistribution] = useState<TypeDistribution[]>(
    []
  );
  const [dailyPatterns, setDailyPatterns] = useState<DailyPattern[]>([]);
  const [summaryMetrics, setSummaryMetrics] = useState<SummaryMetrics | null>(
    null
  );

  // Calculate date range based on timeRange selection
  const getDateRange = () => {
    const endDate = new Date();
    const startDate = new Date();

    switch (timeRange) {
      case "7days":
        startDate.setDate(endDate.getDate() - 7);
        break;
      case "30days":
        startDate.setDate(endDate.getDate() - 30);
        break;
      case "3months":
        startDate.setMonth(endDate.getMonth() - 3);
        break;
      case "6months":
        startDate.setMonth(endDate.getMonth() - 6);
        break;
      case "1year":
        startDate.setFullYear(endDate.getFullYear() - 1);
        break;
    }

    // Format start date to beginning of day (00:00:00Z)
    const startDateFormatted = new Date(
      startDate.getFullYear(),
      startDate.getMonth(),
      startDate.getDate()
    )
      .toISOString()
      .replace("T00:00:00.000Z", "T00:00:00Z");

    // Format end date to end of day (23:59:59Z)
    const endDateFormatted = new Date(
      endDate.getFullYear(),
      endDate.getMonth(),
      endDate.getDate(),
      23,
      59,
      59,
      999
    )
      .toISOString()
      .replace(/T.*Z$/, "T23:59:59Z");

    return {
      start_date: startDateFormatted,
      end_date: endDateFormatted,
      transaction_type: transactionType,
    };
  };

  // Fetch analytics data
  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        setLoading(true);
        setError(null);
        const params = getDateRange();

        const [monthly, types, daily, summary] = await Promise.all([
          getMonthlyTransactionVolume(params),
          getTransactionTypeDistribution(params),
          getDailyTransactionPatterns(params),
          getTransactionSummaryMetrics(params),
        ]);

        setMonthlyVolume(monthly);
        setTypeDistribution(types);
        setDailyPatterns(daily);
        setSummaryMetrics(summary);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Failed to load analytics data"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchAnalytics();
  }, [timeRange, transactionType]);

  // Transform monthly volume data for chart
  const transformMonthlyData = () => {
    const grouped: Record<string, any> = {};

    monthlyVolume.forEach((item) => {
      if (!grouped[item.month]) {
        grouped[item.month] = { month: item.month };
      }
      grouped[item.month][item.transaction_type] = parseFloat(
        item.total_volume
      );
    });

    return Object.values(grouped);
  };

  // Transform type distribution for pie chart
  const transformTypeDistribution = () => {
    const total = typeDistribution.reduce(
      (sum, item) => sum + item.transaction_count,
      0
    );

    return typeDistribution.map((item) => ({
      name: formatTransactionType(item.transaction_type),
      value: total > 0 ? Math.round((item.transaction_count / total) * 100) : 0,
      count: item.transaction_count,
      amount: parseFloat(item.total_volume),
    }));
  };

  // Transform daily patterns for line chart
  const transformDailyPatterns = () => {
    return dailyPatterns.map((item) => ({
      date: DAY_NAMES[item.day_of_week],
      transactions: item.transaction_count,
      amount: parseFloat(item.total_volume),
    }));
  };

  return (
    <div className="flex-1">
      <TopNavigation
        breadcrumbs={[
          { label: "Dashboard", href: "/" },
          { label: "Transactions", href: "/transactions" },
          { label: "Analytics" },
        ]}
        actions={
          <>
            <Select value={transactionType} onValueChange={setTransactionType}>
              <SelectTrigger className="w-[160px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="deposit">Deposit</SelectItem>
                <SelectItem value="withdrawal">Withdrawal</SelectItem>
                <SelectItem value="interest">Interest</SelectItem>
                <SelectItem value="fee">Fee</SelectItem>
                <SelectItem value="loan_disbursement">
                  Loan Disbursement
                </SelectItem>
                <SelectItem value="loan_repayment">Loan Repayment</SelectItem>
                <SelectItem value="transfer_out">Transfer Out</SelectItem>
                <SelectItem value="transfer_in">Transfer In</SelectItem>
                <SelectItem value="dividend">Dividend</SelectItem>
                <SelectItem value="adjustment">Adjustment</SelectItem>
              </SelectContent>
            </Select>
            <Select value={timeRange} onValueChange={setTimeRange}>
              <SelectTrigger className="w-[140px]">
                <Calendar className="h-4 w-4 mr-2" />
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="7days">Last 7 Days</SelectItem>
                <SelectItem value="30days">Last 30 Days</SelectItem>
                <SelectItem value="3months">Last 3 Months</SelectItem>
                <SelectItem value="6months">Last 6 Months</SelectItem>
                <SelectItem value="1year">Last Year</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline" size="sm">
              <Download className="h-4 w-4 mr-2" />
              Export Report
            </Button>
          </>
        }
      />

      <div className="pt-20 p-6 bg-gray-50 min-h-screen space-y-6">
        {/* Loading State */}
        {loading && (
          <div className="flex items-center justify-center h-64">
            <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
          </div>
        )}

        {/* Error State */}
        {error && (
          <Card className="border-red-200 bg-red-50">
            <CardContent className="pt-6">
              <p className="text-red-600">Error: {error}</p>
            </CardContent>
          </Card>
        )}

        {/* Content */}
        {!loading && !error && summaryMetrics && (
          <>
            {/* Key Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">
                    Total Transactions
                  </CardTitle>
                  <ArrowUpRight className="h-4 w-4 text-green-600" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">
                    {summaryMetrics.total_transactions.toLocaleString()}
                  </div>
                  <p className="text-xs text-muted-foreground">
                    {summaryMetrics.completed_transactions.toLocaleString()}{" "}
                    completed
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">
                    Total Volume
                  </CardTitle>
                  <TrendingUp className="h-4 w-4 text-green-600" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">
                    KES{" "}
                    {parseFloat(summaryMetrics.total_volume).toLocaleString(
                      undefined,
                      { maximumFractionDigits: 0 }
                    )}
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Total transaction volume
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">
                    Average Transaction
                  </CardTitle>
                  <TrendingUp className="h-4 w-4 text-blue-600" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">
                    KES{" "}
                    {parseFloat(summaryMetrics.average_amount).toLocaleString(
                      undefined,
                      { maximumFractionDigits: 0 }
                    )}
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Average per transaction
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">
                    Success Rate
                  </CardTitle>
                  <ArrowUpRight className="h-4 w-4 text-green-600" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">
                    {summaryMetrics.success_rate.toFixed(1)}%
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Transaction success rate
                  </p>
                </CardContent>
              </Card>
            </div>

            {/* Charts Row 1 */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Transaction Volume Trend */}
              <Card>
                <CardHeader>
                  <CardTitle>Transaction Volume Trend</CardTitle>
                  <CardDescription>
                    Monthly transaction volumes by type
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={transformMonthlyData()}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" />
                      <YAxis />
                      <Tooltip
                        formatter={(value) => [
                          `KES ${Number(value).toLocaleString()}`,
                          "",
                        ]}
                      />
                      <Bar
                        dataKey="deposit"
                        stackId="a"
                        fill="#3b82f6"
                        name="Deposits"
                      />
                      <Bar
                        dataKey="withdrawal"
                        stackId="a"
                        fill="#ef4444"
                        name="Withdrawals"
                      />
                      <Bar
                        dataKey="transfer_out"
                        stackId="a"
                        fill="#10b981"
                        name="Transfers"
                      />
                      <Bar
                        dataKey="loan_disbursement"
                        stackId="a"
                        fill="#f59e0b"
                        name="Loans"
                      />
                      <Bar
                        dataKey="loan_repayment"
                        stackId="a"
                        fill="#8b5cf6"
                        name="Repayments"
                      />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              {/* Transaction Type Distribution */}
              <Card>
                <CardHeader>
                  <CardTitle>Transaction Type Distribution</CardTitle>
                  <CardDescription>
                    Breakdown by transaction type
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie
                        data={transformTypeDistribution()}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={({ name, value }) => `${name}: ${value}%`}
                        outerRadius={80}
                        fill="#8884d8"
                        dataKey="value"
                      >
                        {transformTypeDistribution().map((entry, index) => (
                          <Cell
                            key={`cell-${index}`}
                            fill={COLORS[index % COLORS.length]}
                          />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>

            {/* Charts Row 2 */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Daily Transaction Trend */}
              <Card>
                <CardHeader>
                  <CardTitle>Daily Transaction Pattern</CardTitle>
                  <CardDescription>
                    Average transactions by day of week
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={transformDailyPatterns()}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="date" />
                      <YAxis />
                      <Tooltip />
                      <Line
                        type="monotone"
                        dataKey="transactions"
                        stroke="#3b82f6"
                        strokeWidth={2}
                        name="Transactions"
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              {/* Transaction Summary */}
              <Card>
                <CardHeader>
                  <CardTitle>Transaction Summary</CardTitle>
                  <CardDescription>Detailed breakdown by type</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {transformTypeDistribution().map((item, index) => (
                      <div
                        key={item.name}
                        className="flex items-center justify-between"
                      >
                        <div className="flex items-center space-x-3">
                          <div
                            className="w-3 h-3 rounded-full"
                            style={{
                              backgroundColor: COLORS[index % COLORS.length],
                            }}
                          />
                          <span className="text-sm font-medium">
                            {item.name}
                          </span>
                        </div>
                        <div className="text-right">
                          <div className="text-sm font-medium">
                            KES {item.amount.toLocaleString()}
                          </div>
                          <div className="text-xs text-gray-500">
                            {item.count} transactions
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Transaction Status Overview */}
            <Card>
              <CardHeader>
                <CardTitle>Transaction Status Overview</CardTitle>
                <CardDescription>
                  Current status of all transactions
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-green-600">
                      {summaryMetrics.completed_transactions.toLocaleString()}
                    </div>
                    <div className="text-sm text-gray-500">Completed</div>
                    <Badge className="mt-2 bg-green-100 text-green-800">
                      {summaryMetrics.success_rate.toFixed(1)}%
                    </Badge>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-yellow-600">
                      {(
                        summaryMetrics.total_transactions -
                        summaryMetrics.completed_transactions
                      ).toLocaleString()}
                    </div>
                    <div className="text-sm text-gray-500">Pending/Failed</div>
                    <Badge className="mt-2 bg-yellow-100 text-yellow-800">
                      {(100 - summaryMetrics.success_rate).toFixed(1)}%
                    </Badge>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-blue-600">
                      {summaryMetrics.total_transactions.toLocaleString()}
                    </div>
                    <div className="text-sm text-gray-500">Total</div>
                    <Badge className="mt-2 bg-blue-100 text-blue-800">
                      100%
                    </Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </>
        )}
      </div>
    </div>
  );
}
