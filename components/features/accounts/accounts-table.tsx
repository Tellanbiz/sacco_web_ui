"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Eye } from "lucide-react";
import {
  DataTable,
  type Column,
  type FilterOption,
  formatCurrency,
} from "@/components/data-table";
import { useRouter } from "next/navigation";
import { getMemberAccountsAction, getAccountTypesAction } from "@/lib/services/accounting/actions";
import { Account, AccountType } from "@/lib/services/accounting/data";
import { toast } from "@/hooks/use-toast";

const getStatusBadge = (status: string) => {
  switch (status) {
    case "Active":
      return (
        <Badge className="bg-green-100 text-green-800 hover:bg-green-100">
          Active
        </Badge>
      );
    case "Dormant":
      return (
        <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-100">
          Dormant
        </Badge>
      );
    case "Closed":
      return (
        <Badge className="bg-red-100 text-red-800 hover:bg-red-100">
          Closed
        </Badge>
      );
    default:
      return <Badge variant="secondary">{status}</Badge>;
  }
};

interface AccountsTableProps {
  showMember?: boolean;
}

export function AccountsTable({
  showMember = true,
}: AccountsTableProps) {
  const router = useRouter();
  const [accounts, setAccounts] = useState<Account[]>([]);
  const [accountTypes, setAccountTypes] = useState<AccountType[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAccounts = async () => {
      try {
        const [accountsData, accountTypesData] = await Promise.all([
          getMemberAccountsAction(),
          getAccountTypesAction(),
        ]);
        setAccounts(accountsData);
        setAccountTypes(accountTypesData);
      } catch (error) {
        console.error("Failed to fetch accounts:", error);
        toast({
          title: "Error",
          description: "Failed to load accounts",
          variant: "destructive",
        });
      } finally {
        setLoading(false);
      }
    };
    fetchAccounts();
  }, []);

  const columns: Column<Account>[] = [
    { key: "account_id", header: "Account ID", className: "font-medium", width: "100px" },
    ...(showMember
      ? [
          {
            key: "member",
            header: "Member",
            width: "160px",
            render: (account: Account) => (
              <div>
                <button
                  className="font-medium text-sm text-blue-600 hover:text-blue-700 underline text-left"
                  onClick={(e) => {
                    e.stopPropagation();
                    router.push(`/dashboard/members/${account.member.id}`);
                  }}
                >
                  {account.member.full_name}
                </button>
              </div>
            ),
          } as Column<Account>,
        ]
      : []),
    {
      key: "account_type",
      header: "Type",
      width: "120px",
      render: (account: Account) => (
        <span className="text-sm">{account.account_type.label}</span>
      ),
    },
    {
      key: "balance",
      header: "Balance",
      width: "120px",
      render: (account: Account) => (
        <span className="font-medium text-sm">
          {formatCurrency(account.balance)}
        </span>
      ),
    },
    {
      key: "interest_rate",
      header: "Interest Rate",
      width: "100px",
      render: (account: Account) => (
        <span className="text-sm">{account.account_type.interest_rate}%</span>
      ),
    },
    {
      key: "opened_at",
      header: "Date Opened",
      width: "100px",
      render: (account: Account) => (
        <span className="text-sm">
          {new Date(account.opened_at).toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
            year: "numeric",
          })}
        </span>
      ),
    },
    {
      key: "status",
      header: "Status",
      width: "90px",
      render: (account: Account) => getStatusBadge(account.status),
    },
    {
      key: "actions",
      header: "",
      width: "50px",
      render: (account: Account) => (
        <Button
          variant="ghost"
          size="sm"
          className="h-7 w-7 p-0"
          onClick={(e) => {
            e.stopPropagation();
            router.push(`/dashboard/accounts/${account.account_id}`);
          }}
        >
          <Eye className="h-4 w-4" />
        </Button>
      ),
    },
  ];

  const filters: FilterOption[] = [
    {
      key: "status",
      label: "Status",
      placeholder: "Filter by status",
      options: [
        { value: "Active", label: "Active" },
        { value: "Dormant", label: "Dormant" },
        { value: "Closed", label: "Closed" },
      ],
    },
    {
      key: "account_type",
      label: "Account Type",
      placeholder: "Filter by type",
      options: accountTypes.map(type => ({
        value: type.id.toString(),
        label: type.label,
      })),
    },
  ];

  const handleRowClick = (account: Account) => {
    router.push(`/dashboard/accounts/${account.account_id}`);
  };

  return (
    <DataTable
      data={accounts}
      columns={columns}
      searchFields={["account_id"]}
      searchPlaceholder="Search by account ID..."
      filters={filters}
      emptyMessage="No accounts found matching your criteria."
      onRowClick={handleRowClick}
      loading={loading}
    />
  );
}
