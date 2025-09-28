"use client"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Download, AlertTriangle, Phone, Mail } from "lucide-react"
import { TopNavigation } from "@/components/top-navigation"
import { DataTable, type Column, type FilterOption } from "@/components/data-table"
import { formatCurrency } from "@/utils/currency"

// Mock data for defaulted loans
const defaultedLoans = [
  {
    id: "LN001",
    memberName: "Robert Taylor",
    memberNumber: "MEM015",
    loanType: "Personal Loan",
    originalAmount: 200000,
    outstandingBalance: 185000,
    daysOverdue: 45,
    lastPaymentDate: "2023-11-15",
    lastPaymentAmount: 15000,
    defaultDate: "2023-12-30",
    interestRate: 12,
    monthlyPayment: 18500,
    guarantor: "Alice Johnson",
    collateral: "Salary",
    riskLevel: "High",
    contactAttempts: 8,
    status: "Legal Action",
  },
  {
    id: "LN007",
    memberName: "Lisa Anderson",
    memberNumber: "MEM021",
    loanType: "Business Loan",
    originalAmount: 500000,
    outstandingBalance: 425000,
    daysOverdue: 30,
    lastPaymentDate: "2023-12-01",
    lastPaymentAmount: 25000,
    defaultDate: "2024-01-01",
    interestRate: 15,
    monthlyPayment: 45000,
    guarantor: "Mark Wilson",
    collateral: "Business Assets",
    riskLevel: "Medium",
    contactAttempts: 5,
    status: "Recovery",
  },
  {
    id: "LN012",
    memberName: "James Miller",
    memberNumber: "MEM033",
    loanType: "Emergency Loan",
    originalAmount: 75000,
    outstandingBalance: 68000,
    daysOverdue: 60,
    lastPaymentDate: "2023-10-20",
    lastPaymentAmount: 7000,
    defaultDate: "2023-12-19",
    interestRate: 18,
    monthlyPayment: 8500,
    guarantor: "Susan Davis",
    collateral: "None",
    riskLevel: "High",
    contactAttempts: 12,
    status: "Write-off",
  },
  {
    id: "LN018",
    memberName: "Patricia Garcia",
    memberNumber: "MEM045",
    loanType: "Asset Financing",
    originalAmount: 800000,
    outstandingBalance: 720000,
    daysOverdue: 25,
    lastPaymentDate: "2023-12-10",
    lastPaymentAmount: 40000,
    defaultDate: "2024-01-05",
    interestRate: 14,
    monthlyPayment: 72000,
    guarantor: "Michael Brown",
    collateral: "Vehicle",
    riskLevel: "Medium",
    contactAttempts: 3,
    status: "Recovery",
  },
  {
    id: "LN025",
    memberName: "Christopher Lee",
    memberNumber: "MEM052",
    loanType: "Personal Loan",
    originalAmount: 150000,
    outstandingBalance: 142000,
    daysOverdue: 90,
    lastPaymentDate: "2023-09-15",
    lastPaymentAmount: 8000,
    defaultDate: "2023-12-14",
    interestRate: 12,
    monthlyPayment: 13500,
    guarantor: "Jennifer White",
    collateral: "Salary",
    riskLevel: "Critical",
    contactAttempts: 15,
    status: "Legal Action",
  },
]

