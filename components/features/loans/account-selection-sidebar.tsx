"use client";

import { Account } from "@/lib/services/accounting/data";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Loader2, Wallet, User, Users } from "lucide-react";
import { formatCurrency } from "@/lib/shared/utils";

type AccountSelectionSidebarProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  accounts: Account[];
  selectedAccount: Account | null;
  onSelectAccount: (account: Account) => void;
  loading?: boolean;
};

export function AccountSelectionSidebar({
  open,
  onOpenChange,
  accounts,
  selectedAccount,
  onSelectAccount,
  loading = false,
}: AccountSelectionSidebarProps) {
  // Group accounts by owner (member or guarantor)
  const groupedAccounts = accounts.reduce((acc, account) => {
    const ownerId = account.member.id;
    if (!acc[ownerId]) {
      acc[ownerId] = {
        owner: account.member,
        accounts: [],
      };
    }
    acc[ownerId].accounts.push(account);
    return acc;
  }, {} as Record<number, { owner: { id: number; full_name: string }; accounts: Account[] }>);

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="right" className="w-[400px] sm:w-[540px] p-0">
        <SheetHeader className="border-b p-6">
          <SheetTitle className="flex items-center gap-3 text-lg">
            <Wallet className="h-5 w-5 text-blue-600" />
            Select Payment Source
          </SheetTitle>
        </SheetHeader>

        <div className="h-full overflow-y-auto">
          {loading ? (
            <div className="flex flex-col items-center justify-center py-12 gap-4">
              <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
              <p className="text-sm text-muted-foreground">Loading accounts...</p>
            </div>
          ) : accounts.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12 gap-4 text-center px-6">
              <Wallet className="h-12 w-12 opacity-30" />
              <div>
                <p className="font-medium">No active accounts found</p>
                <p className="text-sm text-muted-foreground mt-1">
                  The member and guarantors don't have any active accounts
                </p>
              </div>
            </div>
          ) : (
            <div className="divide-y">
              {Object.values(groupedAccounts).map((group) => (
                <div key={group.owner.id} className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <Avatar className="h-8 w-8">
                      <AvatarFallback className="bg-blue-100 text-blue-600">
                        {group.owner.full_name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")
                          .toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-medium">{group.owner.full_name}</p>
                      <p className="text-xs text-muted-foreground">
                        {group.accounts.length} account{group.accounts.length !== 1 ? 's' : ''}
                      </p>
                    </div>
                  </div>
                  
                  <div className="space-y-3">
                    {group.accounts.map((account) => (
                      <button
                        key={account.account_id}
                        onClick={() => onSelectAccount(account)}
                        className={`w-full p-4 rounded-lg border transition-all hover:border-blue-500 hover:bg-blue-50/50 text-left ${
                          selectedAccount?.account_id === account.account_id
                            ? "border-blue-500 bg-blue-50"
                            : "border-gray-200"
                        }`}
                      >
                        <div className="flex items-start gap-3">
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between gap-2">
                              <p className="text-sm font-semibold truncate">
                                {account.account_type.label}
                              </p>
                              <Badge
                                variant="secondary"
                                className="bg-green-100 text-green-800 text-xs"
                              >
                                {account.status}
                              </Badge>
                            </div>
                            <div className="flex items-center justify-between mt-2">
                              <span className="text-xs text-muted-foreground">
                                {account.account_id}
                              </span>
                              <span className="text-sm font-bold text-green-600">
                                {formatCurrency(account.balance)}
                              </span>
                            </div>
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
}
