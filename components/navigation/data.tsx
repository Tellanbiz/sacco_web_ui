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
    title: "Savings & Shares",
    icon: Wallet,
    subItems: [
      { title: "All Accounts", href: "/dashboard/accounts" },
      { title: "Share Capital", href: "/dashboard/accounts/savings" },
      { title: "Account Types", href: "/dashboard/accounts/account-types" },
    ],
  },
  {
    title: "Loan Management",
    icon: DollarSign,
    subItems: [
      { title: "Applications", href: "/dashboard/loans/applications" },
      { title: "New Loan Application", href: "/dashboard/loans/new" },
      { title: "Active Loans", href: "/dashboard/loans/active" },
      { title: "Loan Types", href: "/dashboard/loans/loan-types" },
    ],
  },
  {
    title: "Transactions Center",
    icon: ArrowLeftRight,
    subItems: [
      { title: "All Transactions", href: "/dashboard/transactions" },
      { title: "Transfer", href: "/dashboard/transactions/transfer" },
      { title: "Analytics", href: "/dashboard/transactions/analytics" },
    ],
  },
  // {
  //   title: "Reports & Insights",
  //   icon: FileBarChart,
  //   subItems: [
  //     { title: "Financial Reports", href: "/dashboard/reports/financial" },
  //     { title: "Loan Reports", href: "/dashboard/reports/loans" },
  //     { title: "Member Reports", href: "/dashboard/reports/members" },
  //     { title: "Custom Reports", href: "/dashboard/reports/custom" },
  //   ],
  // },
  {
    title: "System Settings",
    icon: Settings,
    subItems: [
      { title: "Adminstrators", href: "/dashboard/settings/adminstrators" },
      { title: "Roles", href: "/dashboard/settings/roles" },
      { title: "Audit Logs", href: "/dashboard/settings/audit" },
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