export default function DefaultedLoansPage() {
  const getStatusBadge = (status: string) => {
    switch (status) {
      case "Recovery":
        return <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-100">Recovery</Badge>
      case "Legal Action":
        return <Badge className="bg-red-100 text-red-800 hover:bg-red-100">Legal Action</Badge>
      case "Write-off":
        return <Badge className="bg-gray-100 text-gray-800 hover:bg-gray-100">Write-off</Badge>
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
  }

  const getRiskBadge = (risk: string) => {
    switch (risk) {
      case "Low":
        return <Badge className="bg-green-100 text-green-800 hover:bg-green-100">Low</Badge>
      case "Medium":
        return <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-100">Medium</Badge>
      case "High":
        return <Badge className="bg-orange-100 text-orange-800 hover:bg-orange-100">High</Badge>
      case "Critical":
        return <Badge className="bg-red-100 text-red-800 hover:bg-red-100">Critical</Badge>
      default:
        return <Badge variant="secondary">{risk}</Badge>
    }
  }

  const columns: Column<(typeof defaultedLoans)[0]>[] = [
    { key: "id", header: "Loan ID", className: "font-medium" },
    {
      key: "memberName",
      header: "Member",
      render: (loan) => (
        <div>
          <div className="font-medium">{loan.memberName}</div>
          <div className="text-sm text-gray-500">{loan.memberNumber}</div>
        </div>
      ),
    },
    {
      key: "loanType",
      header: "Loan Details",
      render: (loan) => (
        <div>
          <div className="font-medium">{loan.loanType}</div>
          <div className="text-sm text-gray-500">
            {formatCurrency(loan.originalAmount)} @ {loan.interestRate}%
          </div>
        </div>
      ),
    },
    {
      key: "outstandingBalance",
      header: "Outstanding",
      render: (loan) => <span className="font-medium text-red-600">{formatCurrency(loan.outstandingBalance)}</span>,
    },
    {
      key: "daysOverdue",
      header: "Days Overdue",
      render: (loan) => (
        <span
          className={`font-medium ${
            loan.daysOverdue > 60 ? "text-red-600" : loan.daysOverdue > 30 ? "text-orange-600" : "text-yellow-600"
          }`}
        >
          {loan.daysOverdue} days
        </span>
      ),
    },
    {
      key: "lastPaymentDate",
      header: "Last Payment",
      render: (loan) => (
        <div>
          <div className="text-sm">{new Date(loan.lastPaymentDate).toLocaleDateString()}</div>
          <div className="text-sm text-gray-500">{formatCurrency(loan.lastPaymentAmount)}</div>
        </div>
      ),
    },
    {
      key: "guarantor",
      header: "Guarantor",
      render: (loan) => (
        <div>
          <div className="text-sm font-medium">{loan.guarantor}</div>
          <div className="text-xs text-gray-500">{loan.collateral}</div>
        </div>
      ),
    },
    {
      key: "riskLevel",
      header: "Risk Level",
      render: (loan) => getRiskBadge(loan.riskLevel),
    },
    {
      key: "status",
      header: "Status",
      render: (loan) => getStatusBadge(loan.status),
    },
    {
      key: "actions",
      header: "Actions",
      render: () => (
        <div className="flex items-center space-x-2">
          <Button size="sm" variant="outline">
            <Phone className="h-3 w-3" />
          </Button>
          <Button size="sm" variant="outline">
            <Mail className="h-3 w-3" />
          </Button>
        </div>
      ),
    },
  ]

  const filters: FilterOption[] = [
    {
      key: "status",
      label: "Status",
      options: [
        { value: "recovery", label: "Recovery" },
        { value: "legalaction", label: "Legal Action" },
        { value: "write-off", label: "Write-off" },
      ],
    },
    {
      key: "riskLevel",
      label: "Risk Level",
      options: [
        { value: "low", label: "Low" },
        { value: "medium", label: "Medium" },
        { value: "high", label: "High" },
        { value: "critical", label: "Critical" },
      ],
    },
  ]

  return (
    <div>
      <TopNavigation
        breadcrumbs={[
          { label: "Dashboard", href: "/" },
          { label: "Loans", href: "/loans" },
          { label: "Defaulted Loans", href: "/loans/defaulted" },
        ]}
        actions={
          <div className="flex items-center space-x-3">
            <Button variant="outline" size="sm">
              <Download className="h-4 w-4 mr-2" />
              Export Report
            </Button>
            <Button size="sm" className="bg-red-600 hover:bg-red-700">
              <AlertTriangle className="h-4 w-4 mr-2" />
              Recovery Action
            </Button>
          </div>
        }
      />

      <div className="max-w-7xl mx-auto p-6 pt-20">
        <DataTable
          data={defaultedLoans}
          columns={columns}
          searchFields={["memberName", "memberNumber", "id", "guarantor"]}
          searchPlaceholder="Search by member name, number, loan ID, or guarantor..."
          filters={filters}
          emptyMessage="No defaulted loans found matching your criteria."
        />
      </div>
    </div>
  )
}
