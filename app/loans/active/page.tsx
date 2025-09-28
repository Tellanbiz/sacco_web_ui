"use client"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Eye, Calendar, AlertCircle } from "lucide-react"
import { TopNavigation } from "@/components/top-navigation"
import { DataTable, type Column, type FilterOption } from "@/components/data-table"
import { formatCurrency } from "@/utils/currency"

// Mock data for active loans
const activeLoans = [
  {
    id: "LN001",
    memberName: "John Doe",
    memberNumber: "M001",
    loanType: "Personal Loan",
    principalAmount: 500000,
    outstandingBalance: 350000,
    monthlyPayment: 45000,
    interestRate: 12,
    disbursementDate: "2024-01-15",
    maturityDate: "2025-01-15",
    nextPaymentDate: "2024-12-15",
    status: "Current",
    daysOverdue: 0,
    guarantor: "Jane Smith",
  },
  {
    id: "LN002",
    memberName: "Mary Johnson",
    memberNumber: "M002",
    loanType: "Business Loan",
    principalAmount: 1000000,
    outstandingBalance: 750000,
    monthlyPayment: 85000,
    interestRate: 15,
    disbursementDate: "2024-03-10",
    maturityDate: "2025-03-10",
    nextPaymentDate: "2024-12-10",
    status: "Current",
    daysOverdue: 0,
    guarantor: "Robert Wilson",
  },
  {
    id: "LN003",
    memberName: "David Wilson",
    memberNumber: "M003",
    loanType: "Emergency Loan",
    principalAmount: 200000,
    outstandingBalance: 120000,
    monthlyPayment: 25000,
    interestRate: 10,
    disbursementDate: "2024-06-01",
    maturityDate: "2024-12-01",
    nextPaymentDate: "2024-11-25",
    status: "Overdue",
    daysOverdue: 5,
    guarantor: "Sarah Davis",
  },
  {
    id: "LN004",
    memberName: "Sarah Davis",
    memberNumber: "M004",
    loanType: "Development Loan",
    principalAmount: 800000,
    outstandingBalance: 600000,
    monthlyPayment: 70000,
    interestRate: 14,
    disbursementDate: "2024-02-20",
    maturityDate: "2025-02-20",
    nextPaymentDate: "2024-12-20",
    status: "Current",
    daysOverdue: 0,
    guarantor: "Michael Brown",
  },
  {
    id: "LN005",
    memberName: "Michael Brown",
    memberNumber: "M005",
    loanType: "Personal Loan",
    principalAmount: 300000,
    outstandingBalance: 180000,
    monthlyPayment: 32000,
    interestRate: 12,
    disbursementDate: "2024-04-15",
    maturityDate: "2025-04-15",
    nextPaymentDate: "2024-12-05",
    status: "At Risk",
    daysOverdue: 15,
    guarantor: "Lisa Anderson",
  },
]

export default function ActiveLoansPage() {
  const getStatusBadge = (status: string, daysOverdue: number) => {
    switch (status) {
      case "Current":
        return <Badge className="bg-green-100 text-green-800 hover:bg-green-100">Current</Badge>
      case "Overdue":
        return <Badge className="bg-red-100 text-red-800 hover:bg-red-100">Overdue ({daysOverdue}d)</Badge>
      case "At Risk":
        return <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-100">At Risk ({daysOverdue}d)</Badge>
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
  }

  const columns: Column<(typeof activeLoans)[0]>[] = [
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
    { key: "loanType", header: "Loan Type" },
    {
      key: "principalAmount",
      header: "Principal Amount",
      render: (loan) => <span className="font-medium">{formatCurrency(loan.principalAmount)}</span>,
    },
    {
      key: "outstandingBalance",
      header: "Outstanding Balance",
      render: (loan) => <span className="font-medium text-red-600">{formatCurrency(loan.outstandingBalance)}</span>,
    },
    {
      key: "monthlyPayment",
      header: "Monthly Payment",
      render: (loan) => formatCurrency(loan.monthlyPayment),
    },
    {
      key: "interestRate",
      header: "Interest Rate",
      render: (loan) => `${loan.interestRate}%`,
    },
    {
      key: "nextPaymentDate",
      header: "Next Payment",
      render: (loan) => (
        <div className="flex items-center space-x-1">
          {loan.daysOverdue > 0 && <AlertCircle className="h-4 w-4 text-red-500" />}
          <span className={loan.daysOverdue > 0 ? "text-red-600" : ""}>
            {new Date(loan.nextPaymentDate).toLocaleDateString("en-US", {
              year: "numeric",
              month: "short",
              day: "numeric",
            })}
          </span>
        </div>
      ),
    },
    {
      key: "status",
      header: "Status",
      render: (loan) => getStatusBadge(loan.status, loan.daysOverdue),
    },
    {
      key: "actions",
      header: "Actions",
      render: () => (
        <div className="flex items-center space-x-2">
          <Button variant="ghost" size="sm">
            <Eye className="h-4 w-4" />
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
        { value: "current", label: "Current" },
        { value: "overdue", label: "Overdue" },
        { value: "at risk", label: "At Risk" },
      ],
    },
    {
      key: "loanType",
      label: "Loan Type",
      options: [
        { value: "Personal Loan", label: "Personal Loan" },
        { value: "Business Loan", label: "Business Loan" },
        { value: "Emergency Loan", label: "Emergency Loan" },
        { value: "Development Loan", label: "Development Loan" },
      ],
    },
  ]

  return (
    <div>
      <TopNavigation
        breadcrumbs={[
          { label: "Dashboard", href: "/" },
          { label: "Loans", href: "/loans" },
          { label: "Active Loans", href: "/loans/active" },
        ]}
        actions={
          <div className="flex items-center space-x-3">
            <Button variant="outline" size="sm">
              <Calendar className="h-4 w-4 mr-2" />
              Payment Schedule
            </Button>
            <Button size="sm">
              <Eye className="h-4 w-4 mr-2" />
              Generate Report
            </Button>
          </div>
        }
      />

      <div className="max-w-7xl mx-auto p-6 pt-20">
        <DataTable
          data={activeLoans}
          columns={columns}
          searchFields={["memberName", "memberNumber", "id"]}
          searchPlaceholder="Search by member name, number, or loan ID..."
          filters={filters}
          emptyMessage="No active loans found matching your criteria."
        />
      </div>
    </div>
  )
}
