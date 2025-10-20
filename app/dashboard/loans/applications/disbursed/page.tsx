"use client";

import LoanApplicationsTable from "@/components/features/loans/loan-applications-table";

export default function DisbursedApplicationsPage() {
  return (
    <div className="px-8 py-4">
      <LoanApplicationsTable statusFilter="disbursed" />
    </div>
  );
}
