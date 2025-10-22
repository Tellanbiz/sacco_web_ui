"use client";

import { useEffect, useState } from "react";
import { Badge } from "@/components/ui/badge";
import {
  DataTable,
  type Column,
  type FilterOption,
} from "@/components/data-table";
import { formatCurrency } from "@/utils/currency";
import { getActiveLoans } from "@/lib/services/loans/get";
import type { LoanPayment } from "@/lib/services/loans/data";
import { useRouter } from "next/navigation";

interface LoanPaymentsTableProps {
  activeTab: "pending" | "paid" | "overdue";
}

const getStatusBadge = (status: "pending" | "paid" | "overdue") => {
  switch (status) {
    case "pending":
      return (
        <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-100">
          Pending
        </Badge>
      );
    case "paid":
      return (
        <Badge className="bg-green-100 text-green-800 hover:bg-green-100">
          Paid
        </Badge>
      );
    case "overdue":
      return (
        <Badge className="bg-red-100 text-red-800 hover:bg-red-100">
          Overdue
        </Badge>
      );
    default:
      return <Badge variant="secondary">{status}</Badge>;
  }
};

export default function LoanPaymentsTable({
  activeTab,
}: LoanPaymentsTableProps) {
  const router = useRouter();
  const [payments, setPayments] = useState<LoanPayment[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPayments = async () => {
      try {
        setLoading(true);
        const data = await getActiveLoans(activeTab);
        setPayments(data);
      } catch (error) {
        console.error("Failed to fetch loan payments:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchPayments();
  }, [activeTab]);

  const columns: Column<LoanPayment>[] = [
    {
      key: "id",
      header: "Payment ID",
      className: "font-medium",
      render: (payment) => `#${payment.id}`,
      exportValue: (payment) => `#${payment.id}`,
    },
    {
      key: "member",
      header: "Member",
      render: (payment) => (
        <div>
          <button
            className="font-medium text-sm text-blue-600 hover:text-blue-700 underline text-left"
            onClick={(e) => {
              e.stopPropagation();
              router.push(`/dashboard/members/${payment.member.id}`);
            }}
          >
            {payment.member.full_name}
          </button>
        </div>
      ),
      exportValue: (payment) => payment.member.full_name,
    },
    {
      key: "loan_application",
      header: "Loan Details",
      render: (payment) => (
        <div>
          <button
            className="font-medium text-sm text-blue-600 hover:text-blue-700 underline text-left"
            onClick={(e) => {
              e.stopPropagation();
              router.push(`/dashboard/loans/${payment.loan_application.id}`);
            }}
          >
            Loan #{payment.loan_application.id}
          </button>
        </div>
      ),
      exportValue: (payment) => `Loan #${payment.loan_application.id}`,
    },
    {
      key: "due_date",
      header: "Due Date",
      render: (payment) => new Date(payment.due_date).toLocaleDateString(),
      exportValue: (payment) => new Date(payment.due_date).toLocaleDateString(),
    },
    {
      key: "amount_due",
      header: "Amount Due",
      render: (payment) => (
        <span className="font-medium">
          {formatCurrency(payment.amount_due)}
        </span>
      ),
      exportValue: (payment) => formatCurrency(payment.amount_due),
    },
    {
      key: "amount_paid",
      header: "Amount Paid",
      render: (payment) => (
        <span className="font-medium text-green-600">
          {formatCurrency(payment.amount_paid)}
        </span>
      ),
      exportValue: (payment) => formatCurrency(payment.amount_paid),
    },
    {
      key: "status",
      header: "Status",
      render: (payment) => getStatusBadge(payment.status),
      exportValue: (payment) => payment.status.charAt(0).toUpperCase() + payment.status.slice(1),
    },
  ];

  const filters: FilterOption[] = [];

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-gray-500">Loading payments...</div>
      </div>
    );
  }

  return (
    <DataTable
      data={payments}
      columns={columns}
      searchFields={["id"]}
      searchPlaceholder="Search by payment ID..."
      filters={filters}
      emptyMessage={`No ${activeTab} payments found.`}
      exportFilename={`loan-payments-${activeTab}.pdf`}
      exportTitle={`Loan Payments - ${activeTab.charAt(0).toUpperCase() + activeTab.slice(1)}`}
    />
  );
}
