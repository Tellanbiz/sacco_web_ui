"use client";

import { useState } from "react";
import LoanApplicationsTable from "@/components/features/loans/loan-applications-table";

export default function LoanApplicationsPage() {
  const [statusFilter, setStatusFilter] = useState<
    "none" | "pending" | "approved" | "rejected" | "cancelled" | "disbursed"
  >("none");

  const handleFilterChange = (key: string, value: string) => {
    if (key === "status") {
      setStatusFilter(
        value as
          | "none"
          | "pending"
          | "approved"
          | "rejected"
          | "cancelled"
          | "disbursed"
      );
    }
  };

  return (
    <div className="px-8 py-4">
      <LoanApplicationsTable
        statusFilter={statusFilter}
        onFilterChange={handleFilterChange}
      />
    </div>
  );
}
