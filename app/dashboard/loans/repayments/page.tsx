"use client"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Download, Calendar } from "lucide-react"
import { TopNavigation } from "@/components/top-navigation"
import { DataTable, type Column, type FilterOption } from "@/components/data-table"
import { formatCurrency } from "@/utils/currency"

// Mock data for loan repayments
const repayments = [
  {
    id: "REP001",
    memberName: "John Doe",
    memberNumber: "MEM001",
    loanId: "LN001",
    loanType: "Personal Loan",
    paymentDate: "2024-01-15",
    amountPaid: 15000,
    principalAmount: 12000,
    interestAmount: 3000,
    outstandingBalance: 185000,
    paymentMethod: "Bank Transfer",
    status: "Completed",
    receiptNumber: "RCP001",
  },
  {
    id: "REP002",
    memberName: "Jane Smith",
    memberNumber: "MEM002",
    loanId: "LN002",
    loanType: "Business Loan",
    paymentDate: "2024-01-14",
    amountPaid: 25000,
    principalAmount: 20000,
    interestAmount: 5000,
    outstandingBalance: 475000,
    paymentMethod: "Cash",
    status: "Completed",
    receiptNumber: "RCP002",
  },
  {
    id: "REP003",
    memberName: "Mike Johnson",
    memberNumber: "MEM003",
    loanId: "LN003",
    loanType: "Emergency Loan",
    paymentDate: "2024-01-13",
    amountPaid: 8000,
    principalAmount: 7000,
    interestAmount: 1000,
    outstandingBalance: 42000,
    paymentMethod: "Mobile Money",
    status: "Pending",
    receiptNumber: "RCP003",
  },
  {
    id: "REP004",
    memberName: "Sarah Wilson",
    memberNumber: "MEM004",
    loanId: "LN004",
    loanType: "Asset Financing",
    paymentDate: "2024-01-12",
    amountPaid: 35000,
    principalAmount: 30000,
    interestAmount: 5000,
    outstandingBalance: 665000,
    paymentMethod: "Bank Transfer",
    status: "Completed",
    receiptNumber: "RCP004",
  },
  {
    id: "REP005",
    memberName: "David Brown",
    memberNumber: "MEM005",
    loanId: "LN005",
    loanType: "Personal Loan",
    paymentDate: "2024-01-11",
    amountPaid: 12000,
    principalAmount: 10000,
    interestAmount: 2000,
    outstandingBalance: 138000,
    paymentMethod: "Cash",
    status: "Failed",
    receiptNumber: "RCP005",
  },
]

export default function LoanRepaymentsPage() {
  const getStatusBadge = (status: string) => {
    switch (status) {
      case "Completed":
        return <Badge className="bg-green-100 text-green-800 hover:bg-green-100">Completed</Badge>
      case "Pending":
        return <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-100">Pending</Badge>
      case "Failed":
        return <Badge className="bg-red-100 text-red-800 hover:bg-red-100">Failed</Badge>
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
  }

  const columns: Column<(typeof repayments)[0]>[] = [
    { key: "receiptNumber", header: "Receipt #", className: "font-medium" },
    {
      key: "memberName",
      header: "Member",
      render: (repayment) => (
        <div>
          <div className="font-medium">{repayment.memberName}</div>
          <div className="text-sm text-gray-500">{repayment.memberNumber}</div>
        </div>
      ),
    },
    {
      key: "loanId",
      header: "Loan Details",
      render: (repayment) => (
        <div>
          <div className="font-medium">{repayment.loanId}</div>
          <div className="text-sm text-gray-500">{repayment.loanType}</div>
        </div>
      ),
    },
    {
      key: "paymentDate",
      header: "Payment Date",
      render: (repayment) => new Date(repayment.paymentDate).toLocaleDateString(),
    },
    {
      key: "amountPaid",
      header: "Amount Paid",
      render: (repayment) => <span className="font-medium">{formatCurrency(repayment.amountPaid)}</span>,
    },
    {
      key: "principalAmount",
      header: "Principal",
      render: (repayment) => formatCurrency(repayment.principalAmount),
    },
    {
      key: "interestAmount",
      header: "Interest",
      render: (repayment) => formatCurrency(repayment.interestAmount),
    },
    {
      key: "outstandingBalance",
      header: "Outstanding",
      render: (repayment) => <span className="font-medium">{formatCurrency(repayment.outstandingBalance)}</span>,
    },
    {
      key: "paymentMethod",
      header: "Method",
      render: (repayment) => <Badge variant="outline">{repayment.paymentMethod}</Badge>,
    },
    {
      key: "status",
      header: "Status",
      render: (repayment) => getStatusBadge(repayment.status),
    },
  ]

  const filters: FilterOption[] = [
    {
      key: "status",
      label: "Status",
      options: [
        { value: "completed", label: "Completed" },
        { value: "pending", label: "Pending" },
        { value: "failed", label: "Failed" },
      ],
    },
    {
      key: "paymentMethod",
      label: "Payment Method",
      options: [
        { value: "banktransfer", label: "Bank Transfer" },
        { value: "cash", label: "Cash" },
        { value: "mobilemoney", label: "Mobile Money" },
      ],
    },
  ]

  return (
    <div>
      <TopNavigation
        breadcrumbs={[
          { label: "Dashboard", href: "/" },
          { label: "Loans", href: "/loans" },
          { label: "Repayments", href: "/loans/repayments" },
        ]}
        actions={
          <div className="flex items-center space-x-3">
            <Button variant="outline" size="sm">
              <Download className="h-4 w-4 mr-2" />
              Export
            </Button>
            <Button size="sm">
              <Calendar className="h-4 w-4 mr-2" />
              Schedule Payment
            </Button>
          </div>
        }
      />

      <div className="max-w-7xl mx-auto p-6 pt-20">
        <DataTable
          data={repayments}
          columns={columns}
          searchFields={["memberName", "memberNumber", "loanId", "receiptNumber"]}
          searchPlaceholder="Search by member name, number, loan ID, or receipt..."
          filters={filters}
          emptyMessage="No repayments found matching your criteria."
        />
      </div>
    </div>
  )
}
