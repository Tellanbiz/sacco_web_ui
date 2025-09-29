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
import { MemberSearchDialog } from "../components/member-search-dialog";
import { LoanTypeSearchDialog } from "../components/loan-type-search-dialog";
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
    guarantorId: "",
    guarantorDescription: "",
  });

  const [calculatedPayment, setCalculatedPayment] = useState<number | null>(
    null
  );
  const [totalAmount, setTotalAmount] = useState<number | null>(null);
  const [selectedLoanType, setSelectedLoanType] = useState<LoanType | null>(
    null
  );
  const [memberAccounts, setMemberAccounts] = useState<Account[]>([]);
  const [memberSearchOpen, setMemberSearchOpen] = useState(false);
  const [loanTypeSearchOpen, setLoanTypeSearchOpen] = useState(false);
  const [guarantorSearchOpen, setGuarantorSearchOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const calculatePayments = () => {
    const amount = Number.parseFloat(formData.requestedAmount);
    const months = Number.parseInt(formData.repaymentPeriod);

    if (amount && months && selectedLoanType) {
      const monthlyRate = selectedLoanType.default_interest_rate / 100 / 12;
      const monthlyPayment =
        (amount * monthlyRate * Math.pow(1 + monthlyRate, months)) /
        (Math.pow(1 + monthlyRate, months) - 1);

      const totalAmountToPay = monthlyPayment * months;

      setCalculatedPayment(monthlyPayment);
      setTotalAmount(totalAmountToPay);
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
        guarantor_id: formData.guarantorId
          ? [parseInt(formData.guarantorId)]
          : [],
      };

      const success = await createLoanAction(loanData);

      if (success) {
        toast({
          title: "Success",
          description: "Loan application created successfully",
        });
        router.push("/loans/applications");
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
      toast({
        title: "Member Selected",
        description: `Selected ${member.full_name} and loaded ${accounts.length} account(s)`,
      });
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
    setFormData({
      ...formData,
      loanTypeId: loanType.id.toString(),
      loanTypeDescription: `${loanType.name} - ${
        loanType.default_interest_rate
      }% APR - Max Term: ${loanType.max_term_months} months${
        loanType.description ? ` - ${loanType.description}` : ""
      }`,
      repaymentPeriod: loanType.max_term_months.toString(),
    });
    toast({
      title: "Loan Type Selected",
      description: `Selected ${loanType.name} with ${loanType.default_interest_rate}% interest rate`,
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
    toast({
      title: "Account Selected",
      description: `Selected ${account.account_type.label} account #${account.account_id}`,
    });
  };

  const handleGuarantorSelect = (member: Member) => {
    setFormData({
      ...formData,
      guarantorId: member.id.toString(),
      guarantorDescription: `${member.full_name} - ${member.email} - ${member.phone_number}`,
    });
    toast({
      title: "Guarantor Selected",
      description: `Selected ${member.full_name} as guarantor`,
    });
  };

  return (
    <div>
      {/* Top Navigation */}
      <TopNavigation
        breadcrumbs={[
          { label: "Dashboard", href: "/" },
          { label: "Loans", href: "/loans" },
          { label: "New Application" },
        ]}
        actions={
          <>
            <Button variant="outline" size="sm">
              Save as Draft
            </Button>
            <Button size="sm" onClick={handleSubmit}>
              Submit Application
            </Button>
          </>
        }
      />

      <div className="max-w-7xl mx-auto p-6 pt-20">
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Member Information */}
          <Card>
            <CardHeader>
              <CardTitle>Member Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="memberId">Member ID</Label>
                  <div className="relative">
                    <Input
                      id="memberId"
                      placeholder="Click to search for member"
                      value={formData.memberId}
                      onChange={(e) =>
                        setFormData({ ...formData, memberId: e.target.value })
                      }
                      className="pr-10 cursor-pointer"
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
                </div>
                <div className="space-y-2">
                  <Label htmlFor="memberDescription">Member Details</Label>
                  <Input
                    id="memberDescription"
                    placeholder="Member details will be populated automatically"
                    value={formData.memberDescription}
                    readOnly
                    className="bg-muted"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="accountId">Destination Account</Label>
                  <div className="relative">
                    <Input
                      id="accountId"
                      placeholder="Select member first to see accounts"
                      value={formData.accountId}
                      className="pr-10 cursor-pointer"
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
                    <div className="space-y-2">
                      <Label>Available Accounts:</Label>
                      <div className="space-y-1">
                        {memberAccounts.map((account) => (
                          <div
                            key={account.account_id}
                            className="p-2 border rounded cursor-pointer hover:bg-muted"
                            onClick={() => handleAccountSelect(account)}
                          >
                            <div className="font-medium">
                              {account.account_type.label}
                            </div>
                            <div className="text-sm text-muted-foreground">
                              Account #{account.account_id} - Balance: KES{" "}
                              {account.balance.toLocaleString()}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="accountDescription">Selected Account</Label>
                  <Input
                    id="accountDescription"
                    placeholder="Account details will be populated automatically"
                    value={formData.accountDescription}
                    readOnly
                    className="bg-muted"
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Loan Details */}
          <Card>
            <CardHeader>
              <CardTitle>Loan Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="loanType">Loan Type</Label>
                  <div className="relative">
                    <Input
                      id="loanType"
                      placeholder="Click to search for loan type"
                      value={formData.loanTypeId}
                      className="pr-10 cursor-pointer"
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
                </div>
                <div className="space-y-2">
                  <Label htmlFor="loanTypeDescription">Loan Type Details</Label>
                  <Input
                    id="loanTypeDescription"
                    placeholder="Loan type details will be populated automatically"
                    value={formData.loanTypeDescription}
                    readOnly
                    className="bg-muted"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="requestedAmount">
                    Requested Amount (KES)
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
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="repaymentPeriod">
                    Repayment Period (Months)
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
                    className="bg-muted"
                  />
                  {selectedLoanType && (
                    <p className="text-xs text-muted-foreground">
                      Standard term for {selectedLoanType.name} is{" "}
                      {selectedLoanType.max_term_months} months
                    </p>
                  )}
                </div>
                <div className="space-y-2 md:col-span-2">
                  <Label>Payment Calculations</Label>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg border">
                      <span className="text-sm font-medium text-blue-900">
                        Monthly Payment:
                      </span>
                      {calculatedPayment ? (
                        <Badge variant="default" className="bg-blue-600">
                          KES{" "}
                          {calculatedPayment.toLocaleString("en-KE", {
                            maximumFractionDigits: 0,
                          })}
                        </Badge>
                      ) : (
                        <span className="text-sm text-muted-foreground">
                          Enter loan details
                        </span>
                      )}
                    </div>
                    <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg border">
                      <span className="text-sm font-medium text-green-900">
                        Total Amount to Pay:
                      </span>
                      {totalAmount ? (
                        <Badge variant="default" className="bg-green-600">
                          KES{" "}
                          {totalAmount.toLocaleString("en-KE", {
                            maximumFractionDigits: 0,
                          })}
                        </Badge>
                      ) : (
                        <span className="text-sm text-muted-foreground">
                          Enter loan details
                        </span>
                      )}
                    </div>
                  </div>
                  {totalAmount && formData.requestedAmount && (
                    <p className="text-xs text-muted-foreground">
                      Total interest: KES{" "}
                      {(
                        totalAmount -
                        Number.parseFloat(formData.requestedAmount)
                      ).toLocaleString("en-KE", {
                        maximumFractionDigits: 0,
                      })}
                    </p>
                  )}
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="purpose">Loan Purpose</Label>
                  <Select
                    value={formData.purpose}
                    onValueChange={(value) =>
                      setFormData({ ...formData, purpose: value })
                    }
                  >
                    <SelectTrigger>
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
                  <Label htmlFor="guarantorId">Guarantor (Optional)</Label>
                  <div className="relative">
                    <Input
                      id="guarantorId"
                      placeholder="Click to search for guarantor"
                      value={formData.guarantorId}
                      className="pr-10 cursor-pointer"
                      onClick={() => setGuarantorSearchOpen(true)}
                      readOnly
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      className="absolute right-0 top-0 h-full px-3"
                      onClick={() => setGuarantorSearchOpen(true)}
                    >
                      <Search className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="guarantorDescription">
                    Guarantor Details
                  </Label>
                  <Input
                    id="guarantorDescription"
                    placeholder="Guarantor details will be populated automatically"
                    value={formData.guarantorDescription}
                    readOnly
                    className="bg-muted"
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Submit Button */}
          <div className="flex justify-end">
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? "Creating Loan..." : "Create Loan Application"}
            </Button>
          </div>

          {/* Application Summary */}
          {selectedLoanType && formData.requestedAmount && (
            <Card>
              <CardHeader>
                <CardTitle>Application Summary</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <div className="text-center p-4 bg-gray-50 rounded-lg">
                    <div className="text-2xl font-bold text-gray-900">
                      KES{" "}
                      {Number.parseInt(formData.requestedAmount).toLocaleString(
                        "en-KE"
                      )}
                    </div>
                    <div className="text-sm text-gray-600">
                      Requested Amount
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
                      Total Amount to Pay
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </form>
      </div>

      <MemberSearchDialog
        open={memberSearchOpen}
        onOpenChange={setMemberSearchOpen}
        onSelectMember={handleMemberSelect}
        title="Select Member"
      />

      <LoanTypeSearchDialog
        open={loanTypeSearchOpen}
        onOpenChange={setLoanTypeSearchOpen}
        onSelectLoanType={handleLoanTypeSelect}
        title="Select Loan Type"
      />

      <MemberSearchDialog
        open={guarantorSearchOpen}
        onOpenChange={setGuarantorSearchOpen}
        onSelectMember={handleGuarantorSelect}
        title="Select Guarantor"
      />
    </div>
  );
}
