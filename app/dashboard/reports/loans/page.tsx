"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts"
import { FileText, Download, AlertTriangle, CheckCircle, Clock, DollarSign } from "lucide-react"

const loanPerformanceData = [
  { month: "Jan", disbursed: 450000, repaid: 380000, defaulted: 15000 },
  { month: "Feb", disbursed: 520000, repaid: 420000, defaulted: 18000 },
  { month: "Mar", disbursed: 480000, repaid: 395000, defaulted: 12000 },
  { month: "Apr", disbursed: 610000, repaid: 485000, defaulted: 22000 },
  { month: "May", disbursed: 550000, repaid: 445000, defaulted: 16000 },
  { month: "Jun", disbursed: 670000, repaid: 520000, defaulted: 19000 },
]

const loansByType = [
  { type: "Personal", count: 245, amount: 1250000, color: "#3b82f6" },
  { type: "Business", count: 156, amount: 2340000, color: "#10b981" },
  { type: "Emergency", count: 89, amount: 445000, color: "#f59e0b" },
  { type: "Education", count: 67, amount: 670000, color: "#ef4444" },
]

const riskAnalysis = [
  { category: "Low Risk", count: 342, percentage: 61.2, color: "#10b981" },
  { category: "Medium Risk", count: 156, percentage: 27.9, color: "#f59e0b" },
  { category: "High Risk", count: 61, percentage: 10.9, color: "#ef4444" },
]

const topDefaulters = [
  { member: "John Doe", loanAmount: 50000, overdue: 15000, daysPastDue: 45, riskLevel: "High" },
  { member: "Jane Smith", loanAmount: 75000, overdue: 22000, daysPastDue: 32, riskLevel: "High" },
  { member: "Mike Johnson", loanAmount: 35000, overdue: 8000, daysPastDue: 28, riskLevel: "Medium" },
  { member: "Sarah Wilson", loanAmount: 60000, overdue: 18000, daysPastDue: 52, riskLevel: "High" },
  { member: "David Brown", loanAmount: 40000, overdue: 12000, daysPastDue: 38, riskLevel: "Medium" },
]

export default function LoanPortfolioPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedPeriod, setSelectedPeriod] = useState("monthly")
  const [selectedMetric, setSelectedMetric] = useState("performance")

  return (
    <div className="ml-64 flex-1 min-h-screen bg-gray-50">
      {/* Fixed Header */}
      <div className="sticky top-0 z-30 bg-white border-b border-gray-200">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <FileText className="h-6 w-6 text-gray-600" />
              <h1 className="text-xl font-semibold text-gray-900">Loan Portfolio</h1>
            </div>
            <div className="flex items-center space-x-3">
              <Button variant="outline" size="sm">
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
              <Button size="sm">Generate Report</Button>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-6 space-y-6">
        {/* Filters */}
        <div className="flex items-center justify-between space-x-4">
          <div className="flex items-center space-x-4">
            <div className="relative">
              <Input
                placeholder="Search portfolio..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-64"
              />
            </div>
            <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
              <SelectTrigger className="w-40">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="monthly">Monthly</SelectItem>
                <SelectItem value="quarterly">Quarterly</SelectItem>
                <SelectItem value="yearly">Yearly</SelectItem>
              </SelectContent>
            </Select>
            <Select value={selectedMetric} onValueChange={setSelectedMetric}>
              <SelectTrigger className="w-40">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="performance">Performance</SelectItem>
                <SelectItem value="risk">Risk Analysis</SelectItem>
                <SelectItem value="types">Loan Types</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Portfolio Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Total Portfolio</p>
                  <p className="text-2xl font-bold text-gray-900">KSh 4.7M</p>
                </div>
                <DollarSign className="h-8 w-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Active Loans</p>
                  <p className="text-2xl font-bold text-gray-900">557</p>
                </div>
                <CheckCircle className="h-8 w-8 text-green-600" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Overdue Amount</p>
                  <p className="text-2xl font-bold text-gray-900">KSh 102K</p>
                </div>
                <AlertTriangle className="h-8 w-8 text-red-600" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Default Rate</p>
                  <p className="text-2xl font-bold text-gray-900">3.2%</p>
                </div>
                <Clock className="h-8 w-8 text-orange-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Loan Performance */}
          <Card>
            <CardHeader>
              <CardTitle>Loan Performance</CardTitle>
              <CardDescription>Monthly disbursement vs repayment</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={loanPerformanceData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip formatter={(value) => `KSh ${Number(value).toLocaleString()}`} />
                  <Bar dataKey="disbursed" fill="#3b82f6" name="Disbursed" />
                  <Bar dataKey="repaid" fill="#10b981" name="Repaid" />
                  <Bar dataKey="defaulted" fill="#ef4444" name="Defaulted" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Risk Analysis */}
          <Card>
            <CardHeader>
              <CardTitle>Risk Distribution</CardTitle>
              <CardDescription>Portfolio risk categorization</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={riskAnalysis}
                    cx="50%"
                    cy="50%"
                    outerRadius={100}
                    fill="#8884d8"
                    dataKey="count"
                    label={({ category, percentage }) => `${category}: ${percentage}%`}
                  >
                    {riskAnalysis.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        {/* Loan Types Breakdown */}
        <Card>
          <CardHeader>
            <CardTitle>Loan Types Distribution</CardTitle>
            <CardDescription>Portfolio breakdown by loan category</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {loansByType.map((type) => (
                <div key={type.type} className="p-4 border rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-medium text-gray-900">{type.type}</h3>
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: type.color }} />
                  </div>
                  <p className="text-sm text-gray-600">{type.count} loans</p>
                  <p className="text-lg font-semibold text-gray-900">KSh {type.amount.toLocaleString()}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Top Defaulters */}
        <Card>
          <CardHeader>
            <CardTitle>High Risk Loans</CardTitle>
            <CardDescription>Loans requiring immediate attention</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Member</TableHead>
                  <TableHead>Loan Amount</TableHead>
                  <TableHead>Overdue</TableHead>
                  <TableHead>Days Past Due</TableHead>
                  <TableHead>Risk Level</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {topDefaulters.map((defaulter, index) => (
                  <TableRow key={index}>
                    <TableCell className="font-medium">{defaulter.member}</TableCell>
                    <TableCell>KSh {defaulter.loanAmount.toLocaleString()}</TableCell>
                    <TableCell className="text-red-600">KSh {defaulter.overdue.toLocaleString()}</TableCell>
                    <TableCell>{defaulter.daysPastDue} days</TableCell>
                    <TableCell>
                      <Badge variant={defaulter.riskLevel === "High" ? "destructive" : "secondary"}>
                        {defaulter.riskLevel}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
