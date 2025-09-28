"use client"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { TopNavigation } from "@/components/top-navigation"
import { DataTable, type Column, type FilterOption, formatCurrency } from "@/components/data-table"
import { Calendar, Download } from "lucide-react"

const transactions = [
  {
    id: "TXN001",
    date: "2024-01-15",
    time: "10:30 AM",
    member: "John Doe",
    memberId: "M001",
    type: "deposit",
    category: "Savings",
    amount: 50000,
    balance: 150000,
    reference: "DEP001",
    status: "Completed",
    description: "Monthly savings deposit",
  },
  {
    id: "TXN002",
    date: "2024-01-15",
    time: "11:45 AM",
    member: "Jane Smith",
    memberId: "M002",
    type: "withdrawal",
    category: "Savings",
    amount: 25000,
    balance: 75000,
    reference: "WTH001",
    status: "Completed",
    description: "Emergency withdrawal",
  },
  {
    id: "TXN003",
    date: "2024-01-15",
    time: "02:15 PM",
    member: "Mike Johnson",
    memberId: "M003",
    type: "transfer_out",
    category: "Internal",
    amount: 30000,
    balance: 120000,
    reference: "TRF001",
    status: "Pending",
    description: "Transfer to shares account",
  },
  {
    id: "TXN004",
    date: "2024-01-14",
    time: "09:20 AM",
    member: "Sarah Wilson",
    memberId: "M004",
    type: "loan_repayment",
    category: "Loan",
    amount: 15000,
    balance: 85000,
    reference: "LPN001",
    status: "Completed",
    description: "Monthly loan repayment",
  },
  {
    id: "TXN005",
    date: "2024-01-14",
    time: "03:30 PM",
    member: "David Brown",
    memberId: "M005",
    type: "loan_disbursement",
    category: "Loan",
    amount: 100000,
    balance: 200000,
    reference: "LDB001",
    status: "Completed",
    description: "Personal loan disbursement",
  },
  {
    id: "TXN006",
    date: "2024-01-13",
    time: "01:15 PM",
    member: "Alice Cooper",
    memberId: "M006",
    type: "interest",
    category: "Savings",
    amount: 2500,
    balance: 52500,
    reference: "INT001",
    status: "Completed",
    description: "Monthly interest credit",
  },
  {
    id: "TXN007",
    date: "2024-01-13",
    time: "04:20 PM",
    member: "Bob Wilson",
    memberId: "M007",
    type: "fee",
    category: "Service",
    amount: 500,
    balance: 49500,
    reference: "FEE001",
    status: "Completed",
    description: "Account maintenance fee",
  },
  {
    id: "TXN008",
    date: "2024-01-12",
    time: "11:30 AM",
    member: "Carol Davis",
    memberId: "M008",
    type: "transfer_in",
    category: "External",
    amount: 75000,
    balance: 125000,
    reference: "TRI001",
    status: "Completed",
    description: "External transfer received",
  },
  {
    id: "TXN009",
    date: "2024-01-12",
    time: "02:45 PM",
    member: "Daniel Lee",
    memberId: "M009",
    type: "dividend",
    category: "Shares",
    amount: 8000,
    balance: 58000,
    reference: "DIV001",
    status: "Completed",
    description: "Annual dividend payment",
  },
  {
    id: "TXN010",
    date: "2024-01-11",
    time: "10:15 AM",
    member: "Eva Martinez",
    memberId: "M010",
    type: "adjustment",
    category: "Correction",
    amount: 1200,
    balance: 51200,
    reference: "ADJ001",
    status: "Completed",
    description: "Balance adjustment - system correction",
  },
]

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

const getTypeBadge = (type: string) => {
  switch (type) {
    case "deposit":
      return <Badge className="bg-blue-100 text-blue-800 hover:bg-blue-100">Deposit</Badge>
    case "withdrawal":
      return <Badge className="bg-orange-100 text-orange-800 hover:bg-orange-100">Withdrawal</Badge>
    case "transfer_out":
      return <Badge className="bg-purple-100 text-purple-800 hover:bg-purple-100">Transfer Out</Badge>
    case "transfer_in":
      return <Badge className="bg-indigo-100 text-indigo-800 hover:bg-indigo-100">Transfer In</Badge>
    case "loan_repayment":
      return <Badge className="bg-green-100 text-green-800 hover:bg-green-100">Loan Repayment</Badge>
    case "loan_disbursement":
      return <Badge className="bg-emerald-100 text-emerald-800 hover:bg-emerald-100">Loan Disbursement</Badge>
    case "interest":
      return <Badge className="bg-cyan-100 text-cyan-800 hover:bg-cyan-100">Interest</Badge>
    case "fee":
      return <Badge className="bg-red-100 text-red-800 hover:bg-red-100">Fee</Badge>
    case "dividend":
      return <Badge className="bg-pink-100 text-pink-800 hover:bg-pink-100">Dividend</Badge>
    case "adjustment":
      return <Badge className="bg-gray-100 text-gray-800 hover:bg-gray-100">Adjustment</Badge>
    default:
      return <Badge variant="secondary">{type}</Badge>
  }
}

