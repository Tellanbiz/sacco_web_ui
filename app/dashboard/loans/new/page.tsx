"use client";

import { useState, useEffect } from "react";
import { TopNavigation } from "@/components/top-navigation";
import { Button } from "@/components/ui/button";
import { Search } from "lucide-react";
import { MemberSearchSidebar } from "@/components/features/loans/member-search-sidebar";
import { LoanTypeSearchSidebar } from "@/components/features/loan-types/loan-type-search-sidebar";
import { GuarantorAmountDialog } from "@/components/features/loan-applications/guarantor-amount-dialog";
import { MemberInformation } from "@/components/features/loan-applications/member-information";
import { LoanDetails } from "@/components/features/loan-applications/loan-details";
import { ApplicationSummary } from "@/components/features/loan-applications/application-summary";
import { createLoanAction } from "@/lib/services/loans/actions";
import { getMemberAccountsByIdAction } from "@/lib/services/accounting/actions";
import { Account } from "@/lib/services/accounting/data";
import { useRouter } from "next/navigation";
import { toast } from "@/hooks/use-toast";
import { useLoanCalculations } from "@/hooks/use-loan-calculations";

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

interface Guarantor extends Member {
  amount: number;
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

  const [uiState, setUiState] = useState({
    selectedLoanType: null as LoanType | null,
    memberAccounts: [] as Account[],
    memberSearchOpen: false,
    loanTypeSearchOpen: false,
    guarantorSearchOpen: false,
    isSubmitting: false,
    guarantorDialogOpen: false,
    selectedMemberForGuarantor: null as Member | null,
    guarantorAmount: "",
    guarantors: [] as Guarantor[]
  });

