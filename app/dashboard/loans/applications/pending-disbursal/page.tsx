"use client";

import LoanApplicationsTable from "@/components/features/loans/loan-applications-table";

export default function Page() {
  return (
    <div className="px-8 py-4">
      <LoanApplicationsTable statusFilter="approved" />
    </div>
  );
}
