"use client";

import { LoanApplicationsTable } from "@/components/features/shared/loan-applications-table";
import { LoanApplication } from "@/lib/services/loans/data";

interface AccountLoanApplicationsTableProps {
  loanApplications: LoanApplication[];
  loading?: boolean;
}

export function AccountLoanApplicationsTable({
  loanApplications,
  loading = false,
}: AccountLoanApplicationsTableProps) {
  return <LoanApplicationsTable loanApplications={loanApplications} loading={loading} showMember={false} />;
}
