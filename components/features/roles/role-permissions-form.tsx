"use client";

import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";

interface Permission {
  key: string;
  label: string;
}

interface PermissionGroup {
  title: string;
  permissions: Permission[];
}

interface RolePermissionsFormProps {
  permissions: Record<string, boolean>;
  onPermissionChange: (key: string, value: boolean) => void;
  disabled?: boolean;
}

export function RolePermissionsForm({
  permissions,
  onPermissionChange,
  disabled = false,
}: RolePermissionsFormProps) {
  const permissionGroups: PermissionGroup[] = [
    {
      title: "Member Management",
      permissions: [
        { key: "register_member", label: "Register Member" },
        { key: "view_members", label: "View Members" },
        { key: "edit_member", label: "Edit Member" },
        { key: "suspend_member", label: "Suspend Member" },
        { key: "delete_member", label: "Delete Member" },
        { key: "view_member_reports", label: "View Member Reports" },
      ],
    },
    {
      title: "Loan Management",
      permissions: [
        { key: "create_loan_applications", label: "Create Loan Applications" },
        { key: "view_loan_applications", label: "View Loan Applications" },
        { key: "approve_loan_applications", label: "Approve Loan Applications" },
        { key: "disburse_loan_applications", label: "Disburse Loan Applications" },
        { key: "manage_loan_repayments", label: "Manage Loan Repayments" },
        { key: "waive_interest", label: "Waive Interest" },
        { key: "view_loan_reports", label: "View Loan Reports" },
      ],
    },
    {
      title: "Transaction Management",
      permissions: [
        { key: "create_transactions", label: "Create Transactions" },
        { key: "view_transactions", label: "View Transactions" },
        { key: "reverse_transactions", label: "Reverse Transactions" },
      ],
    },
    {
      title: "Savings",
      permissions: [
        { key: "view_savings_accounts", label: "View Savings Accounts" },
        { key: "manage_savings_accounts", label: "Manage Savings Accounts" },
      ],
    },
    {
      title: "User & Role Management",
      permissions: [
        { key: "register_user", label: "Register User" },
        { key: "manage_users", label: "Manage Users" },
        { key: "manage_roles", label: "Manage Roles" },
      ],
    },
    {
      title: "System & Settings",
      permissions: [
        { key: "manage_settings", label: "Manage Settings" },
        { key: "view_financial_reports", label: "View Financial Reports" },
        { key: "view_audit_logs", label: "View Audit Logs" },
      ],
    },
  ];

  return (
    <div className="space-y-6">
      {permissionGroups.map((group) => (
        <div key={group.title} className="space-y-3">
          <h3 className="font-semibold text-sm text-muted-foreground uppercase tracking-wide">
            {group.title}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {group.permissions.map((permission) => (
              <div
                key={permission.key}
                className="flex items-center space-x-3 p-3 rounded-md border bg-card"
              >
                <Checkbox
                  id={permission.key}
                  checked={permissions[permission.key] || false}
                  onCheckedChange={(checked) =>
                    onPermissionChange(permission.key, checked as boolean)
                  }
                  disabled={disabled}
                />
                <Label
                  htmlFor={permission.key}
                  className="text-sm font-normal cursor-pointer flex-1"
                >
                  {permission.label}
                </Label>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
