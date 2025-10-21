"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { TopNavigation } from "@/components/top-navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Loader2, RefreshCcw, Send, Search, ArrowRight, X } from "lucide-react";
import { toast } from "@/hooks/use-toast";
import { getMembers } from "@/lib/services/members/get";
import { Member } from "@/lib/services/members/data";
import { getMemberAccountsById } from "@/lib/services/accounting/service";
import { Account } from "@/lib/services/accounting/data";
import { formatCurrency } from "@/lib/shared/utils";
import { transfer } from "@/lib/services/transactions/post";
import { MemberAccountSidebar } from "@/components/features/transactions/member-account-sidebar";

type AccountsByMember = Record<number, Account[]>;

interface SelectedAccountInfo {
  member: Member;
  account: Account;
}

export default function TransferPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [members, setMembers] = useState<Member[]>([]);
  const [accountsByMember, setAccountsByMember] = useState<AccountsByMember>(
    {}
  );
  const [fromAccount, setFromAccount] = useState<SelectedAccountInfo | null>(
    null
  );
  const [toAccount, setToAccount] = useState<SelectedAccountInfo | null>(null);
  const [amount, setAmount] = useState("");
  const [fromSidebarOpen, setFromSidebarOpen] = useState(false);
  const [toSidebarOpen, setToSidebarOpen] = useState(false);

  const fetchMembersAndAccounts = useCallback(async () => {
    setLoading(true);
    try {
      const fetchedMembers = await getMembers({});
      const sortedMembers = [...fetchedMembers].sort((a, b) =>
        a.full_name.localeCompare(b.full_name)
      );

      const accountEntries = await Promise.all(
        sortedMembers.map(async (member) => {
          try {
            const memberAccounts = await getMemberAccountsById(member.id);
            const activeAccounts = memberAccounts.filter(
              (account) => account.status === "active"
            );
            return [member.id, activeAccounts] as const;
          } catch (err) {
            console.error(
              `Failed to load accounts for member ${member.id}`,
              err
            );
            return [member.id, []] as const;
          }
        })
      );

      const accountsMap = accountEntries.reduce<AccountsByMember>(
        (acc, [id, accounts]) => {
          acc[id] = [...accounts];
          return acc;
        },
        {}
      );

      setMembers(sortedMembers);
      setAccountsByMember(accountsMap);
    } catch (err) {
      console.error("Failed to load members", err);
      toast({
        title: "Error",
        description: "Failed to load members and accounts",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchMembersAndAccounts();
  }, [fetchMembersAndAccounts]);

  const resetForm = () => {
    setFromAccount(null);
    setToAccount(null);
    setAmount("");
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!fromAccount || !toAccount) {
      toast({
        title: "Missing details",
        description: "Select both source and destination accounts",
        variant: "destructive",
      });
      return;
    }

    const amountValue = parseFloat(amount);
    if (Number.isNaN(amountValue) || amountValue <= 0) {
      toast({
        title: "Invalid amount",
        description: "Enter a valid transfer amount",
        variant: "destructive",
      });
      return;
    }

    if (fromAccount.account.account_id === toAccount.account.account_id) {
      toast({
        title: "Invalid selection",
        description: "Source and destination accounts must be different",
        variant: "destructive",
      });
      return;
    }

    if (amountValue > fromAccount.account.balance) {
      toast({
        title: "Insufficient funds",
        description: "The source account does not have enough balance",
        variant: "destructive",
      });
      return;
    }

    setSubmitting(true);
    try {
      await transfer({
        from_account_id: fromAccount.account.account_id,
        to_account_id: toAccount.account.account_id,
        amount: amountValue,
      });

      toast({
        title: "Transfer successful",
        description: `Successfully transferred ${formatCurrency(amountValue)}`,
      });

      resetForm();
      await fetchMembersAndAccounts();
    } catch (err) {
      console.error("Transfer failed", err);
      toast({
        title: "Transfer failed",
        description: "Unable to process the transfer. Please try again",
        variant: "destructive",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <TopNavigation
        breadcrumbs={[
          { label: "Dashboard", href: "/dashboard" },
          { label: "Transactions", href: "/dashboard/transactions" },
          { label: "Transfer" },
        ]}
        actions={
          <Button
            variant="outline"
            size="sm"
            onClick={fetchMembersAndAccounts}
            disabled={loading}
          >
            <RefreshCcw className="h-4 w-4 mr-2" />
            Refresh
          </Button>
        }
      />

      {/* Action Bar */}
      <div className="bg-white border-b mt-4 sm:mt-18">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-4 sm:py-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 md:gap-4">
            <div className="min-w-0 flex-1">
              <h1 className="text-lg md:text-xl font-semibold text-gray-900 truncate">
                Transfer Funds
              </h1>
              <p className="text-xs text-muted-foreground mt-1">
                Transfer money between member accounts
              </p>
            </div>
            <div className="flex gap-2 md:gap-3 flex-shrink-0 w-full md:w-auto">
              <Button
                size="sm"
                onClick={(event) => handleSubmit(event)}
                disabled={submitting || !fromAccount || !toAccount || !amount}
                className="flex-1 md:flex-none whitespace-nowrap w-full md:w-auto"
              >
                {submitting ? (
                  <>
                    <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                    Processing...
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4 mr-2" />
                    Submit Transfer
                  </>
                )}
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-6 sm:py-8 pb-16 sm:pb-20">
        {loading ? (
          <div className="flex items-center justify-center py-16">
            <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Transfer Details */}
            <Card className="shadow-sm">
              <CardHeader>
                <CardTitle className="text-base font-medium">
                  Transfer Details
                </CardTitle>
                <p className="text-xs text-muted-foreground mt-1.5">
                  Select source and destination accounts for the transfer
                </p>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* From Account */}
                  <div className="space-y-2">
                    <Label className="text-sm font-medium">
                      From Account *
                    </Label>
                    <div className="relative">
                      <Input
                        placeholder="Click to select source account"
                        value={
                          fromAccount
                            ? `${fromAccount.member.full_name} - ${fromAccount.account.account_type.label}`
                            : ""
                        }
                        className="pr-10 cursor-pointer h-11"
                        onClick={() => setFromSidebarOpen(true)}
                        readOnly
                      />
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        className="absolute right-0 top-0 h-full px-3"
                        onClick={() => setFromSidebarOpen(true)}
                      >
                        <Search className="h-4 w-4" />
                      </Button>
                    </div>
                    {fromAccount && (
                      <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <p className="text-sm font-medium text-blue-900">
                              {fromAccount.member.full_name}
                            </p>
                            <p className="text-xs text-blue-700 mt-0.5">
                              {fromAccount.account.account_type.label} • Account
                              #{fromAccount.account.account_id}
                            </p>
                          </div>
                          <div className="text-right">
                            <p className="text-sm font-bold text-blue-900">
                              {formatCurrency(fromAccount.account.balance)}
                            </p>
                            <Badge
                              variant="secondary"
                              className="bg-blue-100 text-blue-800 text-xs mt-1"
                            >
                              {fromAccount.account.status}
                            </Badge>
                          </div>
                        </div>
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          onClick={() => setFromAccount(null)}
                          className="mt-2 h-7 text-xs text-blue-700 hover:text-blue-900"
                        >
                          <X className="h-3 w-3 mr-1" />
                          Clear
                        </Button>
                      </div>
                    )}
                  </div>

                  {/* To Account */}
                  <div className="space-y-2">
                    <Label className="text-sm font-medium">To Account *</Label>
                    <div className="relative">
                      <Input
                        placeholder="Click to select destination account"
                        value={
                          toAccount
                            ? `${toAccount.member.full_name} - ${toAccount.account.account_type.label}`
                            : ""
                        }
                        className="pr-10 cursor-pointer h-11"
                        onClick={() => setToSidebarOpen(true)}
                        readOnly
                      />
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        className="absolute right-0 top-0 h-full px-3"
                        onClick={() => setToSidebarOpen(true)}
                      >
                        <Search className="h-4 w-4" />
                      </Button>
                    </div>
                    {toAccount && (
                      <div className="p-3 bg-green-50 rounded-lg border border-green-200">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <p className="text-sm font-medium text-green-900">
                              {toAccount.member.full_name}
                            </p>
                            <p className="text-xs text-green-700 mt-0.5">
                              {toAccount.account.account_type.label} • Account #
                              {toAccount.account.account_id}
                            </p>
                          </div>
                          <div className="text-right">
                            <p className="text-sm font-bold text-green-900">
                              {formatCurrency(toAccount.account.balance)}
                            </p>
                            <Badge
                              variant="secondary"
                              className="bg-green-100 text-green-800 text-xs mt-1"
                            >
                              {toAccount.account.status}
                            </Badge>
                          </div>
                        </div>
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          onClick={() => setToAccount(null)}
                          className="mt-2 h-7 text-xs text-green-700 hover:text-green-900"
                        >
                          <X className="h-3 w-3 mr-1" />
                          Clear
                        </Button>
                      </div>
                    )}
                  </div>
                </div>

                {/* Amount */}
                <div className="max-w-md space-y-2">
                  <Label htmlFor="amount" className="text-sm font-medium">
                    Transfer Amount (KES) *
                  </Label>
                  <Input
                    id="amount"
                    type="number"
                    min="0"
                    step="0.01"
                    placeholder="Enter amount"
                    value={amount}
                    onChange={(event) => setAmount(event.target.value)}
                    className="h-11"
                  />
                  {fromAccount && amount && parseFloat(amount) > 0 && (
                    <p className="text-xs text-muted-foreground">
                      Remaining balance after transfer:{" "}
                      <span className="font-medium">
                        {formatCurrency(
                          fromAccount.account.balance - parseFloat(amount)
                        )}
                      </span>
                    </p>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Transfer Summary */}
            {fromAccount && toAccount && amount && parseFloat(amount) > 0 && (
              <Card className="border-2 shadow-md">
                <CardHeader>
                  <CardTitle className="text-base font-medium">
                    Transfer Summary
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-4 bg-blue-50 rounded-lg">
                      <div>
                        <p className="text-xs text-blue-700 font-medium">
                          From
                        </p>
                        <p className="text-sm font-semibold text-blue-900 mt-1">
                          {fromAccount.member.full_name}
                        </p>
                        <p className="text-xs text-blue-700">
                          {fromAccount.account.account_type.label}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-lg font-bold text-blue-900">
                          -{formatCurrency(parseFloat(amount))}
                        </p>
                      </div>
                    </div>

                    <div className="flex justify-center">
                      <ArrowRight className="h-6 w-6 text-muted-foreground" />
                    </div>

                    <div className="flex items-center justify-between p-4 bg-green-50 rounded-lg">
                      <div>
                        <p className="text-xs text-green-700 font-medium">To</p>
                        <p className="text-sm font-semibold text-green-900 mt-1">
                          {toAccount.member.full_name}
                        </p>
                        <p className="text-xs text-green-700">
                          {toAccount.account.account_type.label}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-lg font-bold text-green-900">
                          +{formatCurrency(parseFloat(amount))}
                        </p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-3">
              <Button
                type="button"
                variant="outline"
                onClick={resetForm}
                disabled={submitting}
                className="sm:w-auto"
              >
                Clear Form
              </Button>
              <Button
                type="button"
                variant="ghost"
                onClick={() => router.push("/dashboard/transactions")}
                disabled={submitting}
                className="sm:w-auto"
              >
                Cancel
              </Button>
            </div>
          </form>
        )}
      </div>

      {/* Sidebars */}
      <MemberAccountSidebar
        open={fromSidebarOpen}
        onOpenChange={setFromSidebarOpen}
        members={members}
        accountsByMember={accountsByMember}
        onSelectAccount={(member, account) =>
          setFromAccount({ member, account })
        }
        title="Select Source Account"
        loading={loading}
      />

      <MemberAccountSidebar
        open={toSidebarOpen}
        onOpenChange={setToSidebarOpen}
        members={members}
        accountsByMember={accountsByMember}
        onSelectAccount={(member, account) => setToAccount({ member, account })}
        title="Select Destination Account"
        loading={loading}
      />
    </div>
  );
}
