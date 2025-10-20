"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { TopNavigation } from "@/components/top-navigation";
import { Download, Calendar, Clock, CheckCircle, AlertTriangle } from "lucide-react";
import LoanPaymentsTable from "@/components/features/loans/loan-payments-table";
import TabNavigation, { TabItem } from "@/components/features/shared/tab-navigation";

const paymentTabs: TabItem[] = [
  {
    id: "pending",
    label: "Pending Payments",
    icon: <Clock className="h-4 w-4" />,
  },
  {
    id: "paid",
    label: "Completed Payments",
    icon: <CheckCircle className="h-4 w-4" />,
  },
  {
    id: "overdue",
    label: "Overdue Payments",
    icon: <AlertTriangle className="h-4 w-4" />,
  },
];

export default function ActiveLoansPage() {
  const [activeTab, setActiveTab] = useState<"pending" | "paid" | "overdue">("pending");

  const handleTabChange = (tabId: string) => {
    setActiveTab(tabId as "pending" | "paid" | "overdue");
  };

  return (
    <div>
      <TopNavigation
        breadcrumbs={[
          { label: "Dashboard", href: "/dashboard" },
          { label: "Loans", href: "/dashboard/loans" },
          { label: "Loan Payments", href: "/dashboard/loans/active" },
        ]}
        actions={
          <div className="flex items-center space-x-3">
            <Button variant="outline" size="sm">
              <Download className="h-4 w-4 mr-2" />
              Export
            </Button>
            <Button size="sm">
              <Calendar className="h-4 w-4 mr-2" />
              Schedule Payment
            </Button>
          </div>
        }
      />

      <div className="py-4 pt-20">
        <TabNavigation
          tabs={paymentTabs}
          activeTab={activeTab}
          onTabChange={handleTabChange}
        />

        {/* Tab Content */}
        <div className="px-8 pt-6">
          <LoanPaymentsTable activeTab={activeTab} />
        </div>
      </div>
    </div>
  );
}
