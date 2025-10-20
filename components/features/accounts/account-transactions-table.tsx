"use client";

import { TransactionsTable } from "@/components/features/shared/transactions-table";
import { Transaction } from "@/lib/services/transactions/models";

interface AccountTransactionsTableProps {
  transactions: Transaction[];
  loading?: boolean;
}

export function AccountTransactionsTable({
  transactions,
  loading = false,
}: AccountTransactionsTableProps) {
  return <TransactionsTable transactions={transactions} loading={loading} showAccount={false} />;
}
