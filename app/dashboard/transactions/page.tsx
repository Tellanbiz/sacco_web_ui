"use client"
import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { TopNavigation } from "@/components/top-navigation"
import { DataTable, type Column, type FilterOption, formatCurrency } from "@/components/data-table"
import { Calendar, Download } from "lucide-react"
import { getTransactionsAction } from "@/lib/services/transactions/action"
import type { Transaction } from "@/lib/services/transactions/models"

const getStatusBadge = (status: string) => {
  if (!status) return <Badge variant="secondary">Unknown</Badge>
  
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
  const [transactions, setTransactions] = useState<Transaction[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchTransactions = async () => {
      try {
        const data = await getTransactionsAction()
        setTransactions(data)
      } catch (error) {
        console.error("Failed to fetch transactions:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchTransactions()
  }, [])

  if (loading) {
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
          <div className="flex items-center justify-center h-64">
            <div className="text-muted-foreground">Loading transactions...</div>
          </div>
        </div>
      </div>
    )
  }

  const columns: Column<Transaction>[] = [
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
    {
      key: "amount",
      header: "Amount",
      width: "110px",
      className: "text-right",
      render: (transaction) => <span className="font-medium text-xs">{formatCurrency(transaction.amount)}</span>,
    },
    {
      key: "reference",
      header: "Reference",
      width: "100px",
      render: (transaction) => <span className="font-mono text-xs">{transaction.reference}</span>,
    },
  ]

  const filters: FilterOption[] = [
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
          { label: "Dashboard", href: "/dashboard" },
          { label: "Transactions", href: "/dashboard/transactions" },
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

      <div className="px-8 py-4 pt-20">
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
