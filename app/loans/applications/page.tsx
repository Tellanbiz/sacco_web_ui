"use client"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Eye, CheckCircle, XCircle, Plus } from "lucide-react"
import { TopNavigation } from "@/components/top-navigation"
import { DataTable, type Column, type FilterOption, formatCurrency } from "@/components/data-table"
import { useRouter } from "next/navigation"

// Mock data for loan applications
const loanApplications = [
  {
    id: "LA001",
    memberName: "John Doe",
    memberNumber: "M001",
    loanType: "Personal Loan",
    requestedAmount: 50000,
    purpose: "Business Expansion",
    applicationDate: "2024-01-15",
    status: "pending",
    guarantors: 2,
    collateral: "Property Title",
    monthlyIncome: 75000,
    creditScore: 720,
  },
  {
    id: "LA002",
    memberName: "Jane Smith",
    memberNumber: "M002",
    loanType: "Emergency Loan",
    requestedAmount: 25000,
    purpose: "Medical Emergency",
    applicationDate: "2024-01-14",
    status: "approved",
    guarantors: 1,
    collateral: "Salary Assignment",
    monthlyIncome: 45000,
    creditScore: 680,
  },
  {
    id: "LA003",
    memberName: "Mike Johnson",
    memberNumber: "M003",
    loanType: "Development Loan",
    requestedAmount: 100000,
    purpose: "Home Construction",
    applicationDate: "2024-01-13",
    status: "rejected",
    guarantors: 3,
    collateral: "Land Title",
    monthlyIncome: 120000,
    creditScore: 650,
  },
  {
    id: "LA004",
    memberName: "Sarah Wilson",
    memberNumber: "M004",
    loanType: "School Fees Loan",
    requestedAmount: 35000,
    purpose: "Education",
    applicationDate: "2024-01-12",
    status: "under_review",
    guarantors: 2,
    collateral: "Salary Assignment",
    monthlyIncome: 60000,
    creditScore: 700,
  },
  {
    id: "LA005",
    memberName: "David Brown",
    memberNumber: "M005",
    loanType: "Asset Financing",
    requestedAmount: 80000,
    purpose: "Vehicle Purchase",
    applicationDate: "2024-01-11",
    status: "pending",
    guarantors: 2,
    collateral: "Vehicle Logbook",
    monthlyIncome: 90000,
    creditScore: 740,
  },
]

const getStatusBadge = (status: string) => {
  switch (status) {
    case "approved":
      return <Badge className="bg-green-100 text-green-800 hover:bg-green-100">Approved</Badge>
    case "rejected":
      return <Badge className="bg-red-100 text-red-800 hover:bg-red-100">Rejected</Badge>
    case "pending":
      return <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-100">Pending</Badge>
    case "under_review":
      return <Badge className="bg-blue-100 text-blue-800 hover:bg-blue-100">Under Review</Badge>
    default:
      return <Badge variant="secondary">{status}</Badge>
  }
}

export default function LoanApplicationsPage() {
  const router = useRouter()

  const columns: Column<(typeof loanApplications)[0]>[] = [
    { key: "id", header: "ID", className: "font-medium", width: "80px" },
    {
      key: "memberName",
      header: "Member",
      width: "150px",
      render: (application) => (
        <div>
          <div className="font-medium text-xs">{application.memberName}</div>
          <div className="text-xs text-muted-foreground">{application.memberNumber}</div>
        </div>
      ),
    },
    { key: "loanType", header: "Type", width: "120px" },
    {
      key: "requestedAmount",
      header: "Amount",
      width: "100px",
      render: (application) => (
        <span className="font-medium text-xs">{formatCurrency(application.requestedAmount)}</span>
      ),
    },
    { key: "purpose", header: "Purpose", width: "120px" },
    {
      key: "applicationDate",
      header: "Date",
      width: "90px",
      render: (application) =>
        new Date(application.applicationDate).toLocaleDateString("en-US", { month: "short", day: "numeric" }),
    },
    {
      key: "status",
      header: "Status",
      width: "100px",
      render: (application) => getStatusBadge(application.status),
    },
    { key: "guarantors", header: "Guarantors", width: "80px" },
    {
      key: "actions",
      header: "Actions",
      width: "120px",
      render: (application) => (
        <div className="flex items-center space-x-1">
          <Button
            variant="ghost"
            size="sm"
            className="h-7 w-7 p-0"
            onClick={(e) => {
              e.stopPropagation() // Prevent row click when clicking action button
              router.push(`/loans/info/${application.id}`)
            }}
          >
            <Eye className="h-3 w-3" />
          </Button>
          {application.status === "pending" && (
            <>
              <Button variant="ghost" size="sm" className="h-7 w-7 p-0 text-green-600 hover:text-green-700">
                <CheckCircle className="h-3 w-3" />
              </Button>
              <Button variant="ghost" size="sm" className="h-7 w-7 p-0 text-red-600 hover:text-red-700">
                <XCircle className="h-3 w-3" />
              </Button>
            </>
          )}
        </div>
      ),
    },
  ]

  const filters: FilterOption[] = [
    {
      key: "status",
      label: "Status",
      placeholder: "Filter by status",
      options: [
        { value: "pending", label: "Pending" },
        { value: "under_review", label: "Under Review" },
        { value: "approved", label: "Approved" },
        { value: "rejected", label: "Rejected" },
      ],
    },
    {
      key: "loanType",
      label: "Loan Type",
      placeholder: "Filter by loan type",
      options: [
        { value: "Personal Loan", label: "Personal Loan" },
        { value: "Emergency Loan", label: "Emergency Loan" },
        { value: "Development Loan", label: "Development Loan" },
        { value: "School Fees Loan", label: "School Fees Loan" },
        { value: "Asset Financing", label: "Asset Financing" },
      ],
    },
  ]

  const handleRowClick = (application: (typeof loanApplications)[0]) => {
    router.push(`/loans/info/${application.id}`)
  }

  return (
    <div>
      <TopNavigation
        breadcrumbs={[
          { label: "Dashboard", href: "/" },
          { label: "Loans", href: "/loans" },
          { label: "Applications", href: "/loans/applications" },
        ]}
        actions={
          <Button size="sm" className="bg-gray-900 hover:bg-gray-800">
            <Plus className="h-4 w-4 mr-2" />
            New Application
          </Button>
        }
      />

      <div className="max-w-7xl mx-auto p-6 pt-20">
        <DataTable
          data={loanApplications}
          columns={columns}
          searchFields={["memberName", "memberNumber", "id"]}
          searchPlaceholder="Search by name, member number, or application ID..."
          filters={filters}
          emptyMessage="No loan applications found matching your criteria."
          onRowClick={handleRowClick}
        />
      </div>
    </div>
  )
}
