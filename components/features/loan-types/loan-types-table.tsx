"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Edit, Trash2, Banknote, Calendar, AlertCircle } from "lucide-react";
import {
  DataTable,
  type Column,
  type FilterOption,
} from "@/components/data-table";
import { useRouter } from "next/navigation";
import { getLoanTypesAction } from "@/lib/services/loans/actions";
import { LoanType } from "@/lib/services/loans/data";
import { toast } from "@/hooks/use-toast";

interface LoanTypesTableProps {
  showActions?: boolean;
  onEditLoanType?: (loanType: LoanType) => void;
}

export function LoanTypesTable({
  showActions = true,
  onEditLoanType,
}: LoanTypesTableProps) {
  const router = useRouter();
  const [loanTypes, setLoanTypes] = useState<LoanType[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchLoanTypes = async () => {
      try {
        const data = await getLoanTypesAction();
        setLoanTypes(data);
      } catch (error) {
        console.error("Failed to fetch loan types:", error);
        toast({
          title: "Error",
          description: "Failed to load loan types",
          variant: "destructive",
        });
      } finally {
        setLoading(false);
      }
    };
    fetchLoanTypes();
  }, []);

  const columns: Column<LoanType>[] = [
    {
      key: "name",
      header: "Loan Type",
      width: "200px",
      render: (loanType: LoanType) => (
        <div>
          <div className="font-medium text-sm">{loanType.name}</div>
          {loanType.description && (
            <div className="text-xs text-muted-foreground mt-1 line-clamp-2">
              {loanType.description}
            </div>
          )}
        </div>
      ),
    },
    {
      key: "default_interest_rate",
      header: "Interest Rate",
      width: "160px",
      render: (loanType: LoanType) => (
        <div className="flex flex-col gap-0.5">
          <div className="flex items-center gap-1">
            <Banknote className="h-3 w-3 text-muted-foreground" />
            <span className="text-sm font-medium">
              {loanType.default_interest_rate}%
            </span>
          </div>
          <span className="text-xs text-muted-foreground">
            {loanType.interest_cycle === "monthly" ? "Monthly" : "Annual"}
          </span>
        </div>
      ),
    },
    {
      key: "max_term_months",
      header: "Max Term",
      width: "120px",
      render: (loanType: LoanType) => (
        <div className="flex items-center gap-1">
          <Calendar className="h-3 w-3 text-muted-foreground" />
          <span className="text-sm">
            {loanType.max_term_months}{" "}
            {loanType.max_term_months === 1 ? "month" : "months"}
          </span>
        </div>
      ),
    },
    {
      key: "penalty_interest_rate",
      header: "Penalty Rate",
      width: "130px",
      render: (loanType: LoanType) => (
        <div className="flex items-center gap-1">
          <AlertCircle className="h-3 w-3 text-orange-500" />
          <span className="text-sm font-medium">
            {loanType.penalty_interest_rate}%
          </span>
        </div>
      ),
    },
    {
      key: "grace_period_days",
      header: "Grace Period",
      width: "120px",
      render: (loanType: LoanType) => (
        <span className="text-sm">
          {loanType.grace_period_days}{" "}
          {loanType.grace_period_days === 1 ? "day" : "days"}
        </span>
      ),
    },
    {
      key: "penalty_compounding_frequency",
      header: "Compounding",
      width: "110px",
      render: (loanType: LoanType) => (
        <Badge variant="outline" className="text-xs capitalize">
          {loanType.penalty_compounding_frequency}
        </Badge>
      ),
    },
    {
      key: "created_at",
      header: "Created",
      width: "100px",
      render: (loanType: LoanType) => (
        <span className="text-sm text-muted-foreground">
          {new Date(loanType.created_at).toLocaleDateString()}
        </span>
      ),
    },
  ];

  // Add actions column if showActions is true
  if (showActions) {
    columns.push({
      key: "actions",
      header: "",
      width: "100px",
      render: (loanType: LoanType) => (
        <div className="flex items-center gap-2">
          <Button 
            variant="ghost" 
            size="sm" 
            className="h-8 w-8 p-0"
            onClick={() => onEditLoanType?.(loanType)}
          >
            <Edit className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            className="h-8 w-8 p-0 text-destructive hover:text-destructive"
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      ),
    });
  }

  const filters: FilterOption[] = [
    {
      key: "max_term_months",
      label: "Term Length",
      placeholder: "Filter by term length",
      options: [
        { value: "12", label: "Short (≤12 months)" },
        { value: "36", label: "Medium (≤36 months)" },
        { value: "60", label: "Long (≤60 months)" },
        { value: "120", label: "Extended (>60 months)" },
      ],
    },
  ];

  return (
    <DataTable
      data={loanTypes}
      columns={columns}
      searchFields={["name", "description"]}
      searchPlaceholder="Search by loan type name or description..."
      filters={filters}
      emptyMessage="No loan types found matching your criteria."
      loading={loading}
    />
  );
}