export default function AllTransactionsPage() {
  const columns: Column<(typeof transactions)[0]>[] = [
    { key: "id", header: "Transaction ID", className: "font-medium", width: "100px" },
    {
      key: "date",
      header: "Date & Time",
      width: "120px",
      render: (transaction) => (
        <div>
          <div className="font-medium text-xs">{transaction.date}</div>
          <div className="text-xs text-muted-foreground">{transaction.time}</div>
        </div>
      ),
    },
    {
      key: "member",
      header: "Member",
      width: "140px",
      render: (transaction) => (
        <div>
          <div className="font-medium text-xs">{transaction.member}</div>
          <div className="text-xs text-muted-foreground">{transaction.memberId}</div>
        </div>
      ),
    },
    {
      key: "type",
      header: "Type",
      width: "130px",
      render: (transaction) => getTypeBadge(transaction.type),
    },
    { key: "category", header: "Category", width: "100px" },
    {
      key: "amount",
      header: "Amount",
      width: "110px",
      className: "text-right",
      render: (transaction) => <span className="font-medium text-xs">{formatCurrency(transaction.amount)}</span>,
    },
    {
      key: "balance",
      header: "Balance",
      width: "110px",
      className: "text-right",
      render: (transaction) => <span className="text-xs">{formatCurrency(transaction.balance)}</span>,
    },
    {
      key: "reference",
      header: "Reference",
      width: "100px",
      render: (transaction) => <span className="font-mono text-xs">{transaction.reference}</span>,
    },
    {
      key: "status",
      header: "Status",
      width: "100px",
      render: (transaction) => getStatusBadge(transaction.status),
    },
    {
      key: "description",
      header: "Description",
      width: "180px",
      render: (transaction) => <span className="text-xs truncate max-w-xs">{transaction.description}</span>,
    },
  ]

  const filters: FilterOption[] = [
    {
      key: "status",
      label: "Status",
      placeholder: "Filter by status",
      options: [
        { value: "completed", label: "Completed" },
        { value: "pending", label: "Pending" },
        { value: "failed", label: "Failed" },
      ],
    },
    {
      key: "type",
      label: "Type",
      placeholder: "Filter by type",
      options: [
        { value: "deposit", label: "Deposit" },
        { value: "withdrawal", label: "Withdrawal" },
        { value: "transfer_out", label: "Transfer Out" },
        { value: "transfer_in", label: "Transfer In" },
        { value: "loan_repayment", label: "Loan Repayment" },
        { value: "loan_disbursement", label: "Loan Disbursement" },
        { value: "interest", label: "Interest" },
        { value: "fee", label: "Fee" },
        { value: "dividend", label: "Dividend" },
        { value: "adjustment", label: "Adjustment" },
      ],
    },
  ]

  return (
    <div className="flex-1">
      <TopNavigation
        breadcrumbs={[
          { label: "Dashboard", href: "/" },
          { label: "Transactions", href: "/transactions" },
          { label: "All Transactions" },
        ]}
        actions={
          <>
            <Button variant="outline" size="sm">
              <Calendar className="h-4 w-4 mr-2" />
              Date Range
            </Button>
            <Button variant="outline" size="sm">
              <Download className="h-4 w-4 mr-2" />
              Export
            </Button>
          </>
        }
      />

      <div className="max-w-7xl mx-auto p-4 pt-20">
        <DataTable
          data={transactions}
          columns={columns}
          searchFields={["member", "memberId", "reference", "id"]}
          searchPlaceholder="Search by member, ID, or reference..."
          filters={filters}
          emptyMessage="No transactions found matching your criteria."
        />
      </div>
    </div>
  )
}
