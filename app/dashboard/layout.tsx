"use client";

import { SaccoSidebar } from "@/components/navigation/sacco-sidebar";

interface DashboardLayoutProps {
  children: React.ReactNode;
}

export default function DashboardLayout({ children }: DashboardLayoutProps) {
  return (
    <>
      <SaccoSidebar />
      <main className="ml-64 min-h-screen bg-white">{children}</main>
    </>
  );
}
