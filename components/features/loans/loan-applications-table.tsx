"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Eye } from "lucide-react";
import {
  DataTable,
  type Column,
  type FilterOption,
  formatCurrency,
} from "@/components/data-table";
import { useRouter } from "next/navigation";
import { getLoanApplicationsAction } from "@/lib/services/loans/actions";
import { LoanApplication } from "@/lib/services/loans/data";
import { toast } from "@/hooks/use-toast";

const getStatusBadge = (status: string) => {
  switch (status) {
    case "approved":
      return (
        <Badge className="bg-green-100 text-green-800 hover:bg-green-100">
          Approved
        </Badge>
      );
    case "rejected":
      return (
        <Badge className="bg-red-100 text-red-800 hover:bg-red-100">
          Rejected
        </Badge>
      );
    case "pending":
      return (
        <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-100">
          Pending
        </Badge>
      );
    case "under_review":
      return (
        <Badge className="bg-blue-100 text-blue-800 hover:bg-blue-100">
          Under Review
        </Badge>
      );
    default:
      return <Badge variant="secondary">{status}</Badge>;
  }
};

interface LoanApplicationsTableProps {
  statusFilter?: "none" | "pending" | "approved" | "rejected" | "cancelled" | "disbursed";
  onFilterChange?: (key: string, value: string) => void;
}

export default function LoanApplicationsTable({
  statusFilter = "none",
  onFilterChange
}: LoanApplicationsTableProps) {
  const router = useRouter();
  const [applications, setApplications] = useState<LoanApplication[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentStatusFilter, setCurrentStatusFilter] = useState(statusFilter);

  useEffect(() => {
    const fetchApplications = async () => {
      try {
        const data = await getLoanApplicationsAction(currentStatusFilter);
        setApplications(data);
      } catch (error) {
        console.error("Failed to fetch loan applications:", error);
        toast({
          title: "Error",
          description: "Failed to load loan applications",
          variant: "destructive",
        });
      } finally {
        setLoading(false);
      }
    };
    fetchApplications();
  }, [currentStatusFilter]);

  const columns: Column<LoanApplication>[] = [
    { key: "id", header: "ID", className: "font-medium", width: "60px" },
    {
      key: "member",
      header: "Member",
      width: "140px",
      render: (application) => (
        <div>
          <button
            className="font-medium text-sm text-blue-600 hover:text-blue-700 underline text-left"
            onClick={(e) => {
              e.stopPropagation();
              router.push(`/dashboard/members/${application.member.id}`);
            }}
          >
            {application.member.full_name}
          </button>
        </div>
      ),
    },
    {
      key: "loan_type",
      header: "Type",
      width: "100px",
      render: (application) => (
        <span className="text-sm">{application.loan_type.name}</span>
      ),
    },
    {
      key: "amount_requested",
      header: "Amout Requested",
      width: "90px",
      render: (application) => (
        <span className="font-medium text-sm">
          {formatCurrency(application.amount_requested)}
        </span>
      ),
    },
    {
      key: "amount",
      header: "Total Amount",
      width: "100px",
      render: (application) => (
        <div className="flex flex-col">
          <span className="font-medium text-sm">
          {formatCurrency(application.amount)}
        </span>
        </div>
      ),
    },
    {
      key: "purpose",
      header: "Purpose",
      width: "150px",
      render: (application) => (
        <span className="text-sm truncate">{application.purpose || "N/A"}</span>
      ),
    },
    {
      key: "applied_at",
      header: "Date",
      width: "80px",
      render: (application) => (
        <span className="text-sm">
          {new Date(application.applied_at).toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
          })}
        </span>
      ),
    },
    {
      key: "status",
      header: "Status",
      width: "90px",
      render: (application) => getStatusBadge(application.status),
    },
    {
      key: "actions",
      header: "",
      width: "50px",
      render: (application) => (
        <Button
          variant="ghost"
          size="sm"
          className="h-7 w-7 p-0"
          onClick={(e) => {
            e.stopPropagation();
            router.push(`/dashboard/loans/${application.id}`);
          }}
        >
          <Eye className="h-4 w-4" />
        </Button>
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
        { value: "pending", label: "Pending" },
        { value: "approved", label: "Approved" },
        { value: "rejected", label: "Rejected" },
        { value: "cancelled", label: "Cancelled" },
        { value: "disbursed", label: "Disbursed" },
      ],
    },
  ];

  const handleRowClick = (application: LoanApplication) => {
    router.push(`/dashboard/loans/${application.id}`);
  };

  const handleFilterChange = (key: string, value: string) => {
    if (key === "status") {
      setCurrentStatusFilter(
        value as
          | "none"
          | "pending"
          | "approved"
          | "rejected"
          | "cancelled"
          | "disbursed"
      );
      onFilterChange?.(key, value);
    }
  };

  return (
    <DataTable
      data={applications}
      columns={columns}
      searchFields={["id", "purpose"]}
      searchPlaceholder="Search by application ID or purpose..."
      filters={filters}
      emptyMessage="No loan applications found matching your criteria."
      onRowClick={handleRowClick}
      onFilterChange={handleFilterChange}
      loading={loading}
    />
  );
}
