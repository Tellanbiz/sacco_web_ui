"use client";

import type React from "react";

import { useState, useEffect } from "react";
import { TopNavigation } from "@/components/top-navigation";
import { DataTable, type Column } from "@/components/data-table";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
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
  Edit,
  Trash2,
  DollarSign,
  Calendar,
  Lock,
  Unlock,
} from "lucide-react";
import { getAccountTypesAction } from "@/lib/services/accounting/actions";
import { AccountType } from "@/lib/services/accounting/data";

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
    render: () => (
      <div className="flex items-center gap-2">
        <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
          <Edit className="h-4 w-4" />
        </Button>
        <Button
          variant="ghost"
          size="sm"
          className="h-8 w-8 p-0 text-red-600 hover:text-red-700"
        >
          <Trash2 className="h-4 w-4" />
        </Button>
      </div>
    ),
  },
];

function AddAccountTypeDialog() {
  const [open, setOpen] = useState(false);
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
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission here
    console.log("Form submitted:", formData);
    setOpen(false);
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
    });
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
                onChange={(e) =>
                  setFormData({ ...formData, label: e.target.value })
                }
                placeholder="e.g., Premium Savings"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="name">System Name</Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                placeholder="e.g., premium_savings"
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
          </div>

          <div className="flex justify-end gap-2 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => setOpen(false)}
            >
              Cancel
            </Button>
            <Button type="submit">Create Account Type</Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}

export default function AccountTypesPage() {
  const [accountTypes, setAccountTypes] = useState<AccountType[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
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
        actions={<AddAccountTypeDialog />}
      />

      <div className="max-w-7xl mx-auto p-4 pt-20">
        <DataTable
          columns={columns}
          data={accountTypes}
          searchFields={["label", "name", "description"]}
          searchPlaceholder="Search account types..."
        />
      </div>
    </div>
  );
}