  const { monthlyPayment: calculatedPayment, totalAmount, totalInterest } = useLoanCalculations(
    formData.requestedAmount,
    formData.repaymentPeriod,
    uiState.selectedLoanType
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setUiState(prev => ({ ...prev, isSubmitting: true }));

    try {
      const loanData = {
        loan_type_id: parseInt(formData.loanTypeId),
        amount_requested: parseFloat(formData.requestedAmount),
        purpose: formData.purpose,
        member_id: parseInt(formData.memberId),
        account_id: parseInt(formData.accountId),
        members: uiState.guarantors.map((g) => ({ id: g.id, amount: g.amount })),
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
      setUiState(prev => ({ ...prev, isSubmitting: false }));
    }
  };

  const handleMemberSelect = async (member: Member) => {
    setFormData({
      ...formData,
      memberId: member.id.toString(),
      memberDescription: `${member.full_name} - ${member.email} - ${member.phone_number}`,
    });

    try {
      const accounts = await getMemberAccountsByIdAction(member.id);
      setUiState(prev => ({ ...prev, memberAccounts: accounts }));
    } catch (error) {
      console.error("Failed to fetch member accounts:", error);
      setUiState(prev => ({ ...prev, memberAccounts: [] }));
      toast({
        title: "Error",
        description: "Failed to load member accounts",
        variant: "destructive",
      });
    }
  };

  const handleLoanTypeSelect = (loanType: LoanType) => {
    setUiState(prev => ({ ...prev, selectedLoanType: loanType }));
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
    if (uiState.guarantors.some((g) => g.id === member.id)) {
      toast({
        title: "Guarantor Already Added",
        description: `${member.full_name} is already in the guarantors list`,
        variant: "destructive",
      });
      return;
    }

    if (formData.memberId && member.id.toString() === formData.memberId) {
      toast({
        title: "Invalid Guarantor",
        description: "The loan applicant cannot be their own guarantor",
        variant: "destructive",
      });
      return;
    }

    setUiState(prev => ({ 
      ...prev, 
      selectedMemberForGuarantor: member,
      guarantorDialogOpen: true 
    }));
  };

  const handleRemoveGuarantor = (memberId: number) => {
    setUiState(prev => ({ 
      ...prev, 
      guarantors: prev.guarantors.filter((g) => g.id !== memberId) 
    }));
  };



  const handleAddGuarantorWithAmount = () => {
    if (!uiState.selectedMemberForGuarantor || !uiState.guarantorAmount) {
      toast({
        title: "Error",
        description: "Please enter a valid amount",
        variant: "destructive",
      });
      return;
    }

    const amount = parseFloat(uiState.guarantorAmount);
    if (amount <= 0) {
      toast({
        title: "Error",
        description: "Amount must be greater than 0",
        variant: "destructive",
      });
      return;
    }

    setUiState(prev => ({
      ...prev,
      guarantors: [...prev.guarantors, { ...prev.selectedMemberForGuarantor!, amount }],
      guarantorDialogOpen: false,
      selectedMemberForGuarantor: null,
      guarantorAmount: ""
    }));
  };

  return (
    <div className="min-h-screen bg-white">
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
      <div className="bg-white border-b mt-4 sm:mt-18">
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
                disabled={uiState.isSubmitting}
                className="flex-1 md:flex-none whitespace-nowrap w-full md:w-auto"
              >
                {uiState.isSubmitting ? "Creating..." : "Submit Application"}
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-6 sm:py-8 pb-16 sm:pb-20">
        <form onSubmit={handleSubmit} className="space-y-6">
          <MemberInformation
            memberDescription={formData.memberDescription}
            memberId={formData.memberId}
            accountDescription={formData.accountDescription}
            accountId={formData.accountId}
            memberAccounts={uiState.memberAccounts}
            onMemberSearch={() => setUiState(prev => ({ ...prev, memberSearchOpen: true }))}
            onAccountSelect={handleAccountSelect}
          />

          <LoanDetails
            loanTypeDescription={formData.loanTypeDescription}
            loanTypeId={formData.loanTypeId}
            requestedAmount={formData.requestedAmount}
            repaymentPeriod={formData.repaymentPeriod}
            purpose={formData.purpose}
            noOfApprovalsRequired={formData.noOfApprovalsRequired}
            selectedLoanType={uiState.selectedLoanType}
            calculatedPayment={calculatedPayment}
            totalAmount={totalAmount}
            totalInterest={totalInterest}
            guarantors={uiState.guarantors}
            onLoanTypeSearch={() => setUiState(prev => ({ ...prev, loanTypeSearchOpen: true }))}
            onRequestedAmountChange={(value) =>
              setFormData({ ...formData, requestedAmount: value })
            }
            onPurposeChange={(value) =>
              setFormData({ ...formData, purpose: value })
            }
            onNoOfApprovalsRequiredChange={(value) =>
              setFormData({ ...formData, noOfApprovalsRequired: value })
            }
            onGuarantorSearch={() => setUiState(prev => ({ ...prev, guarantorSearchOpen: true }))}
            onRemoveGuarantor={handleRemoveGuarantor}
          />

          <ApplicationSummary
            selectedLoanType={uiState.selectedLoanType}
            requestedAmount={formData.requestedAmount}
            totalAmount={totalAmount}
            totalInterest={totalInterest}
            repaymentPeriod={formData.repaymentPeriod}
          />
        </form>
      </div>

      <MemberSearchSidebar
        open={uiState.memberSearchOpen}
        onOpenChange={(open) => setUiState(prev => ({ ...prev, memberSearchOpen: open }))}
        onSelectMember={handleMemberSelect}
        title="Select Member"
      />

      <LoanTypeSearchSidebar
        open={uiState.loanTypeSearchOpen}
        onOpenChange={(open) => setUiState(prev => ({ ...prev, loanTypeSearchOpen: open }))}
        onSelectLoanType={handleLoanTypeSelect}
        title="Select Loan Type"
      />

      <MemberSearchSidebar
        open={uiState.guarantorSearchOpen}
        onOpenChange={(open) => setUiState(prev => ({ ...prev, guarantorSearchOpen: open }))}
        onSelectMember={handleGuarantorSelect}
        title="Select Guarantor"
      />

      <GuarantorAmountDialog
        open={uiState.guarantorDialogOpen}
        onOpenChange={(open) => setUiState(prev => ({ ...prev, guarantorDialogOpen: open }))}
        selectedMember={uiState.selectedMemberForGuarantor}
        amount={uiState.guarantorAmount}
        onAmountChange={(amount) => setUiState(prev => ({ ...prev, guarantorAmount: amount }))}
        onConfirm={handleAddGuarantorWithAmount}
      />
    </div>
  );
}
