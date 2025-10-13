"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { TopNavigation } from "@/components/top-navigation"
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
} from "recharts"
import { TrendingUp, TrendingDown, ArrowUpRight, Calendar, Download } from "lucide-react"

// Mock data for analytics
const transactionVolumeData = [
  { month: "Jan", deposits: 450000, withdrawals: 320000, transfers: 180000, loans: 250000 },
  { month: "Feb", deposits: 520000, withdrawals: 380000, transfers: 220000, loans: 300000 },
  { month: "Mar", deposits: 480000, withdrawals: 350000, transfers: 200000, loans: 280000 },
  { month: "Apr", deposits: 600000, withdrawals: 420000, transfers: 250000, loans: 350000 },
  { month: "May", deposits: 580000, withdrawals: 400000, transfers: 230000, loans: 320000 },
  { month: "Jun", deposits: 650000, withdrawals: 450000, transfers: 280000, loans: 380000 },
]

const transactionTypeData = [
  { name: "Deposits", value: 35, count: 1250, amount: 3500000 },
  { name: "Withdrawals", value: 25, count: 890, amount: 2320000 },
  { name: "Loan Repayments", value: 20, count: 650, amount: 1950000 },
  { name: "Transfers", value: 12, count: 420, amount: 1380000 },
  { name: "Loan Disbursements", value: 5, count: 180, amount: 1800000 },
  { name: "Interest", value: 2, count: 320, amount: 160000 },
  { name: "Fees", value: 1, count: 890, amount: 89000 },
]

const dailyTransactionTrend = [
  { date: "Mon", transactions: 45, amount: 125000 },
  { date: "Tue", transactions: 52, amount: 148000 },
  { date: "Wed", transactions: 38, amount: 98000 },
  { date: "Thu", transactions: 61, amount: 175000 },
  { date: "Fri", transactions: 58, amount: 162000 },
  { date: "Sat", transactions: 25, amount: 68000 },
  { date: "Sun", transactions: 12, amount: 32000 },
]

const COLORS = ["#3b82f6", "#ef4444", "#10b981", "#f59e0b", "#8b5cf6", "#06b6d4", "#84cc16"]

export default function TransactionAnalyticsPage() {
  const [timeRange, setTimeRange] = useState("6months")
  const [transactionType, setTransactionType] = useState("all")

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

      <div className="pt-16 p-6 bg-gray-50 min-h-screen space-y-6">
        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Transactions</CardTitle>
              <ArrowUpRight className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">4,600</div>
              <p className="text-xs text-muted-foreground">
                <span className="text-green-600">+12.5%</span> from last month
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Volume</CardTitle>
              <TrendingUp className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">KES 11.2M</div>
              <p className="text-xs text-muted-foreground">
                <span className="text-green-600">+8.2%</span> from last month
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Average Transaction</CardTitle>
              <TrendingDown className="h-4 w-4 text-red-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">KES 2,435</div>
              <p className="text-xs text-muted-foreground">
                <span className="text-red-600">-3.1%</span> from last month
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Success Rate</CardTitle>
              <ArrowUpRight className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">98.7%</div>
              <p className="text-xs text-muted-foreground">
                <span className="text-green-600">+0.3%</span> from last month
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
              <CardDescription>Monthly transaction volumes by type</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={transactionVolumeData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip formatter={(value) => [`KES ${Number(value).toLocaleString()}`, ""]} />
                  <Bar dataKey="deposits" stackId="a" fill="#3b82f6" name="Deposits" />
                  <Bar dataKey="withdrawals" stackId="a" fill="#ef4444" name="Withdrawals" />
                  <Bar dataKey="transfers" stackId="a" fill="#10b981" name="Transfers" />
                  <Bar dataKey="loans" stackId="a" fill="#f59e0b" name="Loans" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Transaction Type Distribution */}
          <Card>
            <CardHeader>
              <CardTitle>Transaction Type Distribution</CardTitle>
              <CardDescription>Breakdown by transaction type</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={transactionTypeData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, value }) => `${name}: ${value}%`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {transactionTypeData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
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
              <CardDescription>Average transactions by day of week</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={dailyTransactionTrend}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="date" />
                  <YAxis />
                  <Tooltip />
                  <Line type="monotone" dataKey="transactions" stroke="#3b82f6" strokeWidth={2} name="Transactions" />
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
                {transactionTypeData.map((item, index) => (
                  <div key={item.name} className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div
                        className="w-3 h-3 rounded-full"
                        style={{ backgroundColor: COLORS[index % COLORS.length] }}
                      />
                      <span className="text-sm font-medium">{item.name}</span>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-medium">KES {item.amount.toLocaleString()}</div>
                      <div className="text-xs text-gray-500">{item.count} transactions</div>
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
            <CardDescription>Current status of all transactions</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-green-600">4,538</div>
                <div className="text-sm text-gray-500">Completed</div>
                <Badge className="mt-2 bg-green-100 text-green-800">98.7%</Badge>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-yellow-600">45</div>
                <div className="text-sm text-gray-500">Pending</div>
                <Badge className="mt-2 bg-yellow-100 text-yellow-800">1.0%</Badge>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-red-600">17</div>
                <div className="text-sm text-gray-500">Failed</div>
                <Badge className="mt-2 bg-red-100 text-red-800">0.3%</Badge>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
