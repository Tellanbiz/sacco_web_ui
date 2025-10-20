"use client";

import { useState } from "react";
import { SaccoSidebar } from "@/components/navigation/sacco-sidebar";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Menu } from "lucide-react";
import { User } from "@/lib/services/auth/data";

interface DashboardResponsiveLayoutProps {
  user: User;
  children: React.ReactNode;
}

export function DashboardResponsiveLayout({
  user,
  children,
}: DashboardResponsiveLayoutProps) {
  const [open, setOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-white">
      <SaccoSidebar user={user} className="hidden md:flex" />
      <div className="flex-1 md:ml-64 flex flex-col min-h-screen">
        <div className="md:hidden border-b border-gray-200 bg-white px-4 py-3 shadow-sm">
          <Sheet open={open} onOpenChange={setOpen}>
            <div className="flex items-center justify-between">
              <SheetTrigger asChild>
                <Button variant="outline" size="icon">
                  <Menu className="h-5 w-5" />
                  <span className="sr-only">Open navigation</span>
                </Button>
              </SheetTrigger>
              <span className="text-sm font-medium text-gray-700">Navigation</span>
              <div className="w-9" />
            </div>
            <SheetContent side="left" className="w-72 p-0 sm:w-80">
              <SaccoSidebar
                user={user}
                className="!relative !left-auto !top-auto !h-full !w-full !border-r-0"
              />
            </SheetContent>
          </Sheet>
        </div>
        <main className="flex-1 bg-white">{children}</main>
      </div>
    </div>
  );
}
