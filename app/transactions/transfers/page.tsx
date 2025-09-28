"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { ArrowLeftRight, Search, Filter, Download, Plus } from "lucide-react"

// Mock data for transfers
const transfers = [
  {
    id: "TRF001",
    date: "2024-01-15",
    time: "02:15 PM",
    member: "Mike Johnson",
    memberId: "M003",
    fromAccount: "Savings",
    toAccount: "Shares",
    amount: 30000,
    fromBalance: 150000,
    toBalance: 120000,
    reference: "INT001",
    status: "Completed",
    description: "Transfer to shares account",
    processedBy: "Admin User",
  },
  {
    id: "TRF002",
    date: "2024-01-15",
    time: "04:30 PM",
    member: "Sarah Wilson",
    memberId: "M004",
    fromAccount: "Shares",
    toAccount: "Savings",
    amount: 25000,
    fromBalance: 200000,
    toBalance: 110000,
    reference: "INT002",
    status: "Pending",
    description: "Transfer for loan payment",
    processedBy: "Admin User",
  },
  {
    id: "TRF003",
    date: "2024-01-14",
    time: "11:20 AM",
    member: "David Brown",
    memberId: "M005",
    fromAccount: "Savings",
    toAccount: "Shares",
    amount: 50000,
    fromBalance: 350000,
    toBalance: 450000,
    reference: "INT003",
    status: "Completed",
    description: "Monthly share contribution",
    processedBy: "Admin User",
  },
  {
    id: "TRF004",
    date: "2024-01-14",
    time: "01:45 PM",
    member: "Jane Smith",
    memberId: "M002",
    fromAccount: "Shares",
    toAccount: "Savings",
    amount: 40000,
    fromBalance: 275000,
    toBalance: 115000,
    reference: "INT004",
    status: "Completed",
    description: "Emergency fund transfer",
    processedBy: "Admin User",
  },
  {
    id: "TRF005",
    date: "2024-01-13",
    time: "03:10 PM",
    member: "John Doe",
    memberId: "M001",
    fromAccount: "Savings",
    toAccount: "Shares",
    amount: 35000,
    fromBalance: 130000,
    toBalance: 185000,
    reference: "INT005",
    status: "Failed",
    description: "Insufficient balance",
    processedBy: "Admin User",
  },
]

export default function TransfersPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [accountFilter, setAccountFilter] = useState("all")

  const filteredTransfers = transfers.filter((transfer) => {
    const matchesSearch =
      transfer.member.toLowerCase().includes(searchTerm.toLowerCase()) ||
      transfer.memberId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      transfer.reference.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesStatus = statusFilter === "all" || transfer.status.toLowerCase() === statusFilter
    const matchesAccount =
      accountFilter === "all" ||
      transfer.fromAccount.toLowerCase().includes(accountFilter) ||
      transfer.toAccount.toLowerCase().includes(accountFilter)

    return matchesSearch && matchesStatus && matchesAccount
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

  return (
    <div className="ml-64 flex-1 min-h-screen bg-gray-50">
      {/* Fixed Header */}
      <div className="sticky top-0 z-30 bg-white border-b border-gray-200">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <ArrowLeftRight className="h-6 w-6 text-purple-600" />
              <h1 className="text-2xl font-semibold text-gray-900">Transfers</h1>
            </div>
            <div className="flex items-center space-x-3">
              <Button size="sm">
                <Plus className="h-4 w-4 mr-2" />
                New Transfer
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
              <SelectTrigger className="w-[140px]">
                <SelectValue placeholder="Account" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Accounts</SelectItem>
                <SelectItem value="savings">Savings</SelectItem>
                <SelectItem value="shares">Shares</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      {/* Transfers Table */}
      <div className="p-6">
        <div className="bg-white rounded-lg border border-gray-200">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Transfer ID</TableHead>
                <TableHead>Date & Time</TableHead>
                <TableHead>Member</TableHead>
                <TableHead>Transfer Details</TableHead>
                <TableHead className="text-right">Amount</TableHead>
                <TableHead>Reference</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Description</TableHead>
                <TableHead>Processed By</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredTransfers.map((transfer) => (
                <TableRow key={transfer.id}>
                  <TableCell className="font-medium">{transfer.id}</TableCell>
                  <TableCell>
                    <div>
                      <div className="font-medium">{transfer.date}</div>
                      <div className="text-sm text-gray-500">{transfer.time}</div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div>
                      <div className="font-medium">{transfer.member}</div>
                      <div className="text-sm text-gray-500">{transfer.memberId}</div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center space-x-2">
                      <span className="text-sm bg-gray-100 px-2 py-1 rounded">{transfer.fromAccount}</span>
                      <ArrowLeftRight className="h-3 w-3 text-gray-400" />
                      <span className="text-sm bg-gray-100 px-2 py-1 rounded">{transfer.toAccount}</span>
                    </div>
                  </TableCell>
                  <TableCell className="text-right font-medium text-purple-600">
                    KES {transfer.amount.toLocaleString()}
                  </TableCell>
                  <TableCell className="font-mono text-sm">{transfer.reference}</TableCell>
                  <TableCell>{getStatusBadge(transfer.status)}</TableCell>
                  <TableCell className="max-w-xs truncate">{transfer.description}</TableCell>
                  <TableCell className="text-sm text-gray-600">{transfer.processedBy}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>
    </div>
  )
}
