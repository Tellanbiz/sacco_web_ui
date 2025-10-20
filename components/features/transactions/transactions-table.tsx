"use client";

import { useState, useEffect } from "react";
import { Badge } from "@/components/ui/badge";
import {
  DataTable,
  type Column,
  type FilterOption,
  formatCurrency,
} from "@/components/data-table";
import type { Transaction } from "@/lib/services/transactions/models";
import { getTransactions } from "@/lib/services/transactions/get";
import { formatKenyanDate } from "@/lib/shared/utils";
import { useRouter } from "next/navigation";

const getStatusBadge = (status: string) => {
  if (!status) return <Badge variant="secondary">Unknown</Badge>;

  switch (status.toLowerCase()) {
    case "completed":
      return (
        <Badge className="bg-green-100 text-green-800 hover:bg-green-100">
          Completed
        </Badge>
      );
    case "pending":
      return (
        <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-100">
          Pending
        </Badge>
      );
    case "failed":
      return (
        <Badge className="bg-red-100 text-red-800 hover:bg-red-100">
          Failed
        </Badge>
      );
    default:
      return <Badge variant="secondary">{status}</Badge>;
  }
};

const getTypeBadge = (type: string) => {
  switch (type) {
    case "deposit":
      return (
        <Badge className="bg-blue-100 text-blue-800 hover:bg-blue-100">
          Deposit
        </Badge>
      );
    case "withdrawal":
      return (
        <Badge className="bg-orange-100 text-orange-800 hover:bg-orange-100">
          Withdrawal
        </Badge>
      );
    case "transfer_out":
      return (
        <Badge className="bg-purple-100 text-purple-800 hover:bg-purple-100">
          Transfer Out
        </Badge>
      );
    case "transfer_in":
      return (
        <Badge className="bg-indigo-100 text-indigo-800 hover:bg-indigo-100">
          Transfer In
        </Badge>
      );
    case "loan_repayment":
      return (
        <Badge className="bg-green-100 text-green-800 hover:bg-green-100">
          Loan Repayment
        </Badge>
      );
    case "loan_disbursement":
      return (
        <Badge className="bg-emerald-100 text-emerald-800 hover:bg-emerald-100">
          Loan Disbursement
        </Badge>
      );
    case "interest":
      return (
        <Badge className="bg-cyan-100 text-cyan-800 hover:bg-cyan-100">
          Interest
        </Badge>
      );
    case "fee":
      return (
        <Badge className="bg-red-100 text-red-800 hover:bg-red-100">Fee</Badge>
      );
    case "dividend":
      return (
        <Badge className="bg-pink-100 text-pink-800 hover:bg-pink-100">
          Dividend
        </Badge>
      );
    case "adjustment":
      return (
        <Badge className="bg-gray-100 text-gray-800 hover:bg-gray-100">
          Adjustment
        </Badge>
      );
    default:
      return <Badge variant="secondary">{type}</Badge>;
  }
};

interface TransactionsTableProps {
  activeTab?: "all" | "deposit" | "withdrawal" | "interest" | "fee" | "loan_disbursement" | "loan_repayment" | "transfer_in" | "transfer_out" | "dividend" | "adjustment";
}

export default function TransactionsTable({ activeTab = "all" }: TransactionsTableProps) {
  const router = useRouter();
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [filteredTransactions, setFilteredTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTransactions = async () => {
      try {
        const data = await getTransactions();
        
        // Filter transactions based on activeTab
        let filtered = data;
        if (activeTab !== "all") {
          filtered = data.filter(t => t.transaction_type === activeTab);
        }
        
        setTransactions(data);
        setFilteredTransactions(filtered);
      } catch (error) {
        console.error("Failed to fetch transactions:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchTransactions();
  }, [activeTab]);

  const columns: Column<Transaction>[] = [
    {
      key: "id",
      header: "Transaction ID",
      className: "font-medium",
      width: "100px",
    },
    {
      key: "member",
      header: "Member",
      width: "160px",
      render: (transaction) => (
        <div>
          <button
            className="font-medium text-sm text-blue-600 hover:text-blue-700 underline text-left"
            onClick={(e) => {
              e.stopPropagation();
              router.push(`/dashboard/members/${transaction.member.id}`);
            }}
          >
            {transaction.member.full_name}
          </button>
        </div>
      ),
    },
    {
      key: "transaction_type",
      header: "Type",
      width: "140px",
      render: (transaction) => getTypeBadge(transaction.transaction_type),
    },
    {
      key: "amount",
      header: "Amount",
      width: "120px",
      className: "text-right",
      render: (transaction) => (
        <span className="font-medium text-sm">
          {formatCurrency(transaction.amount)}
        </span>
      ),
    },
    {
      key: "account",
      header: "Account",
      width: "120px",
      render: (transaction) => (
        <div>
          <div className="font-medium text-sm">
            {transaction.account.name || "N/A"}
          </div>
        </div>
      ),
    },
    {
      key: "initiator",
      header: "Initiator",
      width: "120px",
      render: (transaction) => (
        <span className="text-sm">{transaction.initiator}</span>
      ),
    },
    {
      key: "created_at",
      header: "Created At",
      width: "140px",
      render: (transaction) => (
        <div>
          <div className="text-sm text-muted-foreground">
            {formatKenyanDate(transaction.created_at)}{" "}
            {new Date(transaction.created_at).toLocaleTimeString("en-KE", {
              hour: "numeric",
              minute: "2-digit",
              hour12: true,
            })}
          </div>
        </div>
      ),
    },
  ];

  const filters: FilterOption[] = [
    {
      key: "transaction_type",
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
  ];

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-muted-foreground">Loading transactions...</div>
      </div>
    );
  }

  return (
    <DataTable
      data={filteredTransactions}
      columns={columns}
      searchFields={["id", "initiator"]}
      searchPlaceholder="Search by transaction ID or initiator..."
      filters={filters}
      emptyMessage={`No ${activeTab === "all" ? "" : activeTab.replace("_", " ")} transactions found.`}
    />
  );
}
