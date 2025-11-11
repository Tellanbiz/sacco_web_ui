"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Search } from "lucide-react";
import { Account } from "@/lib/services/accounting/data";




interface MemberInformationProps {
  memberDescription: string;
  memberId: string;
  accountDescription: string;
  accountId: string;
  memberAccounts: Account[];
  onMemberSearch: () => void;
  onAccountSelect: (account: Account) => void;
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

export function MemberInformation({
  memberDescription,
  memberId,
  accountDescription,
  accountId,
  memberAccounts,
  onMemberSearch,
  onAccountSelect,
}: MemberInformationProps) {
  return (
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
                value={memberDescription || memberId}
                className="pr-10 cursor-pointer h-11"
                onClick={onMemberSearch}
                readOnly
              />
              <Button
                type="button"
                variant="ghost"
                size="sm"
                className="absolute right-0 top-0 h-full px-3"
                onClick={onMemberSearch}
              >
                <Search className="h-4 w-4" />
              </Button>
            </div>
            {memberDescription && (
              <p className="text-xs text-muted-foreground">
                {memberDescription}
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
                value={accountDescription || accountId}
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
                        accountId === account.account_id.toString()
                          ? "border-primary bg-primary/5"
                          : "bg-white"
                      }`}
                      onClick={() => onAccountSelect(account)}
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
  );
}
