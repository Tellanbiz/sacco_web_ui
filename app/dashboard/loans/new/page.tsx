"use client";

import type React from "react";
import { useState, useEffect } from "react";
import { TopNavigation } from "@/components/top-navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Search } from "lucide-react";
import { MemberSearchSidebar } from "@/components/features/loans/member-search-sidebar";
import { LoanTypeSearchSidebar } from "@/components/features/loan-types/loan-type-search-sidebar";
import { createLoanAction } from "@/lib/services/loans/actions";
import { getMemberAccountsByIdAction } from "@/lib/services/accounting/actions";
import { Account } from "@/lib/services/accounting/data";
import { useRouter } from "next/navigation";
import { toast } from "@/hooks/use-toast";

interface Member {
  id: number;
  full_name: string;
  email: string;
  phone_number: string;
  national_id: string;
  passport_url: string;
  gender: string;
  registration_type: string;
}

interface LoanType {
  id: number;
  name: string;
  description: string | null;
  default_interest_rate: number;
  interest_cycle: "monthly" | "yearly";
  max_term_months: number;
  created_at: string;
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

export default function NewLoanApplicationPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    memberId: "",
    memberDescription: "",
    loanTypeId: "",
    loanTypeDescription: "",
    requestedAmount: "",
    purpose: "",
    repaymentPeriod: "",
    accountId: "",
    accountDescription: "",
    noOfApprovalsRequired: "1",
  });

  const [guarantors, setGuarantors] = useState<Member[]>([]);

  const [calculatedPayment, setCalculatedPayment] = useState<number | null>(
    null
  );
  const [totalAmount, setTotalAmount] = useState<number | null>(null);
  const [totalInterest, setTotalInterest] = useState<number | null>(null);
  const [selectedLoanType, setSelectedLoanType] = useState<LoanType | null>(
    null
  );
  const [memberAccounts, setMemberAccounts] = useState<Account[]>([]);
  const [memberSearchOpen, setMemberSearchOpen] = useState(false);
  const [loanTypeSearchOpen, setLoanTypeSearchOpen] = useState(false);
  const [guarantorSearchOpen, setGuarantorSearchOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const calculatePayments = () => {
    const principal = Number.parseFloat(formData.requestedAmount);
    const months = Number.parseInt(formData.repaymentPeriod);

    if (principal && months && selectedLoanType) {
      const rate = selectedLoanType.default_interest_rate / 100;
      let interest = 0;
      
      // Calculate interest based on the interest cycle
      if (selectedLoanType.interest_cycle === "monthly") {
        // Monthly interest: Interest = Principal × Monthly Rate × Number of Months
        interest = principal * rate * months;
      } else {
        // Yearly interest: Interest = Principal × Annual Rate × Time (in years)
        const periodInYears = months / 12;
        interest = principal * rate * periodInYears;
      }
      
      const totalAmountToPay = principal + interest;
      
      // Calculate monthly payment (principal + interest divided by months)
      const monthlyPayment = totalAmountToPay / months;

      setCalculatedPayment(monthlyPayment);
      setTotalAmount(totalAmountToPay);
      setTotalInterest(interest);
    }
  };

  useEffect(() => {
    if (
      formData.requestedAmount &&
      formData.repaymentPeriod &&
      selectedLoanType
    ) {
      calculatePayments();
    } else {
      setCalculatedPayment(null);
      setTotalAmount(null);
      setTotalInterest(null);
    }
  }, [formData.requestedAmount, formData.repaymentPeriod, selectedLoanType]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const loanData = {
        loan_type_id: parseInt(formData.loanTypeId),
        amount_requested: parseFloat(formData.requestedAmount),
        purpose: formData.purpose,
        member_id: parseInt(formData.memberId),
        account_id: parseInt(formData.accountId),
        member_ids: guarantors.map((g) => g.id),
        no_of_approvals_required: parseInt(formData.noOfApprovalsRequired),
      };

      const success = await createLoanAction(loanData);

      if (success) {
        toast({
          title: "Success",
          description: "Loan application created successfully",
        });
        router.push("/dashboard/loans/applications");
      } else {
        toast({
          title: "Error",
          description: "Failed to create loan application",
          variant: "destructive",
        });
      }
    } catch (error) {
      console.error("Error creating loan:", error);
      toast({
        title: "Error",
        description: "An error occurred while creating the loan application",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleMemberSelect = async (member: Member) => {
    setFormData({
      ...formData,
      memberId: member.id.toString(),
      memberDescription: `${member.full_name} - ${member.email} - ${member.phone_number}`,
    });

    // Fetch member accounts
    try {
      const accounts = await getMemberAccountsByIdAction(member.id);
      setMemberAccounts(accounts);
    } catch (error) {
      console.error("Failed to fetch member accounts:", error);
      setMemberAccounts([]);
      toast({
        title: "Error",
        description: "Failed to load member accounts",
        variant: "destructive",
      });
    }
  };

  const handleLoanTypeSelect = (loanType: LoanType) => {
    setSelectedLoanType(loanType);
    const interestLabel = loanType.interest_cycle === "monthly" ? "Monthly" : "Annual";
    setFormData({
      ...formData,
      loanTypeId: loanType.id.toString(),
      loanTypeDescription: `${loanType.name} - ${
        loanType.default_interest_rate
      }% ${interestLabel} - Max Term: ${loanType.max_term_months} months${
        loanType.description ? ` - ${loanType.description}` : ""
      }`,
      repaymentPeriod: loanType.max_term_months.toString(),
    });
  };

  const handleAccountSelect = (account: Account) => {
    setFormData({
      ...formData,
      accountId: account.account_id.toString(),
      accountDescription: `${account.account_type.label} - ${
        account.account_id
      } - Balance: KES ${account.balance.toLocaleString()}`,
    });
  };

  const handleGuarantorSelect = (member: Member) => {
    // Check if guarantor is already added
    if (guarantors.some((g) => g.id === member.id)) {
      toast({
        title: "Guarantor Already Added",
        description: `${member.full_name} is already in the guarantors list`,
        variant: "destructive",
      });
      return;
    }

    // Check if trying to add the loan applicant as guarantor
    if (formData.memberId && member.id.toString() === formData.memberId) {
      toast({
        title: "Invalid Guarantor",
        description: "The loan applicant cannot be their own guarantor",
        variant: "destructive",
      });
      return;
    }

    setGuarantors([...guarantors, member]);
  };

  const handleRemoveGuarantor = (memberId: number) => {
    setGuarantors(guarantors.filter((g) => g.id !== memberId));
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Top Navigation */}
      <TopNavigation
        breadcrumbs={[
          { label: "Dashboard", href: "/" },
          { label: "Loans", href: "/loans" },
          { label: "New Application" },
        ]}
        actions={<></>}
      />

      {/* Action Bar */}
      <div className="bg-white border-b shadow-sm mt-4 sm:mt-18">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-4 sm:py-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 md:gap-4">
            <div className="min-w-0 flex-1">
              <h1 className="text-lg md:text-xl font-semibold text-gray-900 truncate">
                Create Loan Application
              </h1>
              <p className="text-xs text-muted-foreground mt-1">
                Fill in the details below to submit a new loan application
              </p>
            </div>
            <div className="flex gap-2 md:gap-3 flex-shrink-0 w-full md:w-auto">
              <Button
                size="sm"
                onClick={handleSubmit}
                disabled={isSubmitting}
                className="flex-1 md:flex-none whitespace-nowrap w-full md:w-auto"
              >
                {isSubmitting ? "Creating..." : "Submit Application"}
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-6 sm:py-8 pb-16 sm:pb-20">
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Member Information */}
          <Card className="shadow-sm">
            <CardHeader>
              <CardTitle className="text-base font-medium">
                Member Information
              </CardTitle>
              <p className="text-xs text-muted-foreground mt-1.5">
                Select the member applying for the loan and their destination
                account
              </p>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="memberId" className="text-sm font-medium">
                    Select Member *
                  </Label>
                  <div className="relative">
                    <Input
                      id="memberId"
                      placeholder="Click to search for member"
                      value={formData.memberDescription || formData.memberId}
                      onChange={(e) =>
                        setFormData({ ...formData, memberId: e.target.value })
                      }
                      className="pr-10 cursor-pointer h-11"
                      onClick={() => setMemberSearchOpen(true)}
                      readOnly
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      className="absolute right-0 top-0 h-full px-3"
                      onClick={() => setMemberSearchOpen(true)}
                    >
                      <Search className="h-4 w-4" />
                    </Button>
                  </div>
                  {formData.memberDescription && (
                    <p className="text-xs text-muted-foreground">
                      {formData.memberDescription}
                    </p>
                  )}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="accountId" className="text-sm font-medium">
                    Destination Account *
                  </Label>
                  <div className="relative">
                    <Input
                      id="accountId"
                      placeholder="Select member first to see accounts"
                      value={formData.accountDescription || formData.accountId}
                      className="pr-10 cursor-pointer h-11"
                      onClick={() => {
                        if (memberAccounts.length > 0) {
                          // Show account selection dialog
                        }
                      }}
                      readOnly
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      className="absolute right-0 top-0 h-full px-3"
                      onClick={() => {
                        if (memberAccounts.length > 0) {
                          // Show account selection dialog
                        }
                      }}
                      disabled={memberAccounts.length === 0}
                    >
                      <Search className="h-4 w-4" />
                    </Button>
                  </div>
                  {memberAccounts.length > 0 && (
                    <div className="mt-3 space-y-2">
                      <Label className="text-xs font-medium">
                        Available Accounts:
                      </Label>
                      <div className="grid gap-2">
                        {memberAccounts.map((account) => (
                          <div
                            key={account.account_id}
                            className={`p-3 border rounded-lg cursor-pointer transition-all hover:border-primary hover:shadow-sm ${
                              formData.accountId ===
                              account.account_id.toString()
                                ? "border-primary bg-primary/5"
                                : "bg-white"
                            }`}
                            onClick={() => handleAccountSelect(account)}
                          >
                            <div className="flex justify-between items-start">
                              <div>
                                <div className="text-sm font-medium">
                                  {account.account_type.label}
                                </div>
                                <div className="text-xs text-muted-foreground">
                                  Account #{account.account_id}
                                </div>
                              </div>
                              <Badge variant="secondary">
                                KES {account.balance.toLocaleString()}
                              </Badge>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Loan Details */}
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
                      value={
                        formData.loanTypeDescription || formData.loanTypeId
                      }
                      className="pr-10 cursor-pointer h-11"
                      onClick={() => setLoanTypeSearchOpen(true)}
                      readOnly
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      className="absolute right-0 top-0 h-full px-3"
                      onClick={() => setLoanTypeSearchOpen(true)}
                    >
                      <Search className="h-4 w-4" />
                    </Button>
                  </div>
                  {formData.loanTypeDescription && (
                    <p className="text-xs text-muted-foreground">
                      {formData.loanTypeDescription}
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
                      value={formData.requestedAmount}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          requestedAmount: e.target.value,
                        })
                      }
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
                        formData.repaymentPeriod
                          ? `${formData.repaymentPeriod} months`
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
                      {formData.requestedAmount ? (
                        <span className="text-lg font-bold text-blue-900">
                          KES{" "}
                          {Number.parseFloat(formData.requestedAmount).toLocaleString("en-KE", {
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
                        Fixed monthly payment over {formData.repaymentPeriod} months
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
                  <Select
                    value={formData.purpose}
                    onValueChange={(value) =>
                      setFormData({ ...formData, purpose: value })
                    }
                  >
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
                    value={formData.noOfApprovalsRequired}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        noOfApprovalsRequired: e.target.value,
                      })
                    }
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
                    onClick={() => setGuarantorSearchOpen(true)}
                    className="w-full sm:w-auto"
                  >
                    <Search className="h-4 w-4 mr-2" />
                    Add Guarantor
                  </Button>
                </div>
                {guarantors.length > 0 ? (
                  <div className="space-y-2">
                    {guarantors.map((guarantor) => (
                      <div
                        key={guarantor.id}
                        className="flex items-center justify-between p-3 border rounded-lg bg-muted/50"
                      >
                        <div>
                          <div className="text-sm font-medium">
                            {guarantor.full_name}
                          </div>
                          <div className="text-xs text-muted-foreground">
                            {guarantor.email} • {guarantor.phone_number}
                          </div>
                        </div>
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          onClick={() => handleRemoveGuarantor(guarantor.id)}
                          className="text-destructive hover:text-destructive"
                        >
                          Remove
                        </Button>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="p-4 border rounded-lg border-dashed text-center text-sm text-muted-foreground">
                    No guarantors added yet. Click "Add Guarantor" to add one.
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Application Summary */}
          {selectedLoanType && formData.requestedAmount && (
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
                      {Number.parseInt(formData.requestedAmount).toLocaleString(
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
                      {formData.repaymentPeriod} months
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
          )}
        </form>
      </div>

      <MemberSearchSidebar
        open={memberSearchOpen}
        onOpenChange={setMemberSearchOpen}
        onSelectMember={handleMemberSelect}
        title="Select Member"
      />

      <LoanTypeSearchSidebar
        open={loanTypeSearchOpen}
        onOpenChange={setLoanTypeSearchOpen}
        onSelectLoanType={handleLoanTypeSelect}
        title="Select Loan Type"
      />

      <MemberSearchSidebar
        open={guarantorSearchOpen}
        onOpenChange={setGuarantorSearchOpen}
        onSelectMember={handleGuarantorSelect}
        title="Select Guarantor"
      />
    </div>
  );
}
