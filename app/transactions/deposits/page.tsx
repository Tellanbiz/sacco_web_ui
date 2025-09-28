"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { TrendingUp, Search, Filter, Download, Plus } from "lucide-react"

// Mock data for deposits
const deposits = [
  {
    id: "DEP001",
    date: "2024-01-15",
    time: "10:30 AM",
    member: "John Doe",
    memberId: "M001",
    accountType: "Savings",
    amount: 50000,
    previousBalance: 100000,
    newBalance: 150000,
    method: "Cash",
    reference: "CSH001",
    status: "Completed",
    processedBy: "Admin User",
  },
  {
    id: "DEP002",
    date: "2024-01-15",
    time: "11:15 AM",
    member: "Jane Smith",
    memberId: "M002",
    accountType: "Shares",
    amount: 75000,
    previousBalance: 200000,
    newBalance: 275000,
    method: "Bank Transfer",
    reference: "BNK001",
    status: "Completed",
    processedBy: "Admin User",
  },
  {
    id: "DEP003",
    date: "2024-01-15",
    time: "02:45 PM",
    member: "Mike Johnson",
    memberId: "M003",
    accountType: "Savings",
    amount: 30000,
    previousBalance: 80000,
    newBalance: 110000,
    method: "Mobile Money",
    reference: "MPE001",
    status: "Pending",
    processedBy: "Admin User",
  },
  {
    id: "DEP004",
    date: "2024-01-14",
    time: "04:20 PM",
    member: "Sarah Wilson",
    memberId: "M004",
    accountType: "Savings",
    amount: 25000,
    previousBalance: 60000,
    newBalance: 85000,
    method: "Cash",
    reference: "CSH002",
    status: "Completed",
    processedBy: "Admin User",
  },
  {
    id: "DEP005",
    date: "2024-01-14",
    time: "09:10 AM",
    member: "David Brown",
    memberId: "M005",
    accountType: "Shares",
    amount: 100000,
    previousBalance: 300000,
    newBalance: 400000,
    method: "Bank Transfer",
    reference: "BNK002",
    status: "Completed",
    processedBy: "Admin User",
  },
]

export default function DepositsPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [accountFilter, setAccountFilter] = useState("all")
  const [methodFilter, setMethodFilter] = useState("all")

  const filteredDeposits = deposits.filter((deposit) => {
    const matchesSearch =
      deposit.member.toLowerCase().includes(searchTerm.toLowerCase()) ||
      deposit.memberId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      deposit.reference.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesStatus = statusFilter === "all" || deposit.status.toLowerCase() === statusFilter
    const matchesAccount = accountFilter === "all" || deposit.accountType.toLowerCase() === accountFilter
    const matchesMethod = methodFilter === "all" || deposit.method.toLowerCase() === methodFilter.toLowerCase()

    return matchesSearch && matchesStatus && matchesAccount && matchesMethod
  })

  const getStatusBadge = (status: string) => {
    switch (status.toLowerCase()) {
      case "completed":
        return <Badge className="bg-green-100 text-green-800 hover:bg-green-100">Completed</Badge>
      case "pending":
        return <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-100">Pending</Badge>
      case "failed":
        return <Badge className="bg-red-100 text-red-800 hover:bg-red-100">Failed</Badge>
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
  }

  const getMethodBadge = (method: string) => {
    switch (method.toLowerCase()) {
      case "cash":
        return <Badge className="bg-green-100 text-green-800 hover:bg-green-100">Cash</Badge>
      case "bank transfer":
        return <Badge className="bg-blue-100 text-blue-800 hover:bg-blue-100">Bank Transfer</Badge>
      case "mobile money":
        return <Badge className="bg-purple-100 text-purple-800 hover:bg-purple-100">Mobile Money</Badge>
      default:
        return <Badge variant="secondary">{method}</Badge>
    }
  }

  return (
    <div className="ml-64 flex-1 min-h-screen bg-gray-50">
      {/* Fixed Header */}
      <div className="sticky top-0 z-30 bg-white border-b border-gray-200">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <TrendingUp className="h-6 w-6 text-green-600" />
              <h1 className="text-2xl font-semibold text-gray-900">Deposits</h1>
            </div>
            <div className="flex items-center space-x-3">
              <Button size="sm">
                <Plus className="h-4 w-4 mr-2" />
                New Deposit
              </Button>
              <Button variant="outline" size="sm">
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="px-6 py-4 border-b border-gray-200">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <Input
              placeholder="Search by member, ID, or reference..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          <div className="flex gap-3">
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-[120px]">
                <Filter className="h-4 w-4 mr-2" />
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="completed">Completed</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="failed">Failed</SelectItem>
              </SelectContent>
            </Select>
            <Select value={accountFilter} onValueChange={setAccountFilter}>
              <SelectTrigger className="w-[120px]">
                <SelectValue placeholder="Account" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Accounts</SelectItem>
                <SelectItem value="savings">Savings</SelectItem>
                <SelectItem value="shares">Shares</SelectItem>
              </SelectContent>
            </Select>
            <Select value={methodFilter} onValueChange={setMethodFilter}>
              <SelectTrigger className="w-[140px]">
                <SelectValue placeholder="Method" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Methods</SelectItem>
                <SelectItem value="cash">Cash</SelectItem>
                <SelectItem value="bank transfer">Bank Transfer</SelectItem>
                <SelectItem value="mobile money">Mobile Money</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      {/* Deposits Table */}
      <div className="p-6">
        <div className="bg-white rounded-lg border border-gray-200">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Deposit ID</TableHead>
                <TableHead>Date & Time</TableHead>
                <TableHead>Member</TableHead>
                <TableHead>Account Type</TableHead>
                <TableHead className="text-right">Amount</TableHead>
                <TableHead className="text-right">New Balance</TableHead>
                <TableHead>Method</TableHead>
                <TableHead>Reference</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Processed By</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredDeposits.map((deposit) => (
                <TableRow key={deposit.id}>
                  <TableCell className="font-medium">{deposit.id}</TableCell>
                  <TableCell>
                    <div>
                      <div className="font-medium">{deposit.date}</div>
                      <div className="text-sm text-gray-500">{deposit.time}</div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div>
                      <div className="font-medium">{deposit.member}</div>
                      <div className="text-sm text-gray-500">{deposit.memberId}</div>
                    </div>
                  </TableCell>
                  <TableCell>{deposit.accountType}</TableCell>
                  <TableCell className="text-right font-medium text-green-600">
                    +KES {deposit.amount.toLocaleString()}
                  </TableCell>
                  <TableCell className="text-right">KES {deposit.newBalance.toLocaleString()}</TableCell>
                  <TableCell>{getMethodBadge(deposit.method)}</TableCell>
                  <TableCell className="font-mono text-sm">{deposit.reference}</TableCell>
                  <TableCell>{getStatusBadge(deposit.status)}</TableCell>
                  <TableCell className="text-sm text-gray-600">{deposit.processedBy}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>
    </div>
  )
}
