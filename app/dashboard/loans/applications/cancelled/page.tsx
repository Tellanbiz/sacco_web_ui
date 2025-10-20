"use client";

import LoanApplicationsTable from "@/components/features/loans/loan-applications-table";

export default function CancelledApplicationsPage() {
  return (
    <div className="px-8 py-4">
      <LoanApplicationsTable statusFilter="cancelled" />
    </div>
  );
}
