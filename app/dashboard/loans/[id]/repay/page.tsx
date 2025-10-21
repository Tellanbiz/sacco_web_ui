"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  ArrowLeft,
  CreditCard,
  DollarSign,
  Calendar,
  Loader2,
  CheckCircle,
  AlertCircle,
  ChevronRight,
  Wallet,
} from "lucide-react";
import { repayLoanAction } from "@/lib/services/loans/actions";
import { getLoanApplicationInfoAction } from "@/lib/services/loans/actions";
import { LoanApplicationInfo } from "@/lib/services/loans/data";
import { formatKenyanDate, formatCurrency } from "@/lib/shared/utils";
import { toast } from "@/hooks/use-toast";
import { getMemberAccountsById } from "@/lib/services/accounting/service";
import { Account } from "@/lib/services/accounting/data";
import { AccountSelectionSidebar } from "@/components/features/loans/account-selection-sidebar";

export default function LoanRepaymentPage() {
  const params = useParams();
  const router = useRouter();
  const loanId = Number(params.id);

  const [loan, setLoan] = useState<LoanApplicationInfo | null>(null);
  const [loading, setLoading] = useState(true);
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [accounts, setAccounts] = useState<Account[]>([]);
  const [loadingAccounts, setLoadingAccounts] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Repayment form state
  const [selectedAccount, setSelectedAccount] = useState<Account | null>(null);
  const [amount, setAmount] = useState("");

  useEffect(() => {
    const fetchLoan = async () => {
      try {
        setLoading(true);
        const loanData = await getLoanApplicationInfoAction(loanId);
        setLoan(loanData);

        // Fetch accounts for member and guarantors
        await fetchAccounts(loanData);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Failed to load loan details"
        );
        toast({
          title: "Error",
          description: "Failed to load loan details",
          variant: "destructive",
        });
      } finally {
        setLoading(false);
      }
    };

    fetchLoan();
  }, [loanId]);

  const fetchAccounts = async (loanData: LoanApplicationInfo) => {
    try {
      setLoadingAccounts(true);
      const allAccounts: Account[] = [];

      // Fetch member's accounts
      const memberAccounts = await getMemberAccountsById(loanData.member.id);
      allAccounts.push(...memberAccounts);

      // Fetch guarantors' accounts
      if (loanData.guarantors && loanData.guarantors.length > 0) {
        for (const guarantor of loanData.guarantors) {
          const guarantorAccounts = await getMemberAccountsById(guarantor.id);
          allAccounts.push(...guarantorAccounts);
        }
      }

      // Filter only active accounts
      const activeAccounts = allAccounts.filter(
        (acc) => acc.status === "active"
      );
      setAccounts(allAccounts);
    } catch (err) {
      console.error("Failed to fetch accounts:", err);
      toast({
        title: "Warning",
        description: "Failed to load some accounts",
        variant: "destructive",
      });
    } finally {
      setLoadingAccounts(false);
    }
  };

  const handleRepayment = async () => {
    if (!loan || !selectedAccount || !amount) {
      toast({
        title: "Validation Error",
        description: "Please fill in all required fields",
        variant: "destructive",
      });
      return;
    }

    const paymentAmount = parseFloat(amount);
    if (isNaN(paymentAmount) || paymentAmount <= 0) {
      toast({
        title: "Invalid Amount",
        description: "Please enter a valid payment amount",
        variant: "destructive",
      });
      return;
    }

    setProcessing(true);
    try {
      await repayLoanAction({
        loan_application_id: loan.id,
        source_account_id: selectedAccount.account_id,
        amount: paymentAmount,
      });

      toast({
        title: "Success",
        description: `Payment of ${formatCurrency(
          paymentAmount
        )} processed successfully`,
      });

      // Refresh loan data
      const updatedLoan = await getLoanApplicationInfoAction(loanId);
      setLoan(updatedLoan);

      // Reset form
      setAmount("");
      setSelectedAccount(null);

      // Redirect to transactions tab
      router.push(`/dashboard/loans/${loanId}/transactions`);
    } catch (err) {
      toast({
        title: "Payment Failed",
        description:
          err instanceof Error ? err.message : "Failed to process payment",
        variant: "destructive",
      });
    } finally {
      setProcessing(false);
    }
  };

  const getStatusBadge = (status: string) => {
    const statusLower = status?.toLowerCase();
    switch (statusLower) {
      case "pending":
        return (
          <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-100">
            <AlertCircle className="h-3 w-3 mr-1" />
            Pending
          </Badge>
        );
      case "paid":
        return (
          <Badge className="bg-green-100 text-green-800 hover:bg-green-100">
            <CheckCircle className="h-3 w-3 mr-1" />
            Paid
          </Badge>
        );
      case "overdue":
        return (
          <Badge className="bg-red-100 text-red-800 hover:bg-red-100">
            <AlertCircle className="h-3 w-3 mr-1" />
            Overdue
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
      </div>
    );
  }

  if (!loan) {
    return (
      <Card className="border-red-200 bg-red-50">
        <CardContent className="pt-6">
          <p className="text-red-600">Loan not found</p>
          <Button
            onClick={() => router.push("/dashboard/loans/applications")}
            className="mt-4"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Loans
          </Button>
        </CardContent>
      </Card>
    );
  }

  const remainingBalance =
    loan.amount - (loan.loan_repayment?.amount_paid || 0);
  const dueDate = loan.loan_repayment?.due_date;
  const isOverdue =
    dueDate && new Date(dueDate) < new Date() && remainingBalance > 0;

  return (
    <div className="space-y-6">
      {/* Loan Summary */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <CreditCard className="h-5 w-5" />
            Loan Repayment
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <p className="text-xs font-medium text-muted-foreground">
                Remaining Balance
              </p>
              <p className="text-2xl font-bold text-red-600">
                {formatCurrency(remainingBalance)}
              </p>
            </div>
            <div>
              <p className="text-xs font-medium text-muted-foreground">
                Due Date
              </p>
              <p className="text-lg font-semibold flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                {dueDate ? formatKenyanDate(dueDate) : "N/A"}
                {isOverdue && (
                  <Badge variant="destructive" className="ml-2">
                    Overdue
                  </Badge>
                )}
              </p>
            </div>
            <div>
              <p className="text-xs font-medium text-muted-foreground">
                Status
              </p>
              <div className="mt-1">
                {loan.loan_repayment ? (
                  getStatusBadge(loan.loan_repayment.status)
                ) : (
                  <Badge variant="secondary">Unknown</Badge>
                )}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Repayment Form */}
      <Card>
        <CardHeader>
          <CardTitle>Make a Payment</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Source Account Selection */}
            <div className="space-y-2">
              <Label htmlFor="account">Source Account *</Label>
              <Button
                variant="outline"
                className="w-full justify-between"
                disabled={loadingAccounts}
                onClick={() => setSidebarOpen(true)}
              >
                {selectedAccount ? (
                  <div className="flex items-center gap-2">
                    <Wallet className="h-4 w-4" />
                    <span className="truncate">
                      {selectedAccount.account_type.label} -{" "}
                      {selectedAccount.member.full_name}
                    </span>
                  </div>
                ) : (
                  <span className="text-muted-foreground">
                    Select source account
                  </span>
                )}
                <ChevronRight className="h-4 w-4" />
              </Button>

              <AccountSelectionSidebar
                open={sidebarOpen}
                onOpenChange={setSidebarOpen}
                accounts={accounts}
                selectedAccount={selectedAccount}
                onSelectAccount={(account) => {
                  setSelectedAccount(account);
                  setSidebarOpen(false);
                }}
                loading={loadingAccounts}
              />

              {selectedAccount && (
                <p className="text-xs text-muted-foreground">
                  Available Balance: {formatCurrency(selectedAccount.balance)}
                </p>
              )}
            </div>

            {/* Payment Amount */}
            <div className="space-y-2">
              <Label htmlFor="amount">Payment Amount *</Label>
              <div className="relative">
                <DollarSign className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  id="amount"
                  type="number"
                  placeholder="0.00"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className="pl-10"
                  min="0"
                  step="0.01"
                />
              </div>
              <p className="text-xs text-muted-foreground">
                Maximum: {formatCurrency(remainingBalance)}
              </p>
            </div>
          </div>

          <Separator />

          {/* Quick Amount Buttons */}
          <div className="space-y-2">
            <Label>Quick Amounts</Label>
            <div className="flex gap-2 flex-wrap">
              {[1000, 5000, 10000, 25000, 50000].map((quickAmount) => (
                <Button
                  key={quickAmount}
                  variant="outline"
                  size="sm"
                  onClick={() => setAmount(quickAmount.toString())}
                  disabled={quickAmount > remainingBalance}
                >
                  {formatCurrency(quickAmount)}
                </Button>
              ))}
              <Button
                variant="outline"
                size="sm"
                onClick={() => setAmount(remainingBalance.toString())}
              >
                Full Balance
              </Button>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-4 pt-4">
            <Button
              onClick={handleRepayment}
              disabled={processing || !selectedAccount || !amount}
              className="flex-1"
            >
              {processing ? (
                <>
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                  Processing Payment...
                </>
              ) : (
                <>
                  <DollarSign className="h-4 w-4 mr-2" />
                  Make Payment
                </>
              )}
            </Button>
            <Button
              variant="outline"
              onClick={() => router.push(`/dashboard/loans/${loanId}`)}
              disabled={processing}
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Cancel
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Payment History Preview */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Payments</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">
            View detailed payment history in the Transactions tab.
          </p>
          <Button
            variant="outline"
            className="mt-4"
            onClick={() =>
              router.push(`/dashboard/loans/${loanId}/transactions`)
            }
          >
            View Transactions
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
