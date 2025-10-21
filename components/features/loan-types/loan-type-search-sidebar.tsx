"use client";

import { useState, useEffect } from "react";
import { Input } from "@/components/ui/input";
import { Search, FileText, X, Banknote, Calendar, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { getLoanTypesAction } from "@/lib/services/loans/actions";
import { LoanType } from "@/lib/services/loans/data";

interface LoanTypeSearchSidebarProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSelectLoanType: (loanType: LoanType) => void;
  title?: string;
}

export function LoanTypeSearchSidebar({
  open,
  onOpenChange,
  onSelectLoanType,
  title = "Select Loan Type",
}: LoanTypeSearchSidebarProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [loanTypes, setLoanTypes] = useState<LoanType[]>([]);
  const [loading, setLoading] = useState(false);

  // Fetch loan types when sidebar opens
  useEffect(() => {
    if (open && loanTypes.length === 0) {
      setLoading(true);
      getLoanTypesAction()
        .then((data) => {
          setLoanTypes(data);
        })
        .catch((error) => {
          console.error("Failed to fetch loan types:", error);
        })
        .finally(() => {
          setLoading(false);
        });
    }
  }, [open, loanTypes.length]);

  const filteredLoanTypes = loanTypes.filter((loanType) => {
    const searchLower = searchTerm.toLowerCase();
    return (
      loanType.name.toLowerCase().includes(searchLower) ||
      (loanType.description && loanType.description.toLowerCase().includes(searchLower)) ||
      loanType.id.toString().includes(searchLower)
    );
  });

  const handleSelectLoanType = (loanType: LoanType) => {
    onSelectLoanType(loanType);
    onOpenChange(false);
    setSearchTerm(""); // Reset search when closing
  };

  return (
    <>
      {/* Overlay */}
      {open && (
        <div
          className="fixed inset-0 bg-black/50 z-50 transition-opacity"
          onClick={() => onOpenChange(false)}
        />
      )}

      {/* Sidebar */}
      <div
        className={`fixed top-0 right-0 h-full w-full md:w-[600px] bg-white shadow-2xl z-50 transform transition-transform duration-300 ease-in-out ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-4 border-b">
            <div className="flex items-center gap-2">
              <FileText className="h-4 w-4 text-muted-foreground" />
              <h2 className="text-base font-medium">{title}</h2>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onOpenChange(false)}
              className="h-8 w-8 p-0"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>

          {/* Search */}
          <div className="px-6 py-4 border-b">
            <div className="relative">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search by name, description, or ID..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 h-9 text-sm"
              />
            </div>
          </div>

          {/* Loan Types List */}
          <div className="flex-1 overflow-auto px-6 py-4">
            {loading ? (
              <div className="text-center py-12 text-muted-foreground">
                <FileText className="mx-auto h-10 w-10 mb-3 opacity-50" />
                <p className="text-sm">Loading loan types...</p>
              </div>
            ) : filteredLoanTypes.length === 0 ? (
              <div className="text-center py-12 text-muted-foreground">
                <FileText className="mx-auto h-10 w-10 mb-3 opacity-50" />
                <p className="text-sm">No loan types found</p>
              </div>
            ) : (
              <div className="space-y-3">
                {filteredLoanTypes.map((loanType) => (
                  <div
                    key={loanType.id}
                    className="border rounded-lg p-4 hover:bg-muted/50 cursor-pointer transition-colors hover:border-primary"
                    onClick={() => handleSelectLoanType(loanType)}
                  >
                    <div className="space-y-3">
                      {/* Header */}
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex-1 min-w-0">
                          <h3 className="font-semibold text-base leading-tight truncate">
                            {loanType.name}
                          </h3>
                          {loanType.description && (
                            <p className="text-xs text-muted-foreground mt-1 line-clamp-2">
                              {loanType.description}
                            </p>
                          )}
                        </div>
                      </div>

                      {/* Details Grid */}
                      <div className="grid grid-cols-2 gap-3">
                        {/* Interest Rate */}
                        <div className="flex flex-col gap-1 p-2 bg-blue-50 rounded-md border border-blue-100">
                          <div className="flex items-center gap-1.5">
                            <Banknote className="h-3.5 w-3.5 text-blue-600" />
                            <span className="text-xs font-medium text-blue-900">
                              Interest Rate
                            </span>
                          </div>
                          <div className="flex items-baseline gap-1">
                            <span className="text-lg font-bold text-blue-900">
                              {loanType.default_interest_rate}%
                            </span>
                          </div>
                          <Badge 
                            variant="secondary" 
                            className="text-xs bg-blue-100 text-blue-800 hover:bg-blue-100 w-fit"
                          >
                            {loanType.interest_cycle === "monthly" ? "Monthly" : "Annual"}
                          </Badge>
                        </div>

                        {/* Max Term */}
                        <div className="flex flex-col gap-1 p-2 bg-green-50 rounded-md border border-green-100">
                          <div className="flex items-center gap-1.5">
                            <Calendar className="h-3.5 w-3.5 text-green-600" />
                            <span className="text-xs font-medium text-green-900">
                              Max Term
                            </span>
                          </div>
                          <div className="flex items-baseline gap-1">
                            <span className="text-lg font-bold text-green-900">
                              {loanType.max_term_months}
                            </span>
                            <span className="text-xs text-green-700">
                              {loanType.max_term_months === 1 ? "month" : "months"}
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Created Date */}
                      <div className="flex items-center gap-1.5 text-xs text-muted-foreground pt-1 border-t">
                        <Clock className="h-3 w-3" />
                        <span>
                          Created {new Date(loanType.created_at).toLocaleDateString()}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
