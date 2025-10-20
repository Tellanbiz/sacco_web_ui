"use client";

import { Plus, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { TopNavigation } from "@/components/top-navigation";
import { AccountsTable } from "@/components/features/accounts/accounts-table";

export default function SavingsAccountsPage() {
  const breadcrumbs = [
    { label: "Dashboard", href: "/dashboard" },
    { label: "Savings & Shares", href: "/savings" },
    { label: "Savings Accounts" },
  ];

  const actions = (
    <div className="flex items-center space-x-3">
      <Button variant="outline" size="sm">
        <Download className="w-4 h-4 mr-2" />
        Export
      </Button>
      <Button size="sm">
        <Plus className="w-4 h-4 mr-2" />
        New Account
      </Button>
    </div>
  );

  return (
    <div>
      <TopNavigation breadcrumbs={breadcrumbs} actions={actions} />

      <div className="px-8 p-4 pt-20">
        <AccountsTable />
      </div>
    </div>
  );
}
