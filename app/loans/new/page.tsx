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
  description: string;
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
  const [formData, setFormData] = useState({
    memberId: "",
    memberDescription: "",
    loanTypeId: "",
    loanTypeDescription: "",
    requestedAmount: "",
    purpose: "",
    purposeDescription: "",
    repaymentPeriod: "",
    guarantor1: "",
    guarantor1Description: "",
    guarantor2: "",
    guarantor2Description: "",
    collateral: "",
    collateralDescription: "",
    otherLoans: "",
    otherLoansDescription: "",
    monthlyIncome: "",
    incomeSource: "",
  });

  const [calculatedPayment, setCalculatedPayment] = useState<number | null>(
    null
  );
  const [totalAmount, setTotalAmount] = useState<number | null>(null);
  const [selectedLoanType, setSelectedLoanType] = useState<LoanType | null>(
    null
  );
  const [memberSearchOpen, setMemberSearchOpen] = useState(false);
  const [loanTypeSearchOpen, setLoanTypeSearchOpen] = useState(false);
  const [guarantor1SearchOpen, setGuarantor1SearchOpen] = useState(false);
  const [guarantor2SearchOpen, setGuarantor2SearchOpen] = useState(false);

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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log("Loan application submitted:", formData);
  };

  const handleMemberSelect = (member: Member) => {
    setFormData({
      ...formData,
      memberId: member.id.toString(),
      memberDescription: `${member.full_name} - ${member.email} - ${member.phone_number}`,
    });
  };

  const handleLoanTypeSelect = (loanType: LoanType) => {
    setSelectedLoanType(loanType);
    setFormData({
      ...formData,
      loanTypeId: loanType.id.toString(),
      loanTypeDescription: `${loanType.name} - ${loanType.default_interest_rate}% APR - Max Term: ${loanType.max_term_months} months`,
      repaymentPeriod: loanType.max_term_months.toString(),
    });
  };

  const handleGuarantor1Select = (member: Member) => {
    setFormData({
      ...formData,
      guarantor1: member.id.toString(),
      guarantor1Description: `${member.full_name} - ${member.email} - ${member.phone_number}`,
    });
  };

  const handleGuarantor2Select = (member: Member) => {
    setFormData({
      ...formData,
      guarantor2: member.id.toString(),
      guarantor2Description: `${member.full_name} - ${member.email} - ${member.phone_number}`,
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
                  <Label htmlFor="monthlyIncome">Monthly Income (KES)</Label>
                  <Input
                    id="monthlyIncome"
                    type="number"
                    placeholder="Enter monthly income"
                    value={formData.monthlyIncome}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        monthlyIncome: e.target.value,
                      })
                    }
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="incomeSource">Income Source</Label>
                  <Input
                    id="incomeSource"
                    placeholder="Employment, business, etc."
                    value={formData.incomeSource}
                    onChange={(e) =>
                      setFormData({ ...formData, incomeSource: e.target.value })
                    }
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
                  <Label htmlFor="purposeDescription">
                    Purpose Description
                  </Label>
                  <Textarea
                    id="purposeDescription"
                    placeholder="Provide detailed information about how the loan will be used"
                    value={formData.purposeDescription}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        purposeDescription: e.target.value,
                      })
                    }
                    rows={3}
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Guarantors */}
          <Card>
            <CardHeader>
              <CardTitle>Guarantors</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="guarantor1">
                    Primary Guarantor (Member ID)
                  </Label>
                  <div className="relative">
                    <Input
                      id="guarantor1"
                      placeholder="Click to search for guarantor"
                      value={formData.guarantor1}
                      onChange={(e) =>
                        setFormData({ ...formData, guarantor1: e.target.value })
                      }
                      className="pr-10 cursor-pointer"
                      onClick={() => setGuarantor1SearchOpen(true)}
                      readOnly
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      className="absolute right-0 top-0 h-full px-3"
                      onClick={() => setGuarantor1SearchOpen(true)}
                    >
                      <Search className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="guarantor1Description">
                    Primary Guarantor Details
                  </Label>
                  <Input
                    id="guarantor1Description"
                    placeholder="Guarantor details will be populated automatically"
                    value={formData.guarantor1Description}
                    readOnly
                    className="bg-muted"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="guarantor2">
                    Secondary Guarantor (Member ID)
                  </Label>
                  <div className="relative">
                    <Input
                      id="guarantor2"
                      placeholder="Click to search for guarantor"
                      value={formData.guarantor2}
                      onChange={(e) =>
                        setFormData({ ...formData, guarantor2: e.target.value })
                      }
                      className="pr-10 cursor-pointer"
                      onClick={() => setGuarantor2SearchOpen(true)}
                      readOnly
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      className="absolute right-0 top-0 h-full px-3"
                      onClick={() => setGuarantor2SearchOpen(true)}
                    >
                      <Search className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="guarantor2Description">
                    Secondary Guarantor Details
                  </Label>
                  <Input
                    id="guarantor2Description"
                    placeholder="Guarantor details will be populated automatically"
                    value={formData.guarantor2Description}
                    readOnly
                    className="bg-muted"
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Additional Information */}
          <Card>
            <CardHeader>
              <CardTitle>Additional Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="collateral">
                  Collateral/Security (Optional)
                </Label>
                <Textarea
                  id="collateral"
                  placeholder="Describe any collateral or security offered"
                  value={formData.collateral}
                  onChange={(e) =>
                    setFormData({ ...formData, collateral: e.target.value })
                  }
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="collateralDescription">
                  Collateral Details
                </Label>
                <Textarea
                  id="collateralDescription"
                  placeholder="Provide detailed information about the collateral including estimated value, condition, and ownership documents"
                  value={formData.collateralDescription}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      collateralDescription: e.target.value,
                    })
                  }
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="otherLoans">Other Outstanding Loans</Label>
                <Textarea
                  id="otherLoans"
                  placeholder="List any other outstanding loans or financial obligations"
                  value={formData.otherLoans}
                  onChange={(e) =>
                    setFormData({ ...formData, otherLoans: e.target.value })
                  }
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="otherLoansDescription">
                  Outstanding Loans Details
                </Label>
                <Textarea
                  id="otherLoansDescription"
                  placeholder="Provide details about outstanding loans including amounts, monthly payments, remaining terms, and lenders"
                  value={formData.otherLoansDescription}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      otherLoansDescription: e.target.value,
                    })
                  }
                />
              </div>
            </CardContent>
          </Card>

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
        open={guarantor1SearchOpen}
        onOpenChange={setGuarantor1SearchOpen}
        onSelectMember={handleGuarantor1Select}
        title="Select Primary Guarantor"
      />

      <MemberSearchDialog
        open={guarantor2SearchOpen}
        onOpenChange={setGuarantor2SearchOpen}
        onSelectMember={handleGuarantor2Select}
        title="Select Secondary Guarantor"
      />
    </div>
  );
}
