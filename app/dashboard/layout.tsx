import { DashboardResponsiveLayout } from "@/components/navigation/dashboard-responsive-layout";
import { getAccount } from "@/lib/services/auth/service";
import { redirect } from "next/navigation";

interface DashboardLayoutProps {
  children: React.ReactNode;
}

export default async function DashboardLayout({
  children,
}: DashboardLayoutProps) {
  const user = await getAccount();

  if (!user) {
    redirect("/");
  }

  return (
    <DashboardResponsiveLayout user={user}>{children}</DashboardResponsiveLayout>
  );
}
