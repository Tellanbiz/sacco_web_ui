"use client";

import type React from "react";
import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Input } from "@/components/ui/input";
import {
  BarChart3,
  Users,
  PiggyBank,
  FileText,
  ArrowRightLeft,
  Settings,
  HelpCircle,
  ChevronRight,
  ChevronDown,
  Search,
  Building2,
  User,
} from "lucide-react";

interface SubItem {
  title: string;
  href: string;
}

interface NavItem {
  title: string;
  icon: React.ComponentType<{ className?: string }>;
  href?: string;
  subItems?: SubItem[];
}

const navigationItems: NavItem[] = [
  {
    title: "Dashboard",
    icon: BarChart3,
    href: "/dashboard",
  },
  {
    title: "Members",
    icon: Users,
    subItems: [
      { title: "All Members", href: "/members" },
      { title: "Add Member", href: "/members/new" },
      { title: "Member Analytics", href: "/members/analytics" },
      { title: "Inactive Members", href: "/members/inactive" },
    ],
  },
  {
    title: "Savings & Shares",
    icon: PiggyBank,
    subItems: [
      { title: "Savings Accounts", href: "/savings" },
      { title: "Share Capital", href: "/shares" },
      { title: "Account Types", href: "/savings/account-types" },
    ],
  },
  {
    title: "Loans",
    icon: FileText,
    subItems: [
      { title: "New Loan Application", href: "/loans/new" },
      { title: "Loan Applications", href: "/loans/applications" },
      { title: "Pending Disbursement", href: "/loans/pending-disbursement" },
      { title: "Active Loans", href: "/loans/active" },
      { title: "Loan Repayments", href: "/loans/repayments" },
      { title: "Defaulted Loans", href: "/loans/defaulted" },
      { title: "Loan Types", href: "/loans/loan-types" }, // Added Loan Types sub-item
    ],
  },
  {
    title: "Transactions",
    icon: ArrowRightLeft,
    subItems: [
      { title: "All Transactions", href: "/transactions" },
      { title: "Analytics", href: "/transactions/analytics" },
    ],
  },
  {
    title: "Settings & Compliance",
    icon: Settings,
    subItems: [
      { title: "General Settings", href: "/settings/general" },
      { title: "System Configuration", href: "/settings/system" },
      { title: "User Permissions", href: "/security/permissions" },
      { title: "Audit Logs", href: "/security/audit" },
    ],
  },
  {
    title: "Help",
    icon: HelpCircle,
    subItems: [
      { title: "Documentation", href: "/help/docs" },
      { title: "Contact Support", href: "/help/support" },
      { title: "Training Resources", href: "/help/training" },
    ],
  },
];

interface SaccoSidebarProps {
  className?: string;
}

export function SaccoSidebar({ className }: SaccoSidebarProps) {
  const [activeItem, setActiveItem] = useState("Dashboard");
  const [expandedItems, setExpandedItems] = useState<string[]>(["Members"]); // Auto-expand Members section
  const pathname = usePathname(); // Get current pathname for active state

  const toggleExpanded = (itemTitle: string) => {
    setExpandedItems((prev) =>
      prev.includes(itemTitle)
        ? prev.filter((item) => item !== itemTitle)
        : [...prev, itemTitle]
    );
  };

  return (
    <div
      className={cn(
        "fixed left-0 top-0 h-screen w-64 bg-slate-900 border-r border-slate-700 z-40 font-sans flex flex-col",
        className
      )}
    >
      {/* Header */}
      <div className="p-4 border-b border-slate-700 flex-shrink-0">
        <div className="flex items-center space-x-3 mb-4">
          <div className="w-9 h-9 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center shadow-lg">
            <Building2 className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="font-semibold text-white text-base tracking-tight">
              SACCO Manager
            </h1>
            <p className="text-xs text-slate-400 font-medium">
              Management System
            </p>
          </div>
        </div>

        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
          <Input
            placeholder="Search menu..."
            className="pl-10 h-9 bg-slate-800 border-slate-600 focus:bg-slate-700 text-white placeholder:text-slate-400 focus:border-blue-500 text-sm font-medium"
          />
        </div>
      </div>

      {/* Navigation */}
      <div className="flex-1 min-h-0">
        <ScrollArea className="h-full py-2">
          <nav className="px-2 space-y-1">
            {navigationItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeItem === item.title;
              const isExpanded = expandedItems.includes(item.title);
              const hasSubItems = item.subItems && item.subItems.length > 0;

              return (
                <div key={item.title}>
                  {item.href ? (
                    <Link href={item.href}>
                      <Button
                        variant="ghost"
                        onClick={() => setActiveItem(item.title)}
                        className={cn(
                          "w-full justify-start h-10 px-3 text-slate-300 hover:bg-slate-800 hover:text-white font-medium text-sm",
                          pathname === item.href &&
                            "bg-slate-800 text-white hover:bg-slate-800"
                        )}
                      >
                        <Icon
                          className={cn(
                            "h-4 w-4 mr-3",
                            pathname === item.href
                              ? "text-white"
                              : "text-slate-400"
                          )}
                        />
                        <span className="flex-1 text-left">{item.title}</span>
                      </Button>
                    </Link>
                  ) : (
                    <Button
                      variant="ghost"
                      onClick={() => {
                        setActiveItem(item.title);
                        if (hasSubItems) {
                          toggleExpanded(item.title);
                        }
                      }}
                      className={cn(
                        "w-full justify-start h-10 px-3 text-slate-300 hover:bg-slate-800 hover:text-white font-medium text-sm",
                        isActive && "bg-slate-800 text-white"
                      )}
                    >
                      <Icon className="h-4 w-4 mr-3 text-slate-400" />
                      <span className="flex-1 text-left">{item.title}</span>
                      {hasSubItems &&
                        (isExpanded ? (
                          <ChevronDown className="h-4 w-4 text-slate-400" />
                        ) : (
                          <ChevronRight className="h-4 w-4 text-slate-400" />
                        ))}
                    </Button>
                  )}

                  {hasSubItems && isExpanded && (
                    <div className="mt-1 space-y-1">
                      {item.subItems?.map((subItem) => (
                        <Link key={subItem.title} href={subItem.href}>
                          <Button
                            variant="ghost"
                            className={cn(
                              "w-full justify-start h-8 pl-12 pr-3 text-slate-400 hover:bg-slate-800 hover:text-slate-200 font-medium text-sm",
                              pathname === subItem.href &&
                                "text-white hover:text-white"
                            )}
                          >
                            <span className="text-left">{subItem.title}</span>
                          </Button>
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </nav>
        </ScrollArea>
      </div>

      {/* Profile Section */}
      <div className="flex-shrink-0 border-t border-slate-700 bg-slate-800/50">
        <div className="p-4">
          <div className="flex items-center space-x-3">
            <div className="relative">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center shadow-md">
                <User className="h-5 w-5 text-white" />
              </div>
              <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-green-500 border-2 border-slate-800 rounded-full"></div>
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-sm font-semibold text-white truncate">
                John Doe
              </div>
              <div className="text-xs text-slate-400 font-medium truncate">
                System Administrator
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
