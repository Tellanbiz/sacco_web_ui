"use client";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Check, X } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { UserRole } from "@/lib/services/config/models";

interface RolePermissionsDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  role: UserRole | null;
}

export function RolePermissionsDialog({
  open,
  onOpenChange,
  role,
}: RolePermissionsDialogProps) {
  const toTitleCase = (str: string) => {
    return str
      .split("_")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
      .join(" ");
  };

  const permissionGroups = [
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

  if (!role) {
    return null;
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[600px] max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{toTitleCase(role.name)} - Permissions</DialogTitle>
          <DialogDescription>{role.description}</DialogDescription>
        </DialogHeader>

        <div className="space-y-6 py-4">
          {permissionGroups.map((group) => (
            <div key={group.title} className="space-y-3">
              <h3 className="font-semibold text-sm text-muted-foreground uppercase tracking-wide">
                {group.title}
              </h3>
              <div className="grid grid-cols-1 gap-2">
                {group.permissions.map((permission) => {
                  const hasPermission = role[permission.key as keyof UserRole] as boolean;
                  return (
                    <div
                      key={permission.key}
                      className="flex items-center justify-between p-3 rounded-md border bg-card"
                    >
                      <span className="text-sm">{permission.label}</span>
                      {hasPermission ? (
                        <Badge variant="default" className="gap-1">
                          <Check className="h-3 w-3" />
                          Granted
                        </Badge>
                      ) : (
                        <Badge variant="secondary" className="gap-1">
                          <X className="h-3 w-3" />
                          Denied
                        </Badge>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        <div className="flex justify-end">
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Close
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
