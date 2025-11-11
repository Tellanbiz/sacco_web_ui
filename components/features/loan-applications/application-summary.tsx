"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface LoanType {
  id: number;
  name: string;
  description: string | null;
  default_interest_rate: number;
  interest_cycle: "monthly" | "yearly";
  max_term_months: number;
  created_at: string;
}

interface ApplicationSummaryProps {
  selectedLoanType: LoanType | null;
  requestedAmount: string;
  totalAmount: number | null;
  totalInterest: number | null;
  repaymentPeriod: string;
};

export function ApplicationSummary({
  selectedLoanType,
  requestedAmount,
  totalAmount,
  totalInterest,
  repaymentPeriod,
}: ApplicationSummaryProps) {
  if (!selectedLoanType || !requestedAmount) {
    return null;
  }

  return (
    <Card className="border-2 shadow-md">
      <CardHeader>
        <CardTitle className="text-base font-medium">
          Application Summary
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-4">
          <div className="text-center p-4 bg-blue-50 rounded-lg border border-blue-200">
            <div className="text-2xl font-bold text-blue-900">
              KES{" "}
              {Number.parseInt(requestedAmount).toLocaleString(
                "en-KE"
              )}
            </div>
            <div className="text-sm text-blue-700 font-medium">
              Principal Amount
            </div>
          </div>
          <div className="text-center p-4 bg-orange-50 rounded-lg border border-orange-200">
            <div className="text-2xl font-bold text-orange-900">
              {totalInterest
                ? `KES ${totalInterest.toLocaleString("en-KE", {
                    maximumFractionDigits: 0,
                  })}`
                : "---"}
            </div>
            <div className="text-sm text-orange-700 font-medium">
              Total Interest
            </div>
          </div>
          <div className="text-center p-4 bg-gray-50 rounded-lg">
            <div className="text-2xl font-bold text-gray-900">
              {selectedLoanType.default_interest_rate}%
            </div>
            <div className="text-sm text-gray-600">
              Interest Rate (APR)
            </div>
          </div>
          <div className="text-center p-4 bg-gray-50 rounded-lg">
            <div className="text-2xl font-bold text-gray-900">
              {repaymentPeriod} months
            </div>
            <div className="text-sm text-gray-600">
              Repayment Period
            </div>
          </div>
          <div className="text-center p-4 bg-green-50 rounded-lg border-2 border-green-200">
            <div className="text-2xl font-bold text-green-900">
              {totalAmount
                ? `KES ${totalAmount.toLocaleString("en-KE", {
                    maximumFractionDigits: 0,
                  })}`
                : "---"}
            </div>
            <div className="text-sm text-green-700 font-medium">
              Total to Pay
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
