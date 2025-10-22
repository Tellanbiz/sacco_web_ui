"use client";

import { useState } from "react";
import { DataTable, type Column } from "@/components/data-table";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { EditAccountTypeDialog } from "./edit-account-type-dialog";
import {
  Plus,
  Edit,
  DollarSign,
  Calendar,
  Lock,
  Unlock,
} from "lucide-react";
import { AccountType, SubmitAccountTypeRequest } from "@/lib/services/accounting/data";
import { submitAccountType } from "@/lib/services/accounting/service";
import { toast } from "@/hooks/use-toast";

interface AccountTypesTableProps {
  accountTypes: AccountType[];
  onAccountTypesChange: (accountTypes: AccountType[]) => void;
  onRefresh?: () => void;
}

export function AccountTypesTable({ accountTypes, onAccountTypesChange, onRefresh }: AccountTypesTableProps) {
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [selectedAccountType, setSelectedAccountType] = useState<AccountType | null>(null);

  const handleEditAccountType = (accountType: AccountType) => {
    setSelectedAccountType(accountType);
    setEditDialogOpen(true);
  };

  const handleSaveAccountType = async (updatedAccountType: AccountType) => {
    try {
      const submitData: SubmitAccountTypeRequest = {
        id: updatedAccountType.id,
        label: updatedAccountType.label,
        name: updatedAccountType.name,
        description: updatedAccountType.description,
        active: updatedAccountType.active,
        interest_rate: updatedAccountType.interest_rate,
        can_withdraw: updatedAccountType.can_withdraw,
        can_deposit: updatedAccountType.can_deposit,
        min_balance: updatedAccountType.min_balance,
        max_withdrawal_per_day: updatedAccountType.max_withdrawal_per_day || undefined,
        is_fixed_term: updatedAccountType.is_fixed_term,
        fixed_term_months: updatedAccountType.is_fixed_term ? updatedAccountType.fixed_term_months : undefined,
        shares_account: false, // Default to false since AccountType interface doesn't have this field
      };

      const success = await submitAccountType(submitData);
      if (success) {
        onRefresh?.();
        toast({
          title: "Success",
          description: "Account type updated successfully",
        });
      } else {
        throw new Error("Failed to update account type");
      }
    } catch (error) {
      console.error("Failed to save account type:", error);
      toast({
        title: "Error",
        description: "Failed to update account type",
        variant: "destructive",
      });
    }
  };

  const columns: Column<AccountType>[] = [
    {
      key: "label",
      header: "Account Type",
      render: (item) => (
        <div>
          <div className="font-medium text-sm">{item.label}</div>
          <div className="text-xs text-muted-foreground">{item.name}</div>
        </div>
      ),
    },
    {
      key: "description",
      header: "Description",
      render: (item) => (
        <div className="max-w-xs text-sm text-muted-foreground truncate">
          {item.description}
        </div>
      ),
    },
    {
      key: "interest_rate",
      header: "Interest Rate",
      render: (item) => (
        <div className="flex items-center gap-1 text-sm">
          <DollarSign className="h-3 w-3 text-green-600" />
          {item.interest_rate}%
        </div>
      ),
    },
    {
      key: "min_balance",
      header: "Min Balance",
      render: (item) => (
        <div className="text-sm font-medium">
          ${Number(item.min_balance).toLocaleString()}
        </div>
      ),
    },
    {
      key: "is_fixed_term",
      header: "Term Type",
      render: (item) => {
        const isFixed = item.is_fixed_term;
        const months = item.fixed_term_months;
        return (
          <div className="flex items-center gap-1">
            {isFixed ? (
              <Badge variant="secondary" className="text-xs">
                <Calendar className="h-3 w-3 mr-1" />
                {months}M Fixed
              </Badge>
            ) : (
              <Badge variant="outline" className="text-xs">
                Flexible
              </Badge>
            )}
          </div>
        );
      },
    },
    {
      key: "permissions",
      header: "Permissions",
      render: (item) => (
        <div className="flex gap-1">
          {item.can_deposit && (
            <Badge variant="outline" className="text-xs">
              <Plus className="h-3 w-3 mr-1" />
              Deposit
            </Badge>
          )}
          {item.can_withdraw ? (
            <Badge variant="outline" className="text-xs">
              <Unlock className="h-3 w-3 mr-1" />
              Withdraw
            </Badge>
          ) : (
            <Badge variant="secondary" className="text-xs">
              <Lock className="h-3 w-3 mr-1" />
              No Withdraw
            </Badge>
          )}
        </div>
      ),
    },
    {
      key: "active",
      header: "Status",
      render: (item) => (
        <Badge
          variant={item.active ? "default" : "secondary"}
          className="text-xs"
        >
          {item.active ? "Active" : "Inactive"}
        </Badge>
      ),
    },
    {
      key: "actions",
      header: "Actions",
      render: (item) => (
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="sm"
            className="h-8 w-8 p-0"
            onClick={() => handleEditAccountType(item)}
          >
            <Edit className="h-4 w-4" />
          </Button>
        </div>
      ),
    },
  ];

  return (
    <>
      <DataTable
        columns={columns}
        data={accountTypes}
        searchFields={["label", "name", "description"]}
        searchPlaceholder="Search account types..."
      />

      <EditAccountTypeDialog
        open={editDialogOpen}
        onOpenChange={setEditDialogOpen}
        accountType={selectedAccountType}
        onSave={handleSaveAccountType}
      />
    </>
  );
}
