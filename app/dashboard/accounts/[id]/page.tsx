"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { TopNavigation } from "@/components/top-navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  DollarSign,
  TrendingUp,
  User,
  CreditCard,
  FileText,
  Calendar,
} from "lucide-react";
import {
  getMemberAccountsAction,
  getLoanApplicationsByAccountIDAction,
} from "@/lib/services/accounting/actions";
import { Account } from "@/lib/services/accounting/data";
import { getTransactionsByAccountID } from "@/lib/services/transactions/get";
import { Transaction } from "@/lib/services/transactions/models";
import { LoanApplication } from "@/lib/services/loans/data";
import { formatKenyanDate, formatCurrency } from "@/lib/shared/utils";
import { AccountTransactionsTable } from "@/components/features/accounts/account-transactions-table";
import { AccountLoanApplicationsTable } from "@/components/features/accounts/account-loan-applications-table";

export default function AccountDetailPage() {
  const params = useParams();
  const router = useRouter();
  const accountId = Number(params.id);

  const [account, setAccount] = useState<Account | null>(null);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loanApplications, setLoanApplications] = useState<LoanApplication[]>(
    []
  );
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("transactions");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [accountsData, transactionsData, loansData] = await Promise.all([
          getMemberAccountsAction(),
          getTransactionsByAccountID(accountId),
          getLoanApplicationsByAccountIDAction(accountId, "none"),
        ]);
        const foundAccount = accountsData.find(
          (acc) => acc.account_id === accountId
        );
        setAccount(foundAccount || null);
        setTransactions(transactionsData);
        setLoanApplications(loansData);
      } catch (error) {
        console.error("Failed to fetch account details:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [accountId]);

  const getStatusBadge = (status: string) => {
    switch (status?.toLowerCase()) {
      case "active":
        return (
          <Badge className="bg-green-100 text-green-800 hover:bg-green-100">
            Active
          </Badge>
        );
      case "dormant":
        return (
          <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-100">
            Dormant
          </Badge>
        );
      case "closed":
        return (
          <Badge className="bg-red-100 text-red-800 hover:bg-red-100">
            Closed
          </Badge>
        );
      default:
        return <Badge variant="secondary">{status}</Badge>;
    }
  };

  const breadcrumbs = [
    { label: "Dashboard", href: "/dashboard" },
    { label: "Accounts", href: "/dashboard/accounts" },
    { label: account ? `Account #${account.account_id}` : "Account Details" },
  ];

  if (loading && !account) {
    return (
      <div>
        <TopNavigation breadcrumbs={breadcrumbs} />
        <div className="px-8 p-4 pt-20">
          <div className="flex items-center justify-center py-12">
            <p className="text-muted-foreground">Loading account details...</p>
          </div>
        </div>
      </div>
    );
  }

  if (!account) {
    return (
      <div>
        <TopNavigation breadcrumbs={breadcrumbs} />
        <div className="px-8 p-4 pt-20">
          <div className="flex items-center justify-center py-12">
            <p className="text-muted-foreground">Account not found</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      <TopNavigation breadcrumbs={breadcrumbs} />

      <div className="pt-20">
        <div className="flex gap-6">
          {/* Main Content Area - Left Side with Tabs */}
          <div className="flex-1 min-w-0">
            <div className="space-y-6">
              {/* Material Design Tabs with Bottom Border */}
              <div className="border-b border-gray-200 px-8">
                <div className="flex space-x-8">
                  <button
                    onClick={() => setActiveTab("transactions")}
                    className={`pb-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                      activeTab === "transactions"
                        ? "border-blue-600 text-blue-600"
                        : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                    }`}
                  >
                    Transactions
                  </button>
                  <button
                    onClick={() => setActiveTab("loans")}
                    className={`pb-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                      activeTab === "loans"
                        ? "border-blue-600 text-blue-600"
                        : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                    }`}
                  >
                    Loan Applications
                  </button>
                </div>
              </div>

              {/* Tab Content */}
              {activeTab === "transactions" && (
                <div className="space-y-4 px-8">
                  <AccountTransactionsTable
                    transactions={transactions}
                    loading={loading}
                  />
                </div>
              )}

              {activeTab === "loans" && (
                <div className="space-y-4 px-8">
                  <AccountLoanApplicationsTable
                    loanApplications={loanApplications}
                    loading={loading}
                  />
                </div>
              )}
            </div>
          </div>

          {/* Right Sidebar - Persistent Account Info and Analytics */}
          <div className="w-80 flex-shrink-0 space-y-4">
            {/* Account Information Card */}
            <Card className="sticky top-20">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-lg">
                  <CreditCard className="h-5 w-5" />
                  Account Information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="space-y-1">
                    <p className="text-xs text-muted-foreground">Account ID</p>
                    <p className="font-semibold text-sm">
                      {account.account_id}
                    </p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-xs text-muted-foreground">
                      Account Type
                    </p>
                    <p className="font-semibold text-sm">
                      {account.account_type.label}
                    </p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-xs text-muted-foreground flex items-center gap-1">
                      <User className="h-3 w-3" />
                      Account Holder
                    </p>
                    <p className="font-semibold text-sm">
                      {account.member.full_name}
                    </p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-xs text-muted-foreground">Member ID</p>
                    <p className="font-semibold text-sm">{account.member.id}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-xs text-muted-foreground flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      Opened Date
                    </p>
                    <p className="font-semibold text-sm">
                      {formatKenyanDate(account.opened_at)}
                    </p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-xs text-muted-foreground">Status</p>
                    {getStatusBadge(account.status)}
                  </div>

                  <div className="space-y-3 pt-4">
                    <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                      <div>
                        <p className="text-xs text-muted-foreground mb-1">
                          Current Balance
                        </p>
                        <p className="text-lg font-bold text-blue-600">
                          {formatCurrency(account.balance)}
                        </p>
                      </div>
                      <div className="h-12 w-12 bg-blue-100 rounded-full flex items-center justify-center">
                        <DollarSign className="h-6 w-6 text-blue-600" />
                      </div>
                    </div>

                    <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                      <div>
                        <p className="text-xs text-muted-foreground mb-1">
                          Interest Rate
                        </p>
                        <p className="text-2xl font-bold text-green-600">
                          {account.account_type.interest_rate}%
                        </p>
                      </div>
                      <div className="h-12 w-12 bg-green-100 rounded-full flex items-center justify-center">
                        <TrendingUp className="h-6 w-6 text-green-600" />
                      </div>
                    </div>

                    <div className="flex items-center justify-between p-3 bg-purple-50 rounded-lg">
                      <div>
                        <p className="text-xs text-muted-foreground mb-1">
                          Transactions
                        </p>
                        <p className="text-2xl font-bold text-purple-600">
                          {transactions.length}
                        </p>
                      </div>
                      <div className="h-12 w-12 bg-purple-100 rounded-full flex items-center justify-center">
                        <CreditCard className="h-6 w-6 text-purple-600" />
                      </div>
                    </div>

                    <div className="flex items-center justify-between p-3 bg-orange-50 rounded-lg">
                      <div>
                        <p className="text-xs text-muted-foreground mb-1">
                          Loan Applications
                        </p>
                        <p className="text-2xl font-bold text-orange-600">
                          {loanApplications.length}
                        </p>
                      </div>
                      <div className="h-12 w-12 bg-orange-100 rounded-full flex items-center justify-center">
                        <FileText className="h-6 w-6 text-orange-600" />
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
