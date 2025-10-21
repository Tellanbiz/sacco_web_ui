"use client";

import { useState, useEffect } from "react";
import { Input } from "@/components/ui/input";
import { Search, User, X, Wallet, Loader2 } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Member } from "@/lib/services/members/data";
import { Account } from "@/lib/services/accounting/data";
import { formatCurrency } from "@/lib/shared/utils";

interface MemberAccountSidebarProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  members: Member[];
  accountsByMember: Record<number, Account[]>;
  onSelectAccount: (member: Member, account: Account) => void;
  title?: string;
  loading?: boolean;
}

export function MemberAccountSidebar({
  open,
  onOpenChange,
  members,
  accountsByMember,
  onSelectAccount,
  title = "Select Account",
  loading = false,
}: MemberAccountSidebarProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedMemberId, setSelectedMemberId] = useState<number | null>(null);

  const filteredMembers = members.filter((member) => {
    const searchLower = searchTerm.toLowerCase();
    return (
      member.full_name.toLowerCase().includes(searchLower) ||
      member.email.toLowerCase().includes(searchLower) ||
      member.phone_number.toLowerCase().includes(searchLower) ||
      member.national_id.toLowerCase().includes(searchLower)
    );
  });

  const handleSelectAccount = (member: Member, account: Account) => {
    onSelectAccount(member, account);
    onOpenChange(false);
    setSearchTerm("");
    setSelectedMemberId(null);
  };

  const handleBack = () => {
    setSelectedMemberId(null);
  };

  const selectedMember = selectedMemberId
    ? members.find((m) => m.id === selectedMemberId)
    : null;
  const memberAccounts = selectedMemberId
    ? accountsByMember[selectedMemberId] || []
    : [];

  return (
    <>
      {/* Overlay */}
      {open && (
        <div
          className="fixed inset-0 bg-black/50 z-50 transition-opacity"
          onClick={() => onOpenChange(false)}
        />
      )}

      {/* Sidebar */}
      <div
        className={`fixed top-0 right-0 h-full w-full md:w-[500px] bg-white shadow-2xl z-50 transform transition-transform duration-300 ease-in-out ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-4 border-b">
            <div className="flex items-center gap-2">
              {selectedMemberId ? (
                <>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={handleBack}
                    className="h-8 w-8 p-0 mr-2"
                  >
                    <X className="h-4 w-4" />
                  </Button>
                  <Wallet className="h-4 w-4 text-muted-foreground" />
                  <h2 className="text-base font-medium">Select Account</h2>
                </>
              ) : (
                <>
                  <User className="h-4 w-4 text-muted-foreground" />
                  <h2 className="text-base font-medium">{title}</h2>
                </>
              )}
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                onOpenChange(false);
                setSelectedMemberId(null);
              }}
              className="h-8 w-8 p-0"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>

          {/* Search - Only show when viewing members */}
          {!selectedMemberId && (
            <div className="px-6 py-4 border-b">
              <div className="relative">
                <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search by name, email, phone, or ID..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 h-9 text-sm"
                />
              </div>
            </div>
          )}

          {/* Content */}
          <div className="flex-1 overflow-auto px-6 py-4">
            {loading ? (
              <div className="flex flex-col items-center justify-center py-12 text-muted-foreground">
                <Loader2 className="h-10 w-10 mb-3 animate-spin" />
                <p className="text-sm">Loading...</p>
              </div>
            ) : selectedMemberId ? (
              // Show accounts for selected member
              <div className="space-y-3">
                {selectedMember && (
                  <div className="p-4 bg-muted/50 rounded-lg mb-4">
                    <div className="flex items-center gap-3">
                      <Avatar className="h-10 w-10">
                        <AvatarImage
                          src={selectedMember.passport_url || "/placeholder.svg"}
                          alt={selectedMember.full_name}
                        />
                        <AvatarFallback className="text-xs">
                          {selectedMember.full_name
                            .split(" ")
                            .map((n) => n[0])
                            .join("")
                            .toUpperCase()}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-medium text-sm">
                          {selectedMember.full_name}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {selectedMember.phone_number}
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {memberAccounts.length === 0 ? (
                  <div className="text-center py-12 text-muted-foreground">
                    <Wallet className="mx-auto h-10 w-10 mb-3 opacity-50" />
                    <p className="text-sm">No active accounts found</p>
                  </div>
                ) : (
                  <div className="space-y-2">
                    {memberAccounts.map((account) => (
                      <div
                        key={account.account_id}
                        className="border rounded-lg p-4 hover:bg-muted/50 cursor-pointer transition-colors"
                        onClick={() =>
                          selectedMember &&
                          handleSelectAccount(selectedMember, account)
                        }
                      >
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <h3 className="font-medium text-sm">
                                {account.account_type.label}
                              </h3>
                              <Badge
                                variant="secondary"
                                className="bg-green-100 text-green-800 text-xs"
                              >
                                {account.status}
                              </Badge>
                            </div>
                            <p className="text-xs text-muted-foreground">
                              Account ID: {account.account_id}
                            </p>
                          </div>
                          <div className="text-right">
                            <p className="text-sm font-bold text-green-600">
                              {formatCurrency(account.balance)}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              // Show members list
              <>
                {filteredMembers.length === 0 ? (
                  <div className="text-center py-12 text-muted-foreground">
                    <User className="mx-auto h-10 w-10 mb-3 opacity-50" />
                    <p className="text-sm">No members found</p>
                  </div>
                ) : (
                  <div className="space-y-2">
                    {filteredMembers.map((member) => {
                      const accounts = accountsByMember[member.id] || [];
                      return (
                        <div
                          key={member.id}
                          className="border rounded-lg p-3 hover:bg-muted/50 cursor-pointer transition-colors"
                          onClick={() => setSelectedMemberId(member.id)}
                        >
                          <div className="flex items-center gap-3">
                            <Avatar className="h-10 w-10 flex-shrink-0">
                              <AvatarImage
                                src={member.passport_url || "/placeholder.svg"}
                                alt={member.full_name}
                              />
                              <AvatarFallback className="text-xs">
                                {member.full_name
                                  .split(" ")
                                  .map((n) => n[0])
                                  .join("")
                                  .toUpperCase()}
                              </AvatarFallback>
                            </Avatar>

                            <div className="flex-1 min-w-0">
                              <h3 className="font-medium text-sm leading-tight truncate">
                                {member.full_name}
                              </h3>
                              <div className="flex items-center gap-3 mt-1">
                                <span className="text-xs text-muted-foreground">
                                  {member.phone_number}
                                </span>
                                <Badge variant="secondary" className="text-xs">
                                  {accounts.length} account
                                  {accounts.length !== 1 ? "s" : ""}
                                </Badge>
                              </div>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
