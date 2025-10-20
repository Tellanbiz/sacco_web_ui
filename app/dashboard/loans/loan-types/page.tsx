"use client";

import { useState } from "react";
import { TopNavigation } from "@/components/top-navigation";
import { AddLoanTypeDialog } from "@/components/features/loan-types/add-loan-type-dialog";
import { LoanTypesTable } from "@/components/features/loan-types/loan-types-table";
import { LoanType } from "@/lib/services/loans/data";

export default function LoanTypesPage() {
  const [refreshKey, setRefreshKey] = useState(0);
  const [loanTypeToEdit, setLoanTypeToEdit] = useState<LoanType | null>(null);

  const handleLoanTypeSubmitted = () => {
    setRefreshKey(prev => prev + 1);
    setLoanTypeToEdit(null); // Clear edit state
  };

  const handleEditLoanType = (loanType: LoanType) => {
    setLoanTypeToEdit(loanType);
  };

  const breadcrumbs = [
    { label: "Loans", href: "/loans" },
    { label: "Loan Types", href: "/loans/loan-types" },
  ];

  return (
    <div className="min-h-screen bg-background">
      <TopNavigation breadcrumbs={breadcrumbs} actions={<AddLoanTypeDialog onLoanTypeSubmitted={handleLoanTypeSubmitted} loanTypeToEdit={loanTypeToEdit} />} />

      <div className="px-8 py-4 pt-20">
        <LoanTypesTable key={refreshKey} onEditLoanType={handleEditLoanType} />
      </div>
    </div>
  );
}
