"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Search } from "lucide-react";

interface LoanType {
  id: number;
  name: string;
  description: string | null;
  default_interest_rate: number;
  interest_cycle: "monthly" | "yearly";
  max_term_months: number;
  created_at: string;
}

interface Guarantor {
  id: number;
  full_name: string;
  email: string;
  phone_number: string;
  national_id: string;
  passport_url: string;
  gender: string;
  registration_type: string;
  amount: number;
}

interface LoanDetailsProps {
  loanTypeDescription: string;
  loanTypeId: string;
  requestedAmount: string;
  repaymentPeriod: string;
  purpose: string;
  noOfApprovalsRequired: string;
  selectedLoanType: LoanType | null;
  calculatedPayment: number | null;
  totalAmount: number | null;
  totalInterest: number | null;
  guarantors: Guarantor[];
  onLoanTypeSearch: () => void;
  onRequestedAmountChange: (value: string) => void;
  onPurposeChange: (value: string) => void;
  onNoOfApprovalsRequiredChange: (value: string) => void;
  onGuarantorSearch: () => void;
  onRemoveGuarantor: (memberId: number) => void;
}

const LOAN_PURPOSES = [
  { value: "personal", label: "Personal" },
  { value: "education", label: "Education" },
  { value: "business", label: "Business" },
  { value: "emergency", label: "Emergency" },
  { value: "housing", label: "Housing" },
  { value: "asset_purchase", label: "Asset Purchase" },
  { value: "other", label: "Other" },
];

