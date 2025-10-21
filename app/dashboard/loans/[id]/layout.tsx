"use client";

import { ReactNode, useState } from "react";
import { useParams, usePathname, useRouter } from "next/navigation";
import { TopNavigation } from "@/components/top-navigation";
import TabNavigation, {
  TabItem,
} from "@/components/features/shared/tab-navigation";
import { FileText, CreditCard, DollarSign } from "lucide-react";

interface LoanLayoutProps {
  children: ReactNode;
}

const tabs: TabItem[] = [
  {
    id: "information",
    label: "Loan Information",
    icon: <FileText className="h-4 w-4" />,
  },
  {
    id: "transactions",
    label: "Transactions",
    icon: <CreditCard className="h-4 w-4" />,
  },
  {
    id: "repayment",
    label: "Loan Repayment",
    icon: <DollarSign className="h-4 w-4" />,
  },
];

export default function LoanLayout({ children }: LoanLayoutProps) {
  const params = useParams();
  const pathname = usePathname();
  const router = useRouter();
  const loanId = Number(params.id);

  // Determine active tab based on current path
  const getActiveTab = () => {
    if (pathname.includes("/transactions")) return "transactions";
    if (pathname.includes("/repay")) return "repayment";
    return "information";
  };

  // Handle tab changes
  const handleTabChange = (tabId: string) => {
    switch (tabId) {
      case "information":
        router.push(`/dashboard/loans/${loanId}`);
        break;
      case "transactions":
        router.push(`/dashboard/loans/${loanId}/transactions`);
        break;
      case "repayment":
        router.push(`/dashboard/loans/${loanId}/repay`);
        break;
    }
  };

  const breadcrumbs = [
    { label: "Dashboard", href: "/dashboard" },
    { label: "Loans", href: "/dashboard/loans/applications" },
    { label: `Application #${loanId}` },
  ];

  return (
    <div className="flex-1 ">
      <TopNavigation breadcrumbs={breadcrumbs} />

      <div className="pt-20">
        <TabNavigation
          tabs={tabs}
          activeTab={getActiveTab()}
          onTabChange={handleTabChange}
        />
        <div className="px-8 py-6 bg-white min-h-screen">{children}</div>
      </div>
    </div>
  );
}
