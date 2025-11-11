"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { TopNavigation } from "@/components/top-navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  ArrowLeft,
  DollarSign,
  Calendar,
  User,
  FileText,
  Download,
  CheckCircle,
  XCircle,
  Clock,
  AlertCircle,
  Phone,
  Mail,
  CreditCard,
  Building2,
  Users,
  Percent,
  CalendarDays,
  Loader2,
} from "lucide-react";
import {
  getLoanApplicationInfoAction,
  approveLoanAction,
  rejectLoanAction,
  disburseLoanAction,
} from "@/lib/services/loans/actions";
import { LoanApplicationInfo } from "@/lib/services/loans/data";
import { formatKenyanDate, formatCurrency } from "@/lib/shared/utils";
import { toast } from "@/hooks/use-toast";

export default function LoanInformationPage() {
  const params = useParams();
  const router = useRouter();
  const loanId = Number(params.id);

  const [loan, setLoan] = useState<LoanApplicationInfo | null>(null);
  const [loading, setLoading] = useState(true);
  const [processing, setProcessing] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const loanData = await getLoanApplicationInfoAction(loanId);
        setLoan(loanData);
      } catch (error) {
        console.error("Failed to fetch loan details:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [loanId]);

  const getStatusBadge = (status: string) => {
    const statusLower = status?.toLowerCase();
    switch (statusLower) {
      case "pending":
        return (
          <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-100">
            <Clock className="h-3 w-3 mr-1" />
            Pending
          </Badge>
        );
      case "approved":
        return (
          <Badge className="bg-blue-100 text-blue-800 hover:bg-blue-100">
            <CheckCircle className="h-3 w-3 mr-1" />
            Approved
          </Badge>
        );
      case "disbursed":
        return (
          <Badge className="bg-green-100 text-green-800 hover:bg-green-100">
            <CheckCircle className="h-3 w-3 mr-1" />
            Disbursed
          </Badge>
        );
      case "rejected":
        return (
          <Badge className="bg-red-100 text-red-800 hover:bg-red-100">
            <XCircle className="h-3 w-3 mr-1" />
            Rejected
          </Badge>
        );
      case "cancelled":
        return (
          <Badge className="bg-gray-100 text-gray-800 hover:bg-gray-100">
            <XCircle className="h-3 w-3 mr-1" />
            Cancelled
          </Badge>
        );
      default:
        return (
          <Badge variant="secondary">
            <AlertCircle className="h-3 w-3 mr-1" />
            {status}
          </Badge>
        );
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
        <p className="text-muted-foreground mt-2">Loading loan details...</p>
      </div>
    );
  }

  if (!loan) {
    return (
      <div>
        <TopNavigation
          breadcrumbs={[
            { label: "Dashboard", href: "/dashboard" },
            { label: "Loans", href: "/dashboard/loans/applications" },
            { label: "Not Found" },
          ]}
        />
        <div className="px-8 py-4 pt-20">
          <div className="flex flex-col items-center justify-center h-64 space-y-4">
            <p className="text-lg text-muted-foreground">
              Loan application not found
            </p>
            <Button
              onClick={() => router.push("/dashboard/loans/applications")}
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Loan Applications
            </Button>
          </div>
        </div>
      </div>
    );
  }

  const breadcrumbs = [
    { label: "Dashboard", href: "/dashboard" },
    { label: "Loans", href: "/dashboard/loans/applications" },
    { label: `Application #${loan.id}` },
  ];

  const handleApprove = async () => {
    if (!loan) return;
    setProcessing(true);
    try {
      await approveLoanAction(loan.id);
      toast({
        title: "Success",
        description: "Loan application approved successfully",
      });
      // Refresh data
      const loanData = await getLoanApplicationInfoAction(loanId);
      setLoan(loanData);
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to approve loan application",
        variant: "destructive",
      });
    } finally {
      setProcessing(false);
    }
  };

  const handleReject = async () => {
    if (!loan) return;
    setProcessing(true);
    try {
      await rejectLoanAction(loan.id, "Rejected by admin");
      toast({
        title: "Success",
        description: "Loan application rejected",
      });
      // Refresh data
      const loanData = await getLoanApplicationInfoAction(loanId);
      setLoan(loanData);
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to reject loan application",
        variant: "destructive",
      });
    } finally {
      setProcessing(false);
    }
  };

  const handleDisburse = async () => {
    if (!loan) return;
    setProcessing(true);
    try {
      await disburseLoanAction(loan.id);
      toast({
        title: "Success",
        description: "Loan disbursed successfully",
      });
      // Refresh data
      const loanData = await getLoanApplicationInfoAction(loanId);
      setLoan(loanData);
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to disburse loan",
        variant: "destructive",
      });
    } finally {
      setProcessing(false);
    }
  };

  const actions = (
    <div className="flex items-center gap-2">
      {loan?.status === "pending" && (
        <>
          <Button
            size="sm"
            onClick={handleApprove}
            disabled={processing}
            className="bg-green-600 hover:bg-green-700 disabled:opacity-50"
          >
            {processing ? (
              <Loader2 className="h-4 w-4 mr-2 animate-spin" />
            ) : (
              <CheckCircle className="h-4 w-4 mr-2" />
            )}
            {processing ? "Approving..." : "Approve"}
          </Button>
          <Button
            variant="destructive"
            size="sm"
            onClick={handleReject}
            disabled={processing}
            className="disabled:opacity-50"
          >
            {processing ? (
              <Loader2 className="h-4 w-4 mr-2 animate-spin" />
            ) : (
              <XCircle className="h-4 w-4 mr-2" />
            )}
            {processing ? "Rejecting..." : "Reject"}
          </Button>
        </>
      )}
      {loan?.status === "approved" && (
        <Button
          size="sm"
          onClick={handleDisburse}
          disabled={processing}
          className="bg-blue-600 hover:bg-blue-700 disabled:opacity-50"
        >
          {processing ? (
            <Loader2 className="h-4 w-4 mr-2 animate-spin" />
          ) : (
            <DollarSign className="h-4 w-4 mr-2" />
          )}
          {processing ? "Disbursing..." : "Disburse"}
        </Button>
      )}
      <Button variant="outline" size="sm" disabled={processing}>
        <Download className="h-4 w-4 mr-2" />
        Export
      </Button>
    </div>
  );

  return (
    <div>
      {/* Header Section */}
      <div className="mb-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900">
              Loan Application #{loan.id}
            </h1>
            <p className="text-sm text-muted-foreground mt-0.5">
              {loan.loan_type.name} • Applied{" "}
              {formatKenyanDate(loan.applied_at)}
            </p>
          </div>
          {getStatusBadge(loan.status)}
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-6">
        <Card className="border border-gray-200">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-medium text-muted-foreground">
                  Principal Amount
                </p>
                <p className="text-xl font-semibold mt-1">
                  {formatCurrency(loan.amount_requested)}
                </p>
              </div>
              <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center">
                <DollarSign className="h-5 w-5 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border border-gray-200">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-medium text-muted-foreground">
                  Total Amount (+ Interest)
                </p>
                <p className="text-xl font-semibold mt-1 text-green-600">
                  {formatCurrency(loan.amount)}
                </p>
              </div>
              <div className="h-10 w-10 rounded-full bg-green-100 flex items-center justify-center">
                <DollarSign className="h-5 w-5 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border border-gray-200">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-medium text-muted-foreground">
                  Interest Rate
                </p>
                <p className="text-xl font-semibold mt-1">
                  {loan.loan_type.default_interest_rate
                    ? `${loan.loan_type.default_interest_rate}%`
                    : "N/A"}
                </p>
                <p className="text-xs text-muted-foreground mt-0.5">
                  {loan.loan_type.interest_cycle === "monthly"
                    ? "Monthly"
                    : "Annual"}
                </p>
              </div>
              <div className="h-10 w-10 rounded-full bg-orange-100 flex items-center justify-center">
                <Percent className="h-5 w-5 text-orange-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border border-gray-200">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-medium text-muted-foreground">
                  Max Term
                </p>
                <p className="text-xl font-semibold mt-1">
                  {loan.loan_type.max_term_months
                    ? `${loan.loan_type.max_term_months} mo`
                    : "N/A"}
                </p>
              </div>
              <div className="h-10 w-10 rounded-full bg-purple-100 flex items-center justify-center">
                <CalendarDays className="h-5 w-5 text-purple-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border border-gray-200">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-medium text-muted-foreground">
                  Approvals Required
                </p>
                <p className="text-xl font-semibold mt-1">
                  {loan.no_of_approvals_required}
                </p>
              </div>
              <div className="h-10 w-10 rounded-full bg-orange-100 flex items-center justify-center">
                <CheckCircle className="h-5 w-5 text-orange-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Main Details */}
        <div className="lg:col-span-2 space-y-6">
          {/* Member Information */}
          <Card className="border border-gray-200">
            <CardHeader>
              <CardTitle className="text-base font-medium">
                Member Information
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-start gap-4">
                <Avatar className="h-14 w-14">
                  <AvatarFallback className="bg-blue-100 text-blue-600 text-lg">
                    {loan.member.full_name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")
                      .toUpperCase()}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1 space-y-3">
                  <div>
                    <h3 className="text-base font-semibold">
                      {loan.member.full_name}
                    </h3>
                    <p className="text-xs text-muted-foreground">
                      Member ID: {loan.member.id}
                    </p>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {loan.member.phone_number && (
                      <div className="flex items-center gap-2 text-sm">
                        <Phone className="h-4 w-4 text-muted-foreground" />
                        <span>{loan.member.phone_number}</span>
                      </div>
                    )}
                    {loan.member.email && (
                      <div className="flex items-center gap-2 text-sm">
                        <Mail className="h-4 w-4 text-muted-foreground" />
                        <span className="truncate">{loan.member.email}</span>
                      </div>
                    )}
                    {loan.member.national_id && (
                      <div className="flex items-center gap-2 text-sm">
                        <CreditCard className="h-4 w-4 text-muted-foreground" />
                        <span>{loan.member.national_id}</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Loan Details */}
          <Card className="border border-gray-200">
            <CardHeader>
              <CardTitle className="text-base font-medium">
                Loan Details
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <p className="text-xs font-medium text-muted-foreground">
                    Loan Type
                  </p>
                  <p className="text-sm font-medium mt-1">
                    {loan.loan_type.name}
                  </p>
                  {loan.loan_type.description && (
                    <p className="text-xs text-muted-foreground mt-0.5">
                      {loan.loan_type.description}
                    </p>
                  )}
                </div>
                <div>
                  <p className="text-xs font-medium text-muted-foreground">
                    Principal Amount
                  </p>
                  <p className="text-sm font-semibold mt-1">
                    {formatCurrency(loan.amount_requested)}
                  </p>
                </div>
                <div>
                  <p className="text-xs font-medium text-muted-foreground">
                    Total Amount (with Interest)
                  </p>
                  <p className="text-sm font-semibold text-green-600 mt-1">
                    {formatCurrency(loan.amount)}
                  </p>
                </div>
                <div>
                  <p className="text-xs font-medium text-muted-foreground">
                    Interest
                  </p>
                  <p className="text-sm font-semibold text-orange-600 mt-1">
                    {formatCurrency(loan.amount - loan.amount_requested)}
                  </p>
                </div>
                <div>
                  <p className="text-xs font-medium text-muted-foreground">
                    Application Date
                  </p>
                  <p className="text-sm mt-1">
                    {formatKenyanDate(loan.applied_at)}
                  </p>
                </div>
                {loan.disbursed_at && (
                  <div>
                    <p className="text-xs font-medium text-muted-foreground">
                      Disbursed Date
                    </p>
                    <p className="text-sm mt-1">
                      {formatKenyanDate(loan.disbursed_at)}
                    </p>
                  </div>
                )}
              </div>
              {loan.purpose && (
                <div>
                  <p className="text-xs font-medium text-muted-foreground mb-2">
                    Purpose
                  </p>
                  <div className="bg-muted rounded-lg p-3">
                    <p className="text-sm">{loan.purpose}</p>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Account Information */}
          <Card className="border border-gray-200">
            <CardHeader>
              <CardTitle className="text-base font-medium">
                Account Information
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <p className="text-xs font-medium text-muted-foreground">
                    Account Type
                  </p>
                  <p className="text-sm font-medium mt-1">
                    {loan.account_type.label}
                  </p>
                  {loan.account_type.description && (
                    <p className="text-xs text-muted-foreground mt-0.5">
                      {loan.account_type.description}
                    </p>
                  )}
                </div>
                <div>
                  <p className="text-xs font-medium text-muted-foreground">
                    Account ID
                  </p>
                  <p className="text-sm font-mono mt-1">{loan.account.id}</p>
                </div>
                <div>
                  <p className="text-xs font-medium text-muted-foreground">
                    Account Status
                  </p>
                  <Badge variant="secondary" className="mt-1">
                    {loan.account.status}
                  </Badge>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Guarantors */}
          {loan.guarantors && loan.guarantors.length > 0 && (
            <Card className="border border-gray-200">
              <CardHeader>
                <CardTitle className="text-base font-medium flex items-center gap-2">
                  <Users className="h-4 w-4" />
                  Guarantors ({loan.guarantors.length})
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="border rounded-lg">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Name</TableHead>
                        <TableHead>Email</TableHead>
                        <TableHead>Phone</TableHead>
                        <TableHead>Guaranteed Amount</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {loan.guarantors.map((guarantor) => (
                        <TableRow key={guarantor.id}>
                          <TableCell className="font-medium">
                            <div className="flex items-center gap-3">
                              <Avatar className="h-8 w-8">
                                <AvatarFallback className="bg-gray-200 text-gray-600 text-xs">
                                  {guarantor.full_name
                                    .split(" ")
                                    .slice(0, 2)
                                    .map((n) => n[0])
                                    .join("")
                                    .toUpperCase()}
                                </AvatarFallback>
                              </Avatar>
                              {guarantor.full_name}
                            </div>
                          </TableCell>
                          <TableCell>{guarantor.email}</TableCell>
                          <TableCell>{guarantor.phone_number}</TableCell>
                          <TableCell>
                            KES {guarantor.amount.toLocaleString()}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Right Column - Status & Timeline */}
        <div className="space-y-6">
          {/* Status Card */}
          <Card className="border border-gray-200">
            <CardHeader>
              <CardTitle className="text-base font-medium">
                Application Status
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Current Status</span>
                {getStatusBadge(loan.status)}
              </div>
              <Separator />
              <div className="space-y-3">
                <div className="flex justify-between items-start">
                  <span className="text-xs text-muted-foreground">Applied</span>
                  <span className="text-xs font-medium">
                    {formatKenyanDate(loan.applied_at)}
                  </span>
                </div>
                {loan.disbursed_at && (
                  <div className="flex justify-between items-start">
                    <span className="text-xs text-muted-foreground">
                      Disbursed
                    </span>
                    <span className="text-xs font-medium">
                      {formatKenyanDate(loan.disbursed_at)}
                    </span>
                  </div>
                )}
                <div className="flex justify-between items-start">
                  <span className="text-xs text-muted-foreground">
                    Last Updated
                  </span>
                  <span className="text-xs font-medium">
                    {formatKenyanDate(loan.updated_at)}
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Staff Information */}
          {loan.staff && (
            <Card className="border border-gray-200">
              <CardHeader>
                <CardTitle className="text-base font-medium">
                  Processed By
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-3">
                  <Avatar className="h-10 w-10">
                    <AvatarFallback className="bg-purple-100 text-purple-600">
                      {loan.staff.full_name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")
                        .toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="text-sm font-medium">
                      {loan.staff.full_name}
                    </p>
                    {loan.staff.email && (
                      <p className="text-xs text-muted-foreground">
                        {loan.staff.email}
                      </p>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Disbursed By */}
          {loan.disbursed_by && (
            <Card className="border border-gray-200">
              <CardHeader>
                <CardTitle className="text-base font-medium">
                  Disbursed By
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-3">
                  <Avatar className="h-10 w-10">
                    <AvatarFallback className="bg-green-100 text-green-600">
                      {loan.disbursed_by.full_name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")
                        .toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="text-sm font-medium">
                      {loan.disbursed_by.full_name}
                    </p>
                    {loan.disbursed_by.email && (
                      <p className="text-xs text-muted-foreground">
                        {loan.disbursed_by.email}
                      </p>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Approvals */}
          {loan.approvals && loan.approvals.length > 0 && (
            <Card className="border border-gray-200">
              <CardHeader>
                <CardTitle className="text-base font-medium flex items-center gap-2">
                  <CheckCircle className="h-4 w-4" />
                  Approvals ({loan.approvals.length}/
                  {loan.no_of_approvals_required})
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {loan.approvals.map((approval) => (
                    <div key={approval.id} className="border rounded-lg p-3">
                      <div className="flex items-start gap-3">
                        <Avatar className="h-8 w-8">
                          <AvatarFallback
                            className={`text-xs ${
                              approval.status === "approved"
                                ? "bg-green-100 text-green-600"
                                : approval.status === "rejected"
                                ? "bg-red-100 text-red-600"
                                : "bg-gray-100 text-gray-600"
                            }`}
                          >
                            {approval.user.full_name
                              .split(" ")
                              .map((n) => n[0])
                              .join("")
                              .toUpperCase()}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between gap-2">
                            <p className="text-sm font-medium">
                              {approval.user.full_name}
                            </p>
                            <Badge
                              variant={
                                approval.status === "approved"
                                  ? "default"
                                  : "destructive"
                              }
                              className={`text-xs ${
                                approval.status === "approved"
                                  ? "bg-green-100 text-green-800 hover:bg-green-100"
                                  : ""
                              }`}
                            >
                              {approval.status}
                            </Badge>
                          </div>
                          <p className="text-xs text-muted-foreground mt-0.5">
                            {formatKenyanDate(approval.created_at)}
                          </p>
                          {approval.noted && (
                            <p className="text-xs text-muted-foreground mt-1 italic">
                              "{approval.noted}"
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Repayment Info */}
          {loan.loan_repayment && (
            <Card className="border border-gray-200">
              <CardHeader>
                <CardTitle className="text-base font-medium">
                  Repayment Status
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div>
                  <p className="text-xs text-muted-foreground">Due Date</p>
                  <p className="text-sm font-medium mt-1">
                    {formatKenyanDate(loan.loan_repayment.due_date)}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Amount Due</p>
                  <p className="text-sm font-semibold mt-1">
                    {formatCurrency(loan.loan_repayment.amount_due)}
                  </p>
                </div>
                {loan.loan_repayment.amount_paid && (
                  <div>
                    <p className="text-xs text-muted-foreground">Amount Paid</p>
                    <p className="text-sm font-semibold text-green-600 mt-1">
                      {formatCurrency(loan.loan_repayment.amount_paid)}
                    </p>
                  </div>
                )}
                <div>
                  <p className="text-xs text-muted-foreground">Status</p>
                  <Badge variant="secondary" className="mt-1">
                    {loan.loan_repayment.status}
                  </Badge>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
