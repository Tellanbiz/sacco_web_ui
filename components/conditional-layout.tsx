"use client";

import { usePathname } from "next/navigation";
import { SaccoSidebar } from "@/components/navigation/sacco-sidebar";

interface ConditionalLayoutProps {
  children: React.ReactNode;
}

export function ConditionalLayout({ children }: ConditionalLayoutProps) {
  const pathname = usePathname();
  const isLoginPage = pathname === "/login";

  if (isLoginPage) {
    return <>{children}</>;
  }

  return (
    <>
      <SaccoSidebar />
      <main className="ml-64 min-h-screen bg-white">{children}</main>
    </>
  );
}