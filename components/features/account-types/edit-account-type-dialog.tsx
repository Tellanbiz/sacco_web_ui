"use client";

import type React from "react";
import { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import { AccountType } from "@/lib/services/accounting/data";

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

interface EditAccountTypeDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  accountType: AccountType | null;
  onSave: (accountType: AccountType) => void;
}

export function EditAccountTypeDialog({
  open,
  onOpenChange,
  accountType,
  onSave,
}: EditAccountTypeDialogProps) {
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

  // Update form data when accountType changes
  useEffect(() => {
    if (accountType) {
      setFormData({
        label: accountType.label,
        name: accountType.name,
        description: accountType.description || "",
        interest_rate: accountType.interest_rate.toString(),
        min_balance: accountType.min_balance.toString(),
        max_withdrawal_per_day: accountType.max_withdrawal_per_day?.toString() || "",
        can_withdraw: accountType.can_withdraw,
        can_deposit: accountType.can_deposit,
        is_fixed_term: accountType.is_fixed_term,
        fixed_term_months: accountType.fixed_term_months?.toString() || "",
        active: accountType.active,
        shares_account: false, // Default to false since AccountType interface doesn't have this field
      });
    }
  }, [accountType]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!accountType) return;

    const updatedAccountType: AccountType = {
      ...accountType,
      label: formData.label,
      name: formData.name,
      description: formData.description,
      interest_rate: parseFloat(formData.interest_rate),
      min_balance: parseFloat(formData.min_balance),
      max_withdrawal_per_day: formData.max_withdrawal_per_day ? parseFloat(formData.max_withdrawal_per_day) : null,
      can_withdraw: formData.can_withdraw,
      can_deposit: formData.can_deposit,
      is_fixed_term: formData.is_fixed_term,
      fixed_term_months: formData.is_fixed_term ? parseInt(formData.fixed_term_months) : 0,
      active: formData.active,
    };

    onSave(updatedAccountType);
    onOpenChange(false);
  };

  const handleClose = () => {
    onOpenChange(false);
    // Reset form when closing
    if (accountType) {
      setFormData({
        label: accountType.label,
        name: accountType.name,
        description: accountType.description || "",
        interest_rate: accountType.interest_rate.toString(),
        min_balance: accountType.min_balance.toString(),
        max_withdrawal_per_day: accountType.max_withdrawal_per_day?.toString() || "",
        can_withdraw: accountType.can_withdraw,
        can_deposit: accountType.can_deposit,
        is_fixed_term: accountType.is_fixed_term,
        fixed_term_months: accountType.fixed_term_months?.toString() || "",
        active: accountType.active,
        shares_account: false, // Default to false since AccountType interface doesn't have this field
      });
    }
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Edit Account Type</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="edit-label">Display Label</Label>
              <Input
                id="edit-label"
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
              <Label htmlFor="edit-name">System Name</Label>
              <Input
                id="edit-name"
                value={formData.name}
                disabled
                className="bg-muted"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="edit-description">Description</Label>
            <Textarea
              id="edit-description"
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
              <Label htmlFor="edit-interest_rate">Interest Rate (%)</Label>
              <Input
                id="edit-interest_rate"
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
              <Label htmlFor="edit-min_balance">Minimum Balance ($)</Label>
              <Input
                id="edit-min_balance"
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
            <Label htmlFor="edit-max_withdrawal">Max Daily Withdrawal ($)</Label>
            <Input
              id="edit-max_withdrawal"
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
              <Label htmlFor="edit-can_deposit">Allow Deposits</Label>
              <Switch
                id="edit-can_deposit"
                checked={formData.can_deposit}
                onCheckedChange={(checked) =>
                  setFormData({ ...formData, can_deposit: checked })
                }
              />
            </div>
            <div className="flex items-center justify-between">
              <Label htmlFor="edit-can_withdraw">Allow Withdrawals</Label>
              <Switch
                id="edit-can_withdraw"
                checked={formData.can_withdraw}
                onCheckedChange={(checked) =>
                  setFormData({ ...formData, can_withdraw: checked })
                }
              />
            </div>
            <div className="flex items-center justify-between">
              <Label htmlFor="edit-is_fixed_term">Fixed Term Account</Label>
              <Switch
                id="edit-is_fixed_term"
                checked={formData.is_fixed_term}
                onCheckedChange={(checked) =>
                  setFormData({ ...formData, is_fixed_term: checked })
                }
              />
            </div>
            {formData.is_fixed_term && (
              <div className="space-y-2">
                <Label htmlFor="edit-fixed_term_months">Fixed Term (Months)</Label>
                <Input
                  id="edit-fixed_term_months"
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
              <Label htmlFor="edit-active">Active</Label>
              <Switch
                id="edit-active"
                checked={formData.active}
                onCheckedChange={(checked) =>
                  setFormData({ ...formData, active: checked })
                }
              />
            </div>
            <div className="flex items-center justify-between">
              <Label htmlFor="edit-shares_account">Shares Account</Label>
              <Switch
                id="edit-shares_account"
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
              onClick={handleClose}
            >
              Cancel
            </Button>
            <Button type="submit">Save Changes</Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
