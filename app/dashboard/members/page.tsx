"use client";

import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { TopNavigation } from "@/components/top-navigation";
import Link from "next/link";
import { MembersTable } from "@/components/features/members/members-table";

export default function MembersPage() {
  const breadcrumbs = [
    { label: "Dashboard", href: "/dashboard" },
    { label: "Members" },
  ];

  const addMemberButton = (
    <Link href="/dashboard/members/new">
      <Button size="sm">
        <Plus className="mr-2 h-4 w-4" />
        Add Member
      </Button>
    </Link>
  );

  return (
    <div>
      <TopNavigation breadcrumbs={breadcrumbs} actions={addMemberButton} />

      <div className="px-8 p-4 pt-20">
        <MembersTable />
      </div>
    </div>
  );
}