export function LoanDetails({
  loanTypeDescription,
  loanTypeId,
  requestedAmount,
  repaymentPeriod,
  purpose,
  noOfApprovalsRequired,
  selectedLoanType,
  calculatedPayment,
  totalAmount,
  totalInterest,
  guarantors,
  onLoanTypeSearch,
  onRequestedAmountChange,
  onPurposeChange,
  onNoOfApprovalsRequiredChange,
  onGuarantorSearch,
  onRemoveGuarantor,
}: LoanDetailsProps) {
  return (
    <Card className="shadow-sm">
      <CardHeader>
        <CardTitle className="text-base font-medium">
          Loan Details
        </CardTitle>
        <p className="text-xs text-muted-foreground mt-1.5">
          Configure the loan type, amount, and approval requirements
        </p>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="loanType" className="text-sm font-medium">
              Loan Type *
            </Label>
            <div className="relative">
              <Input
                id="loanType"
                placeholder="Click to search for loan type"
                value={loanTypeDescription || loanTypeId}
                className="pr-10 cursor-pointer h-11"
                onClick={onLoanTypeSearch}
                readOnly
              />
              <Button
                type="button"
                variant="ghost"
                size="sm"
                className="absolute right-0 top-0 h-full px-3"
                onClick={onLoanTypeSearch}
              >
                <Search className="h-4 w-4" />
              </Button>
            </div>
            {loanTypeDescription && (
              <p className="text-xs text-muted-foreground">
                {loanTypeDescription}
              </p>
            )}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label
                htmlFor="requestedAmount"
                className="text-sm font-medium"
              >
                Requested Amount (KES) *
              </Label>
              <Input
                id="requestedAmount"
                type="number"
                placeholder="Enter amount"
                value={requestedAmount}
                onChange={(e) => onRequestedAmountChange(e.target.value)}
                className="h-11"
              />
            </div>
            <div className="space-y-2">
              <Label
                htmlFor="repaymentPeriod"
                className="text-sm font-medium"
              >
                Repayment Period
              </Label>
              <Input
                id="repaymentPeriod"
                value={
                  repaymentPeriod
                    ? `${repaymentPeriod} months`
                    : ""
                }
                placeholder="Select loan type first"
                readOnly
                className="bg-muted h-11"
              />
              {selectedLoanType && (
                <p className="text-xs text-muted-foreground">
                  Standard term for {selectedLoanType.name} is{" "}
                  {selectedLoanType.max_term_months} months
                </p>
              )}
            </div>
          </div>
          <div className="space-y-3">
            <Label className="text-sm font-medium">
              Payment Calculations
            </Label>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <div className="flex flex-col p-3 bg-blue-50 rounded-lg border">
                <span className="text-xs font-medium text-blue-900 mb-1">
                  Principal Amount
                </span>
                {requestedAmount ? (
                  <span className="text-lg font-bold text-blue-900">
                    KES{" "}
                    {Number.parseFloat(requestedAmount).toLocaleString("en-KE", {
                      maximumFractionDigits: 0,
                    })}
                  </span>
                ) : (
                  <span className="text-sm text-muted-foreground">
                    Enter amount
                  </span>
                )}
              </div>
              <div className="flex flex-col p-3 bg-orange-50 rounded-lg border">
                <span className="text-xs font-medium text-orange-900 mb-1">
                  Total Interest
                </span>
                {totalInterest ? (
                  <span className="text-lg font-bold text-orange-900">
                    KES{" "}
                    {totalInterest.toLocaleString("en-KE", {
                      maximumFractionDigits: 0,
                    })}
                  </span>
                ) : (
                  <span className="text-sm text-muted-foreground">
                    Enter loan details
                  </span>
                )}
              </div>
              <div className="flex flex-col p-3 bg-green-50 rounded-lg border">
                <span className="text-xs font-medium text-green-900 mb-1">
                  Total Amount to Pay
                </span>
                {totalAmount ? (
                  <span className="text-lg font-bold text-green-900">
                    KES{" "}
                    {totalAmount.toLocaleString("en-KE", {
                      maximumFractionDigits: 0,
                    })}
                  </span>
                ) : (
                  <span className="text-sm text-muted-foreground">
                    Enter loan details
                  </span>
                )}
              </div>
            </div>
            {calculatedPayment && (
              <div className="p-3 bg-purple-50 rounded-lg border border-purple-200">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-purple-900">
                    Monthly Payment:
                  </span>
                  <span className="text-lg font-bold text-purple-900">
                    KES{" "}
                    {calculatedPayment.toLocaleString("en-KE", {
                      maximumFractionDigits: 0,
                    })}
                  </span>
                </div>
                <p className="text-xs text-purple-700 mt-1">
                  Fixed monthly payment over {repaymentPeriod} months
                </p>
              </div>
            )}
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="purpose" className="text-sm font-medium">
              Loan Purpose *
            </Label>
            <Select value={purpose} onValueChange={onPurposeChange}>
              <SelectTrigger className="h-11">
                <SelectValue placeholder="Select loan purpose" />
              </SelectTrigger>
              <SelectContent>
                {LOAN_PURPOSES.map((purpose) => (
                  <SelectItem key={purpose.value} value={purpose.value}>
                    {purpose.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label
              htmlFor="noOfApprovalsRequired"
              className="text-sm font-medium"
            >
              Number of Approvals Required *
            </Label>
            <Input
              id="noOfApprovalsRequired"
              type="number"
              min="1"
              placeholder="Enter number of approvals required"
              value={noOfApprovalsRequired}
              onChange={(e) => onNoOfApprovalsRequiredChange(e.target.value)}
              className="h-11"
            />
          </div>
        </div>
        <div className="space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-0">
            <Label className="text-sm font-medium">
              Guarantors (Optional)
            </Label>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={onGuarantorSearch}
              className="w-full sm:w-auto"
            >
              <Search className="h-4 w-4 mr-2" />
              Add Guarantor
            </Button>
          </div>
          {guarantors.length > 0 ? (
            <div className="border rounded-lg">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>Email</TableHead>
                    <TableHead>Phone</TableHead>
                    <TableHead>Guaranteed Amount</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {guarantors.map((guarantor) => (
                    <TableRow key={guarantor.id}>
                      <TableCell className="font-medium">
                        {guarantor.full_name}
                      </TableCell>
                      <TableCell>{guarantor.email}</TableCell>
                      <TableCell>{guarantor.phone_number}</TableCell>
                      <TableCell>
                        KES {guarantor.amount.toLocaleString()}
                      </TableCell>
                      <TableCell className="text-right">
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          onClick={() => onRemoveGuarantor(guarantor.id)}
                          className="text-destructive hover:text-destructive"
                        >
                          Remove
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          ) : (
            <div className="p-4 border rounded-lg border-dashed text-center text-sm text-muted-foreground">
              No guarantors added yet. Click "Add Guarantor" to add one.
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
