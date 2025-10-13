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
  LayoutDashboard,
  Users,
  Wallet,
  DollarSign,
  ArrowLeftRight,
  Settings,
  CircleHelp,
  ChevronRight,
  ChevronDown,
  Search,
  Building2,
  User,
  FileBarChart,
  Sparkles,
  LogOut,
  Bell,
  Menu,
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
    icon: LayoutDashboard,
    href: "/dashboard",
  },
  {
    title: "Members",
    icon: Users,
    subItems: [
      { title: "All Members", href: "/dashboard/members" },
      { title: "Add Member", href: "/dashboard/members/new" },
      { title: "Member Analytics", href: "/dashboard/members/analytics" },
      { title: "Inactive Members", href: "/dashboard/members/inactive" },
    ],
  },
  {
    title: "Savings & Shares",
    icon: Wallet,
    subItems: [
      { title: "Savings Accounts", href: "/dashboard/savings" },
      { title: "Share Capital", href: "/dashboard/shares" },
      { title: "Account Types", href: "/dashboard/savings/account-types" },
    ],
  },
  {
    title: "Loans",
    icon: DollarSign,
    subItems: [
      { title: "New Loan Application", href: "/dashboard/loans/new" },
      { title: "Loan Applications", href: "/dashboard/loans/applications" },
      {
        title: "Pending Disbursement",
        href: "/dashboard/loans/pending-disbursement",
      },
      { title: "Active Loans", href: "/dashboard/loans/active" },
      { title: "Loan Repayments", href: "/dashboard/loans/repayments" },
      { title: "Defaulted Loans", href: "/dashboard/loans/defaulted" },
      { title: "Loan Types", href: "/dashboard/loans/loan-types" },
    ],
  },
  {
    title: "Transactions",
    icon: ArrowLeftRight,
    subItems: [
      { title: "All Transactions", href: "/dashboard/transactions" },
      { title: "Deposits", href: "/dashboard/transactions/deposits" },
      { title: "Transfers", href: "/dashboard/transactions/transfers" },
      { title: "Analytics", href: "/dashboard/transactions/analytics" },
    ],
  },
  {
    title: "Reports",
    icon: FileBarChart,
    subItems: [
      { title: "Financial Reports", href: "/dashboard/reports/financial" },
      { title: "Loan Reports", href: "/dashboard/reports/loans" },
      { title: "Member Reports", href: "/dashboard/reports/members" },
      { title: "Custom Reports", href: "/dashboard/reports/custom" },
    ],
  },
  {
    title: "Automation",
    icon: Sparkles,
    subItems: [
      { title: "Workflows", href: "/dashboard/automation/workflows" },
      { title: "Tasks", href: "/dashboard/automation/tasks" },
      { title: "Notifications", href: "/dashboard/automation/notifications" },
    ],
  },
  {
    title: "Settings",
    icon: Settings,
    subItems: [
      { title: "General Settings", href: "/dashboard/settings/general" },
      { title: "System Configuration", href: "/dashboard/settings/system" },
    ],
  },
  {
    title: "Help",
    icon: CircleHelp,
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
  const [expandedItems, setExpandedItems] = useState<string[]>([]); // Start collapsed
  const [searchQuery, setSearchQuery] = useState("");
  const pathname = usePathname(); // Get current pathname for active state

  const toggleExpanded = (itemTitle: string) => {
    setExpandedItems((prev) =>
      prev.includes(itemTitle)
        ? prev.filter((item) => item !== itemTitle)
        : [...prev, itemTitle]
    );
  };

  // Filter navigation items based on search
  const filteredItems = navigationItems.filter((item) => {
    if (!searchQuery) return true;
    const query = searchQuery.toLowerCase();
    const titleMatch = item.title.toLowerCase().includes(query);
    const subItemMatch = item.subItems?.some((sub) =>
      sub.title.toLowerCase().includes(query)
    );
    return titleMatch || subItemMatch;
  });

  return (
    <div
      className={cn(
        "fixed left-0 top-0 h-screen w-64 bg-gradient-to-b from-slate-900 via-slate-900 to-slate-950 border-r border-slate-800/50 z-40 font-sans flex flex-col shadow-2xl",
        className
      )}
    >
      {/* Header */}
      <div className="p-4 border-b border-slate-800/50 flex-shrink-0 bg-slate-900/50 backdrop-blur-sm">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 via-blue-600 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg ring-2 ring-blue-500/20">
              <Building2 className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="font-bold text-white text-base tracking-tight">
                SACCO Manager
              </h1>
              <p className="text-xs text-slate-400 font-medium">
                Financial Hub
              </p>
            </div>
          </div>
          <Button
            variant="ghost"
            size="sm"
            className="h-8 w-8 p-0 hover:bg-slate-800 text-slate-400 hover:text-white"
          >
            <Bell className="h-4 w-4" />
          </Button>
        </div>

        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
          <Input
            placeholder="Search menu..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 h-10 bg-slate-800/50 border-slate-700/50 focus:bg-slate-800 text-white placeholder:text-slate-500 focus:border-blue-500/50 text-sm font-medium rounded-lg transition-all focus:ring-2 focus:ring-blue-500/20"
          />
        </div>
      </div>

      {/* Navigation */}
      <div className="flex-1 min-h-0">
        <ScrollArea className="h-full py-3">
          <nav className="px-3 space-y-1">
            {filteredItems.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;
              const isExpanded = expandedItems.includes(item.title);
              const hasSubItems = item.subItems && item.subItems.length > 0;
              const hasActiveSubItem = item.subItems?.some(
                (sub) => pathname === sub.href
              );

              return (
                <div key={item.title} className="mb-1 space-y-2">
                  {item.href ? (
                    <Link href={item.href}>
                      <Button
                        variant="ghost"
                        onClick={() => setActiveItem(item.title)}
                        className={cn(
                          "w-full justify-start h-9 px-3 mb-1 text-slate-300 hover:bg-slate-800/60 hover:text-white font-medium text-sm rounded-lg transition-all group",
                          isActive && "bg-slate-800/40 text-white"
                        )}
                      >
                        <Icon
                          className={cn(
                            "h-5 w-5 mr-3 transition-all",
                            isActive
                              ? "text-white"
                              : "text-slate-400 group-hover:text-white"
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
                        "w-full justify-start h-9 px-3 mb-1 text-slate-300 hover:bg-slate-800/60 hover:text-white font-medium text-sm rounded-lg transition-all group",
                        (isExpanded || hasActiveSubItem) &&
                          "bg-slate-800/40 text-white"
                      )}
                    >
                      <Icon
                        className={cn(
                          "h-8 w-8 mr-2 transition-all",
                          isExpanded || hasActiveSubItem
                            ? "text-blue-400"
                            : "text-slate-400 group-hover:text-white"
                        )}
                      />
                      <span className="flex-1 text-left">{item.title}</span>
                      {hasSubItems && (
                        <ChevronDown
                          className={cn(
                            "h-4 w-4 text-slate-400 transition-transform duration-200",
                            isExpanded ? "rotate-180" : "rotate-0"
                          )}
                        />
                      )}
                    </Button>
                  )}

                  {hasSubItems && isExpanded && (
                    <div className="mt-1 space-y-0.5 ml-3 pl-3 border-l-2 border-slate-800">
                      {item.subItems?.map((subItem) => (
                        <Link key={subItem.title} href={subItem.href}>
                          <Button
                            variant="ghost"
                            className={cn(
                              "w-full justify-start h-9 pl-3 pr-3 text-slate-400 hover:bg-slate-800/40 hover:text-slate-200 font-medium text-sm rounded-lg transition-all group",
                              pathname === subItem.href &&
                                "text-blue-400 bg-slate-800/40 hover:text-blue-300"
                            )}
                          >
                            <span className="ml-1 text-left flex items-center">
                              {subItem.title}
                            </span>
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
      <div className="flex-shrink-0 border-t border-slate-800/50 bg-slate-900/50 backdrop-blur-sm">
        <div className="p-4">
          <div className="flex items-center space-x-3 group">
            <div className="relative">
              <div className="w-11 h-11 bg-gradient-to-br from-blue-500 via-blue-600 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg ring-2 ring-blue-500/20 transition-all group-hover:ring-blue-500/40">
                <User className="h-5 w-5 text-white" />
              </div>
              <div className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 bg-green-500 border-2 border-slate-900 rounded-full animate-pulse"></div>
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-sm font-semibold text-white truncate">
                John Doe
              </div>
              <div className="text-xs text-slate-400 font-medium truncate">
                System Administrator
              </div>
            </div>
            <Button
              variant="ghost"
              size="sm"
              className="h-8 w-8 p-0 hover:bg-slate-800 text-slate-400 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-all"
              title="Logout"
            >
              <LogOut className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
