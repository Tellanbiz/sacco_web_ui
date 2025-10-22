"use client";

import { useState, useEffect } from "react";
import { TopNavigation } from "@/components/top-navigation";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import {
  Plus,
  Trash2,
} from "lucide-react";
import { getAccountTypesAction } from "@/lib/services/accounting/actions";
import { AccountType, SubmitAccountTypeRequest } from "@/lib/services/accounting/data";
import { AccountTypesTable } from "@/components/features/account-types/account-types-table";
import { submitAccountType } from "@/lib/services/accounting/service";
import { toast } from "@/hooks/use-toast";

// Helper function to convert string to snake_case
const toSnakeCase = (str: string): string => {
  return str
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s]/g, '') // Remove special characters
    .replace(/\s+/g, '_') // Replace spaces with underscores
    .replace(/_+/g, '_') // Replace multiple underscores with single
    .replace(/^_|_$/g, ''); // Remove leading/trailing underscores
};

function AddAccountTypeDialog({ onAccountTypeCreated }: { onAccountTypeCreated?: () => void }) {
  const [open, setOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    label: "",
    name: "",
    description: "",
    interest_rate: "",
    min_balance: "",
    max_withdrawal_per_day: "",
    can_withdraw: true,
    can_deposit: true,
    is_fixed_term: false,
    fixed_term_months: "",
    active: true,
    shares_account: false,
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const submitData: SubmitAccountTypeRequest = {
        label: formData.label,
        name: formData.name,
        description: formData.description,
        interest_rate: parseFloat(formData.interest_rate),
        min_balance: parseFloat(formData.min_balance),
        max_withdrawal_per_day: formData.max_withdrawal_per_day ? parseFloat(formData.max_withdrawal_per_day) : undefined,
        can_withdraw: formData.can_withdraw,
        can_deposit: formData.can_deposit,
        is_fixed_term: formData.is_fixed_term,
        fixed_term_months: formData.is_fixed_term ? parseInt(formData.fixed_term_months) : undefined,
        active: formData.active,
        shares_account: formData.shares_account,
      };

      const success = await submitAccountType(submitData);
      if (success) {
        // Reset form
        setFormData({
          label: "",
          name: "",
          description: "",
          interest_rate: "",
          min_balance: "",
          max_withdrawal_per_day: "",
          can_withdraw: true,
          can_deposit: true,
          is_fixed_term: false,
          fixed_term_months: "",
          active: true,
          shares_account: false,
        });
        setOpen(false);
        toast({
          title: "Success",
          description: "Account type created successfully",
        });
        // Trigger refresh of account types
        onAccountTypeCreated?.();
      } else {
        throw new Error("Failed to create account type");
      }
    } catch (error) {
      console.error("Failed to create account type:", error);
      toast({
        title: "Error",
        description: "Failed to create account type",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="gap-2">
          <Plus className="h-4 w-4" />
          Add Account Type
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Add New Account Type</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="label">Display Label</Label>
              <Input
                id="label"
                value={formData.label}
                onChange={(e) => {
                  const newLabel = e.target.value;
                  setFormData({ 
                    ...formData, 
                    label: newLabel,
                    name: toSnakeCase(newLabel)
                  });
                }}
                placeholder="e.g., Premium Savings"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="name">System Name</Label>
              <Input
                id="name"
                value={formData.name}
                disabled
                className="bg-muted"
                placeholder="Will be generated from display label"
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              value={formData.description}
              onChange={(e) =>
                setFormData({ ...formData, description: e.target.value })
              }
              placeholder="Describe this account type..."
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="interest_rate">Interest Rate (%)</Label>
              <Input
                id="interest_rate"
                type="number"
                step="0.01"
                min="0"
                max="100"
                value={formData.interest_rate}
                onChange={(e) =>
                  setFormData({ ...formData, interest_rate: e.target.value })
                }
                placeholder="2.50"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="min_balance">Minimum Balance ($)</Label>
              <Input
                id="min_balance"
                type="number"
                step="0.01"
                min="0"
                value={formData.min_balance}
                onChange={(e) =>
                  setFormData({ ...formData, min_balance: e.target.value })
                }
                placeholder="100.00"
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="max_withdrawal">Max Daily Withdrawal ($)</Label>
            <Input
              id="max_withdrawal"
              type="number"
              step="0.01"
              min="0"
              value={formData.max_withdrawal_per_day}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  max_withdrawal_per_day: e.target.value,
                })
              }
              placeholder="0 for unlimited"
            />
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <Label htmlFor="can_deposit">Allow Deposits</Label>
              <Switch
                id="can_deposit"
                checked={formData.can_deposit}
                onCheckedChange={(checked) =>
                  setFormData({ ...formData, can_deposit: checked })
                }
              />
            </div>
            <div className="flex items-center justify-between">
              <Label htmlFor="can_withdraw">Allow Withdrawals</Label>
              <Switch
                id="can_withdraw"
                checked={formData.can_withdraw}
                onCheckedChange={(checked) =>
                  setFormData({ ...formData, can_withdraw: checked })
                }
              />
            </div>
            <div className="flex items-center justify-between">
              <Label htmlFor="is_fixed_term">Fixed Term Account</Label>
              <Switch
                id="is_fixed_term"
                checked={formData.is_fixed_term}
                onCheckedChange={(checked) =>
                  setFormData({ ...formData, is_fixed_term: checked })
                }
              />
            </div>
            {formData.is_fixed_term && (
              <div className="space-y-2">
                <Label htmlFor="fixed_term_months">Fixed Term (Months)</Label>
                <Input
                  id="fixed_term_months"
                  type="number"
                  min="1"
                  max="120"
                  value={formData.fixed_term_months}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      fixed_term_months: e.target.value,
                    })
                  }
                  placeholder="12"
                  required={formData.is_fixed_term}
                />
              </div>
            )}
            <div className="flex items-center justify-between">
              <Label htmlFor="active">Active</Label>
              <Switch
                id="active"
                checked={formData.active}
                onCheckedChange={(checked) =>
                  setFormData({ ...formData, active: checked })
                }
              />
            </div>
            <div className="flex items-center justify-between">
              <Label htmlFor="shares_account">Shares Account</Label>
              <Switch
                id="shares_account"
                checked={formData.shares_account}
                onCheckedChange={(checked) =>
                  setFormData({ ...formData, shares_account: checked })
                }
              />
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => setOpen(false)}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? "Creating..." : "Create Account Type"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}

export default function AccountTypesPage() {
  const [accountTypes, setAccountTypes] = useState<AccountType[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchAccountTypes = async () => {
    try {
      const data = await getAccountTypesAction();
      setAccountTypes(data);
    } catch (error) {
      console.error("Failed to fetch account types:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleAccountTypesChange = (updatedAccountTypes: AccountType[]) => {
    setAccountTypes(updatedAccountTypes);
  };

  useEffect(() => {
    fetchAccountTypes();
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <TopNavigation
        breadcrumbs={[
          { label: "Dashboard", href: "/" },
          { label: "Savings & Shares", href: "/savings" },
          { label: "Account Types", href: "/savings/account-types" },
        ]}
        actions={<AddAccountTypeDialog onAccountTypeCreated={fetchAccountTypes} />}
      />

      <div className="px-8 py-4 pt-20">
        <AccountTypesTable
          accountTypes={accountTypes}
          onAccountTypesChange={handleAccountTypesChange}
          onRefresh={fetchAccountTypes}
        />
      </div>
    </div>
  );
}
