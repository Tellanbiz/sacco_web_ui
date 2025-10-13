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

export interface SubItem {
  title: string;
  href: string;
}

export interface NavItem {
  title: string;
  icon: React.ComponentType<{ className?: string }>;
  href?: string;
  subItems?: SubItem[];
}

export const navigationItems: NavItem[] = [
  {
    title: "Dashboard Overview",
    icon: LayoutDashboard,
    href: "/dashboard",
  },
  {
    title: "Member Management",
    icon: Users,
    subItems: [
      { title: "All Members", href: "/dashboard/members" },
      { title: "Add Member", href: "/dashboard/members/new" },
      { title: "Member Analytics", href: "/dashboard/members/analytics" },
      { title: "Inactive Members", href: "/dashboard/members/inactive" },
    ],
  },
  {
    title: "Savings and Shares",
    icon: Wallet,
    subItems: [
      { title: "Savings Accounts", href: "/dashboard/savings" },
      { title: "Share Capital", href: "/dashboard/shares" },
      { title: "Account Types", href: "/dashboard/savings/account-types" },
    ],
  },
  {
    title: "Loan Management",
    icon: DollarSign,
    subItems: [
      { title: "New Loan", href: "/dashboard/loans/new" },
      { title: "Applications", href: "/dashboard/loans/applications" },
      { title: "Active Loans", href: "/dashboard/loans/active" },
      { title: "Repayments", href: "/dashboard/loans/repayments" },
      { title: "Defaulted Loans", href: "/dashboard/loans/defaulted" },
      { title: "Loan Types", href: "/dashboard/loans/loan-types" },
    ],
  },
  {
    title: "Transactions Center",
    icon: ArrowLeftRight,
    subItems: [
      { title: "All Transactions", href: "/dashboard/transactions" },
      { title: "Deposits", href: "/dashboard/transactions/deposits" },
      { title: "Transfers", href: "/dashboard/transactions/transfers" },
      { title: "Analytics", href: "/dashboard/transactions/analytics" },
    ],
  },
  {
    title: "Reports & Insights",
    icon: FileBarChart,
    subItems: [
      { title: "Financial Reports", href: "/dashboard/reports/financial" },
      { title: "Loan Reports", href: "/dashboard/reports/loans" },
      { title: "Member Reports", href: "/dashboard/reports/members" },
      { title: "Custom Reports", href: "/dashboard/reports/custom" },
    ],
  },
  {
    title: "Automation Tools",
    icon: Sparkles,
    subItems: [
      { title: "Workflows", href: "/dashboard/automation/workflows" },
      { title: "Tasks", href: "/dashboard/automation/tasks" },
      { title: "Notifications", href: "/dashboard/automation/notifications" },
    ],
  },
  {
    title: "System Settings",
    icon: Settings,
    subItems: [
      { title: "General Settings", href: "/dashboard/settings/general" },
      { title: "Configuration", href: "/dashboard/settings/system" },
    ],
  },
  {
    title: "Help & Support",
    icon: CircleHelp,
    subItems: [
      { title: "Documentation", href: "/help/docs" },
      { title: "Contact Support", href: "/help/support" },
      { title: "Training Resources", href: "/help/training" },
    ],
  },
];
