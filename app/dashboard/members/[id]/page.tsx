"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { TopNavigation } from "@/components/top-navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { User, Mail, Phone, CreditCard, Calendar } from "lucide-react";
import { MemberAccountsTable } from "@/components/features/members/member-accounts-table";
import TabNavigation, { TabItem } from "@/components/features/shared/tab-navigation";
import { LoanApplicationsTable } from "@/components/features/shared/loan-applications-table";
import { TransactionsTable } from "@/components/features/shared/transactions-table";
import MemberUpdateForm from "@/components/features/members/member-update-form";
import {
  getMemberAccountsAction,
  getMemberTransactionsAction,
  getLoanApplicationsAction,
} from "@/lib/services/members/actions-detail";
import { getMembersAction } from "@/lib/services/members/actions";
import { Member } from "@/lib/services/members/data";
import { Account } from "@/lib/services/accounting/data";
import { Transaction } from "@/lib/services/transactions/models";
import { LoanApplication } from "@/lib/services/loans/data";
import { formatCurrency } from "@/lib/shared/utils";

const memberTabs: TabItem[] = [
  {
    id: "accounts",
    label: "Accounts",
  },
  {
    id: "loans",
    label: "Loan Applications",
  },
  {
    id: "transactions",
    label: "Transactions",
  },
  {
    id: "update",
    label: "Update Member",
  },
];

export default function MemberDetailPage() {
  const params = useParams();
  const memberId = Number(params.id);

  const [member, setMember] = useState<Member | null>(null);
  const [accounts, setAccounts] = useState<Account[]>([]);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loanApplications, setLoanApplications] = useState<LoanApplication[]>(
    []
  );
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("accounts");

  const fetchMemberData = async () => {
    try {
      setLoading(true);

      // Fetch member details
      const members = await getMembersAction();
      const foundMember = members.find((m) => m.id === memberId);
      setMember(foundMember || null);

      // Fetch all data in parallel
      const [accountsData, transactionsData, loansData] = await Promise.all([
        getMemberAccountsAction(memberId),
        getMemberTransactionsAction(memberId),
        getLoanApplicationsAction(memberId),
      ]);

      setAccounts(accountsData);
      setTransactions(transactionsData);
      setLoanApplications(loansData);
    } catch (error) {
      console.error("Failed to fetch member data:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (memberId) {
      fetchMemberData();
    }
  }, [memberId]);

  const breadcrumbs = [
    { label: "Dashboard", href: "/dashboard" },
    { label: "Members", href: "/dashboard/members" },
    { label: member?.full_name || "Member Details" },
  ];

  if (loading && !member) {
    return (
      <div>
        <TopNavigation breadcrumbs={breadcrumbs} />
        <div className="px-8 p-4 pt-20">
          <div className="flex items-center justify-center py-12">
            <p className="text-muted-foreground">Loading member details...</p>
          </div>
        </div>
      </div>
    );
  }

  if (!member) {
    return (
      <div>
        <TopNavigation breadcrumbs={breadcrumbs} />
        <div className="px-8 p-4 pt-20">
          <div className="flex items-center justify-center py-12">
            <p className="text-muted-foreground">Member not found</p>
          </div>
        </div>
      </div>
    );
  }

  const totalBalance = accounts.reduce((sum, acc) => sum + acc.balance, 0);

  return (
    <div>
      <TopNavigation breadcrumbs={breadcrumbs} />

      <div className=" pt-20">
        <div className="flex gap-6">
          {/* Main Content Area - Left Side with Tabs */}
          <div className="flex-1 min-w-0">
            <div className="space-y-6">
              {/* Tab Navigation */}
              <TabNavigation
                tabs={memberTabs}
                activeTab={activeTab}
                onTabChange={setActiveTab}
              />

              {/* Tab Content */}
              {activeTab === "accounts" && (
                <div className="space-y-4 px-8">
                  <MemberAccountsTable accounts={accounts} loading={loading} />
                </div>
              )}

              {activeTab === "loans" && (
                <div className="space-y-4 px-8">
                  <LoanApplicationsTable
                    loanApplications={loanApplications}
                    loading={loading}
                    showMember={false}
                  />
                </div>
              )}

              {activeTab === "transactions" && (
                <div className="space-y-4 px-8">
                  <TransactionsTable
                    transactions={transactions}
                    loading={loading}
                    showAccount={true}
                  />
                </div>
              )}

              {activeTab === "update" && (
                <MemberUpdateForm member={member} onUpdate={fetchMemberData} />
              )}
            </div>
          </div>

          {/* Right Sidebar - Persistent Member Info and Analytics */}
          <div className="w-80 flex-shrink-0 space-y-4 ">
            {/* Member Information Card */}
            <Card className="sticky top-20">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-lg">
                  <User className="h-5 w-5" />
                  Member Information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="space-y-1">
                    <p className="text-xs text-muted-foreground">Member ID</p>
                    <p className="font-semibold text-sm">{member.id}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-xs text-muted-foreground">Full Name</p>
                    <p className="font-semibold text-sm">{member.full_name}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-xs text-muted-foreground flex items-center gap-1">
                      <Mail className="h-3 w-3" />
                      Email
                    </p>
                    <p className="font-semibold text-sm break-all">
                      {member.email}
                    </p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-xs text-muted-foreground flex items-center gap-1">
                      <Phone className="h-3 w-3" />
                      Phone Number
                    </p>
                    <p className="font-semibold text-sm">
                      {member.phone_number}
                    </p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-xs text-muted-foreground flex items-center gap-1">
                      <CreditCard className="h-3 w-3" />
                      National ID
                    </p>
                    <p className="font-semibold text-sm">
                      {member.national_id}
                    </p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-xs text-muted-foreground">Gender</p>
                    <p className="font-semibold text-sm capitalize">
                      {member.gender}
                    </p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-xs text-muted-foreground">
                      Registration Type
                    </p>
                    <Badge variant="default" className="capitalize text-xs">
                      {member.registration_type}
                    </Badge>
                  </div>
                  {member.staff_name && (
                    <div className="space-y-1">
                      <p className="text-xs text-muted-foreground">
                        Registered By
                      </p>
                      <p className="font-semibold text-sm">
                        {member.staff_name}
                      </p>
                    </div>
                  )}

                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                      <div>
                        <p className="text-xs text-muted-foreground mb-1">
                          Total Accounts
                        </p>
                        <p className="text-2xl font-bold text-blue-600">
                          {accounts.length}
                        </p>
                      </div>
                      <div className="h-12 w-12 bg-blue-100 rounded-full flex items-center justify-center">
                        <CreditCard className="h-6 w-6 text-blue-600" />
                      </div>
                    </div>

                    <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                      <div>
                        <p className="text-xs text-muted-foreground mb-1">
                          Total Balance
                        </p>
                        <p className="text-lg font-bold text-green-600">
                          {formatCurrency(totalBalance)}
                        </p>
                      </div>
                      <div className="h-12 w-12 bg-green-100 rounded-full flex items-center justify-center">
                        <User className="h-6 w-6 text-green-600" />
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
                        <Calendar className="h-6 w-6 text-purple-600" />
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
                        <CreditCard className="h-6 w-6 text-orange-600" />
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
