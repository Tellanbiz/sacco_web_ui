"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { TopNavigation } from "@/components/top-navigation";
import { Calendar, Download } from "lucide-react";
import { TransactionAnalytics } from "@/components/features/reports/transaction-analytics";

export default function TransactionAnalyticsPage() {
  const [timeRange, setTimeRange] = useState("6months");
  const [transactionType, setTransactionType] = useState("loan_disbursement");

  return (
    <div className="flex-1">
      <TopNavigation
        breadcrumbs={[
          { label: "Dashboard", href: "/dashboard" },
          { label: "Transactions", href: "/dashboard/transactions" },
          { label: "Analytics" },
        ]}
        actions={
          <>
            <Select value={transactionType} onValueChange={setTransactionType}>
              <SelectTrigger className="w-[160px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="deposit">Deposit</SelectItem>
                <SelectItem value="withdrawal">Withdrawal</SelectItem>
                <SelectItem value="interest">Interest</SelectItem>
                <SelectItem value="fee">Fee</SelectItem>
                <SelectItem value="loan_disbursement">
                  Loan Disbursement
                </SelectItem>
                <SelectItem value="loan_repayment">Loan Repayment</SelectItem>
                <SelectItem value="transfer_out">Transfer Out</SelectItem>
                <SelectItem value="transfer_in">Transfer In</SelectItem>
                <SelectItem value="dividend">Dividend</SelectItem>
                <SelectItem value="adjustment">Adjustment</SelectItem>
              </SelectContent>
            </Select>
            <Select value={timeRange} onValueChange={setTimeRange}>
              <SelectTrigger className="w-[140px]">
                <Calendar className="h-4 w-4 mr-2" />
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="7days">Last 7 Days</SelectItem>
                <SelectItem value="30days">Last 30 Days</SelectItem>
                <SelectItem value="3months">Last 3 Months</SelectItem>
                <SelectItem value="6months">Last 6 Months</SelectItem>
                <SelectItem value="1year">Last Year</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline" size="sm">
              <Download className="h-4 w-4 mr-2" />
              Export Report
            </Button>
          </>
        }
      />

      <div className="pt-20 p-6 bg-gray-50 min-h-screen">
        <TransactionAnalytics 
          timeRange={timeRange} 
          transactionType={transactionType}
        />
      </div>
    </div>
  );
}
