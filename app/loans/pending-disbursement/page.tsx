"use client"

import { Button } from "@/components/ui/button"
import { Eye, Calendar, Banknote } from "lucide-react"
import { TopNavigation } from "@/components/top-navigation"
import { DataTable, type Column, type FilterOption } from "@/components/data-table"
import { formatCurrency } from "@/utils/currency"

// Mock data for loans pending disbursement
const pendingDisbursementLoans = [
  {
    id: "LN006",
    memberName: "Alice Cooper",
    memberNumber: "M006",
    loanType: "Personal Loan",
    approvedAmount: 400000,
    interestRate: 12,
    approvalDate: "2024-11-20",
    loanOfficer: "James Wilson",
    guarantor: "Bob Johnson",
    status: "Approved",
  },
  {
    id: "LN007",
    memberName: "Robert Taylor",
    memberNumber: "M007",
    loanType: "Business Loan",
    approvedAmount: 1200000,
    interestRate: 15,
    approvalDate: "2024-11-18",
    loanOfficer: "Sarah Mitchell",
    guarantor: "Emma Davis",
    status: "Approved",
  },
  {
    id: "LN008",
    memberName: "Emma Wilson",
    memberNumber: "M008",
    loanType: "Emergency Loan",
    approvedAmount: 150000,
    interestRate: 10,
    approvalDate: "2024-11-22",
    loanOfficer: "Michael Brown",
    guarantor: "David Lee",
    status: "Approved",
  },
  {
    id: "LN009",
    memberName: "James Anderson",
    memberNumber: "M009",
    loanType: "Development Loan",
    approvedAmount: 900000,
    interestRate: 14,
    approvalDate: "2024-11-19",
    loanOfficer: "Lisa Thompson",
    guarantor: "Mark Wilson",
    status: "Approved",
  },
  {
    id: "LN010",
    memberName: "Lisa Martinez",
    memberNumber: "M010",
    loanType: "Personal Loan",
    approvedAmount: 350000,
    interestRate: 12,
    approvalDate: "2024-11-21",
    loanOfficer: "John Davis",
    guarantor: "Anna Smith",
    status: "Approved",
  },
]

export default function PendingDisbursementPage() {
  const columns: Column<(typeof pendingDisbursementLoans)[0]>[] = [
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
      key: "approvedAmount",
      header: "Approved Amount",
      render: (loan) => <span className="font-medium text-green-600">{formatCurrency(loan.approvedAmount)}</span>,
    },
    {
      key: "interestRate",
      header: "Interest Rate",
      render: (loan) => `${loan.interestRate}%`,
    },
    {
      key: "approvalDate",
      header: "Approval Date",
      render: (loan) =>
        new Date(loan.approvalDate).toLocaleDateString("en-US", {
          year: "numeric",
          month: "short",
          day: "numeric",
        }),
    },
    {
      key: "loanOfficer",
      header: "Loan Officer",
      render: (loan) => <span className="text-sm">{loan.loanOfficer}</span>,
    },
    {
      key: "actions",
      header: "Actions",
      render: () => (
        <div className="flex items-center space-x-2">
          <Button variant="ghost" size="sm">
            <Eye className="h-4 w-4" />
          </Button>
          <Button
            variant="outline"
            size="sm"
            className="text-green-600 border-green-200 hover:bg-green-50 bg-transparent"
          >
            <Banknote className="h-4 w-4 mr-1" />
            Disburse
          </Button>
        </div>
      ),
    },
  ]

  const filters: FilterOption[] = [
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
          { label: "Pending Disbursement", href: "/loans/pending-disbursement" },
        ]}
        actions={
          <div className="flex items-center space-x-3">
            <Button variant="outline" size="sm">
              <Calendar className="h-4 w-4 mr-2" />
              Disbursement Schedule
            </Button>
            <Button size="sm" className="bg-green-600 hover:bg-green-700">
              <Banknote className="h-4 w-4 mr-2" />
              Bulk Disburse
            </Button>
          </div>
        }
      />

      <div className="max-w-7xl mx-auto p-6 pt-20">
        <DataTable
          data={pendingDisbursementLoans}
          columns={columns}
          searchFields={["memberName", "memberNumber", "id", "loanOfficer"]}
          searchPlaceholder="Search by member name, number, loan ID, or officer..."
          filters={filters}
          emptyMessage="No loans pending disbursement found matching your criteria."
        />
      </div>
    </div>
  )
}
