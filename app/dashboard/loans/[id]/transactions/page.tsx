"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Download, CreditCard, DollarSign } from "lucide-react";
import { getTransactionByLoanID } from "@/lib/services/loans/get";
import { Transaction } from "@/lib/services/transactions/models";
import { formatCurrency } from "@/lib/shared/utils";
import { toast } from "@/hooks/use-toast";
import { TransactionsTable } from "@/components/features/shared/transactions-table";

export default function LoanTransactionsPage() {
  const params = useParams();
  const loanId = Number(params.id);

  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchTransactions = async () => {
      try {
        setLoading(true);
        const data = await getTransactionByLoanID(loanId);
        setTransactions(data);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Failed to load transactions"
        );
        toast({
          title: "Error",
          description: "Failed to load loan transactions",
          variant: "destructive",
        });
      } finally {
        setLoading(false);
      }
    };

    fetchTransactions();
  }, [loanId]);

  const totalPaid = transactions.reduce((sum, t) => sum + t.amount, 0);
  const totalTransactions = transactions.length;

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (error) {
    return (
      <Card className="border-red-200 bg-red-50">
        <CardContent className="pt-6">
          <p className="text-red-600">Error: {error}</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      <TransactionsTable
        transactions={transactions}
        loading={loading}
        showAccount={false}
      />
    </div>
  );
}
