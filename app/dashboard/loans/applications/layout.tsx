"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { FileText, Clock, CheckCircle, XCircle, Ban, Plus } from "lucide-react";
import { TopNavigation } from "@/components/top-navigation";
import { Button } from "@/components/ui/button";
import router from "next/router";

const tabs = [
  {
    id: "applications",
    label: "Applications",
    href: "/dashboard/loans/applications",
    icon: FileText,
  },
  {
    id: "pending-approval",
    label: "Pending Approvals",
    href: "/dashboard/loans/applications/pending",
    icon: Clock,
  },
  {
    id: "pending-disbursement",
    label: "Pending Disbursement",
    href: "/dashboard/loans/applications/pending-disbursal",
    icon: Clock,
  },
  {
    id: "disbursed",
    label: "Disbursed Loans",
    href: "/dashboard/loans/applications/disbursed",
    icon: CheckCircle,
  },
  {
    id: "cancelled",
    label: "Cancelled",
    href: "/dashboard/loans/applications/cancelled",
    icon: XCircle,
  },
  {
    id: "rejected",
    label: "Rejected",
    href: "/dashboard/loans/applications/rejected",
    icon: Ban,
  },
];

export default function LoansLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  return (
    <div className="min-h-screen bg-white">
      {/* Top Navigation */}
      <TopNavigation
        breadcrumbs={[
          { label: "Dashboard", href: "/" },
          { label: "Loans", href: "/loans" },
          { label: "Applications", href: "/loans/applications" },
        ]}
        actions={
          <div className="flex items-center space-x-3">
            <Button
              size="lg"
              className="bg-blue-600 hover:bg-gray-800"
              onClick={() => router.push("/dashboard/loans/new")}
            >
              <Plus className="h-4 w-4 mr-2" />
              New Application
            </Button>
          </div>
        }
      />

      {/* Tab Navigation - Android Style */}
      <div className="bg-white border-b border-gray-200 sticky top-16 z-20 h-14">
        <div className="px-8 h-full">
          <div className="flex h-full border-b border-gray-200 overflow-x-auto scrollbar-hide">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = pathname === tab.href;

              return (
                <Link
                  key={tab.id}
                  href={tab.href}
                  className={cn(
                    "relative flex items-center space-x-2 px-6 h-full text-sm font-medium transition-all duration-200 border-b-1 whitespace-nowrap flex-shrink-0",
                    isActive
                      ? "text-blue-600 border-blue-600"
                      : "text-gray-500 hover:text-gray-700 border-transparent hover:border-gray-300"
                  )}
                >
                  <Icon className="h-4 w-4" />
                  <span>{tab.label}</span>
                  {isActive && (
                    <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600 rounded-full" />
                  )}
                </Link>
              );
            })}
          </div>
        </div>
      </div>

      {/* Page Content */}
      <div className="min-h-screen bg-white pt-16">{children}</div>
    </div>
  );
}
