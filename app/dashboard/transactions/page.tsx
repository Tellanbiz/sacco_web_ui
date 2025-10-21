"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { TopNavigation } from "@/components/top-navigation";
import {
  Calendar,
  Download,
  CreditCard,
  TrendingUp,
  TrendingDown,
  ArrowLeftRight,
  PiggyBank,
  DollarSign,
  Receipt,
} from "lucide-react";
import { TransactionsTable } from "@/components/features/shared/transactions-table";
import TabNavigation, {
  TabItem,
} from "@/components/features/shared/tab-navigation";
import { getTransactions } from "@/lib/services/transactions/get";
import { Transaction } from "@/lib/services/transactions/models";

const transactionTabs: TabItem[] = [
  {
    id: "all",
    label: "All Transactions",
    icon: <CreditCard className="h-4 w-4" />,
  },
  {
    id: "deposit",
    label: "Deposits",
    icon: <TrendingUp className="h-4 w-4" />,
  },
  {
    id: "withdrawal",
    label: "Withdrawals",
    icon: <TrendingDown className="h-4 w-4" />,
  },
  {
    id: "transfer_in",
    label: "Transfer In",
    icon: <ArrowLeftRight className="h-4 w-4" />,
  },
  {
    id: "loan_repayment",
    label: "Loan Payments",
    icon: <PiggyBank className="h-4 w-4" />,
  },
  {
    id: "interest",
    label: "Interest",
    icon: <DollarSign className="h-4 w-4" />,
  },
  {
    id: "fee",
    label: "Fees",
    icon: <Receipt className="h-4 w-4" />,
  },
];

export default function AllTransactionsPage() {
  const [activeTab, setActiveTab] = useState<
    | "all"
    | "deposit"
    | "withdrawal"
    | "interest"
    | "fee"
    | "loan_disbursement"
    | "loan_repayment"
    | "transfer_in"
    | "transfer_out"
    | "dividend"
    | "adjustment"
  >("all");
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [filteredTransactions, setFilteredTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTransactions = async () => {
      try {
        const data = await getTransactions();
        
        // Filter transactions based on activeTab
        let filtered = data;
        if (activeTab !== "all") {
          filtered = data.filter(t => t.transaction_type === activeTab);
        }
        
        setTransactions(data);
        setFilteredTransactions(filtered);
      } catch (error) {
        console.error("Failed to fetch transactions:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchTransactions();
  }, [activeTab]);

  const handleTabChange = (tabId: string) => {
    setActiveTab(
      tabId as
        | "all"
        | "deposit"
        | "withdrawal"
        | "interest"
        | "fee"
        | "loan_disbursement"
        | "loan_repayment"
        | "transfer_in"
        | "transfer_out"
        | "dividend"
        | "adjustment"
    );
  };

  return (
    <div className="flex-1">
      <TopNavigation
        breadcrumbs={[
          { label: "Dashboard", href: "/dashboard" },
          { label: "Transactions" },
        ]}
        actions={
          <>
            <Button variant="outline" size="sm">
              <Calendar className="h-4 w-4 mr-2" />
              Date Range
            </Button>
            <Button variant="outline" size="sm">
              <Download className="h-4 w-4 mr-2" />
              Export
            </Button>
          </>
        }
      />

      <div className="py-4 pt-20">
        <TabNavigation
          tabs={transactionTabs}
          activeTab={activeTab}
          onTabChange={handleTabChange}
        />

        {/* Tab Content */}
        <div className="px-8 pt-6">
          <TransactionsTable 
            transactions={filteredTransactions} 
            loading={loading} 
            showAccount={true} 
          />
        </div>
      </div>
    </div>
  );
}
