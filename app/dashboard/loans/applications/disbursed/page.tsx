"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Eye, Download, Plus } from "lucide-react";
import {
  DataTable,
  type Column,
  type FilterOption,
  formatCurrency,
} from "@/components/data-table";
import { useRouter } from "next/navigation";
import {
  getLoanApplicationsAction,
} from "@/lib/services/loans/actions";
import { LoanApplication } from "@/lib/services/loans/data";
import { toast } from "@/hooks/use-toast";

const getStatusBadge = (status: string) => {
  switch (status) {
    case "disbursed":
      return (
        <Badge className="bg-green-100 text-green-800 hover:bg-green-100">
          Disbursed
        </Badge>
      );
    case "active":
      return (
        <Badge className="bg-blue-100 text-blue-800 hover:bg-blue-100">
          Active
        </Badge>
      );
    case "completed":
      return (
        <Badge className="bg-gray-100 text-gray-800 hover:bg-gray-100">
          Completed
        </Badge>
      );
    default:
      return <Badge variant="secondary">{status}</Badge>;
  }
};

export default function DisbursedLoansPage() {
  const router = useRouter();
  const [loans, setLoans] = useState<LoanApplication[]>([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState<
    "none" | "disbursed" | "active" | "completed"
  >("none");

  useEffect(() => {
    const fetchDisbursedLoans = async () => {
      try {
        const data = await getLoanApplicationsAction("disbursed");
        setLoans(data);
      } catch (error) {
        console.error("Failed to fetch disbursed loans:", error);
        toast({
          title: "Error",
          description: "Failed to load disbursed loans",
          variant: "destructive",
        });
      } finally {
        setLoading(false);
      }
    };
    fetchDisbursedLoans();
  }, [statusFilter]);

  const columns: Column<LoanApplication>[] = [
    { key: "id", header: "ID", className: "font-medium", width: "80px" },
    {
      key: "member",
      header: "Member",
      width: "150px",
      render: (loan) => (
        <div>
          <div className="font-medium text-sm">
            {loan.member.full_name}
          </div>
          <div className="text-sm text-muted-foreground">
            ID: {loan.member.id}
          </div>
        </div>
      ),
    },
    {
      key: "loan_type",
      header: "Type",
      width: "120px",
      render: (loan) => loan.loan_type.name,
    },
    {
      key: "amount_requested",
      header: "Amount",
      width: "100px",
      render: (loan) => (
        <span className="font-medium text-sm">
          {formatCurrency(loan.amount_requested)}
        </span>
      ),
    },
    { key: "purpose", header: "Purpose", width: "120px" },
    {
      key: "disbursed_at",
      header: "Disbursed Date",
      width: "120px",
      render: (loan) =>
        loan.disbursed_at
          ? new Date(loan.disbursed_at).toLocaleDateString("en-US", {
              month: "short",
              day: "numeric",
              year: "numeric",
            })
          : "N/A",
    },
    {
      key: "status",
      header: "Status",
      width: "100px",
      render: (loan) => getStatusBadge(loan.status),
    },
    {
      key: "actions",
      header: "Actions",
      width: "120px",
      render: (loan) => (
        <div className="flex items-center space-x-2">
          <Button
            variant="ghost"
            size="sm"
            className="h-8 w-8 p-0"
            onClick={(e) => {
              e.stopPropagation();
              router.push(`/loans/info/${loan.id}`);
            }}
          >
            <Eye className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            className="h-8 w-8 p-0 text-blue-600 hover:text-blue-700"
            onClick={(e) => {
              e.stopPropagation();
              // Handle download/export functionality
              console.log("Download loan details:", loan.id);
            }}
          >
            <Download className="h-4 w-4" />
          </Button>
        </div>
      ),
    },
  ];

  const filters: FilterOption[] = [
    {
      key: "status",
      label: "Status",
      placeholder: "Filter by status",
      options: [
        { value: "none", label: "All" },
        { value: "disbursed", label: "Disbursed" },
        { value: "active", label: "Active" },
        { value: "completed", label: "Completed" },
      ],
    },
  ];

  const handleRowClick = (loan: LoanApplication) => {
    router.push(`/loans/info/${loan.id}`);
  };

  const handleFilterChange = (key: string, value: string) => {
    if (key === "status") {
      setStatusFilter(
        value as
          | "none"
          | "disbursed"
          | "active"
          | "completed"
      );
    }
  };

  return (
    <div className="px-8 py-4">
      <div>
        <DataTable
          data={loans}
          columns={columns}
          searchFields={["member.full_name", "id"]}
          searchPlaceholder="Search by name or loan ID..."
          filters={filters}
          emptyMessage="No disbursed loans found matching your criteria."
          onRowClick={handleRowClick}
          onFilterChange={handleFilterChange}
          loading={loading}
        />
      </div>
    </div>
  );
}