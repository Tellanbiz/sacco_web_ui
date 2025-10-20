"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Eye, EyeOff } from "lucide-react";
import {
  DataTable,
  type Column,
  type FilterOption,
} from "@/components/data-table";
import { useRouter } from "next/navigation";
import { getMembersAction } from "@/lib/services/members/actions";
import { Member } from "@/lib/services/members/data";
import { toast } from "@/hooks/use-toast";

const getStatusBadge = (status: string) => {
  switch (status?.toLowerCase()) {
    case "active":
      return (
        <Badge className="bg-green-100 text-green-800 hover:bg-green-100">
          Active
        </Badge>
      );
    case "inactive":
      return (
        <Badge className="bg-gray-100 text-gray-800 hover:bg-gray-100">
          Inactive
        </Badge>
      );
    case "suspended":
      return (
        <Badge className="bg-red-100 text-red-800 hover:bg-red-100">
          Suspended
        </Badge>
      );
    default:
      return <Badge variant="secondary">{status || "Active"}</Badge>;
  }
};

interface MembersTableProps {
  showActions?: boolean;
}

export function MembersTable({
  showActions = true,
}: MembersTableProps) {
  const router = useRouter();
  const [members, setMembers] = useState<Member[]>([]);
  const [loading, setLoading] = useState(true);
  const [visibleNationalIds, setVisibleNationalIds] = useState<Set<number>>(new Set());

  useEffect(() => {
    const fetchMembers = async () => {
      try {
        const data = await getMembersAction();
        setMembers(data);
      } catch (error) {
        console.error("Failed to fetch members:", error);
        toast({
          title: "Error",
          description: "Failed to load members",
          variant: "destructive",
        });
      } finally {
        setLoading(false);
      }
    };
    fetchMembers();
  }, []);

  const toggleNationalIdVisibility = (memberId: number) => {
    setVisibleNationalIds(prev => {
      const newSet = new Set(prev);
      if (newSet.has(memberId)) {
        newSet.delete(memberId);
      } else {
        newSet.add(memberId);
        // Auto-hide after 5 seconds
        setTimeout(() => {
          setVisibleNationalIds(current => {
            const updated = new Set(current);
            updated.delete(memberId);
            return updated;
          });
        }, 5000);
      }
      return newSet;
    });
  };

  const columns: Column<Member>[] = [
    { key: "id", header: "ID", className: "font-medium", width: "60px" },
    {
      key: "full_name",
      header: "Member",
      width: "200px",
      render: (member: Member) => (
        <div>
          <button
            className="font-medium text-sm text-blue-600 hover:text-blue-700 underline text-left"
            onClick={(e) => {
              e.stopPropagation();
              router.push(`/dashboard/members/${member.id}`);
            }}
          >
            {member.full_name}
          </button>
        </div>
      ),
    },
    {
      key: "email",
      header: "Email",
      width: "200px",
      render: (member: Member) => (
        <span className="text-sm truncate">{member.email}</span>
      ),
    },
    {
      key: "phone_number",
      header: "Phone",
      width: "140px",
      render: (member: Member) => (
        <span className="text-sm">{member.phone_number}</span>
      ),
    },
    {
      key: "national_id",
      header: "National ID",
      width: "120px",
      render: (member: Member) => {
        const isVisible = visibleNationalIds.has(member.id);
        return (
          <div className="flex items-center gap-1">
            <span className="text-sm font-mono">
              {isVisible ? member.national_id : "••••••••"}
            </span>
            <Button
              variant="ghost"
              size="sm"
              className="h-4 w-4 p-0 hover:bg-transparent"
              onClick={(e) => {
                e.stopPropagation();
                toggleNationalIdVisibility(member.id);
              }}
            >
              {isVisible ? (
                <EyeOff className="h-3 w-3 text-gray-500" />
              ) : (
                <Eye className="h-3 w-3 text-gray-500" />
              )}
            </Button>
          </div>
        );
      },
    },
  ];

  const filters: FilterOption[] = [
    {
      key: "registration_type",
      label: "Status",
      placeholder: "Filter by status",
      options: [
        { value: "individual", label: "Individual" },
        { value: "group", label: "Group" },
        { value: "corporate", label: "Corporate" },
      ],
    },
  ];

  const handleRowClick = (member: Member) => {
    router.push(`/dashboard/members/${member.id}`);
  };

  return (
    <DataTable
      data={members}
      columns={columns}
      searchFields={["id", "full_name"]}
      searchPlaceholder="Search by member ID or name..."
      filters={filters}
      emptyMessage="No members found matching your criteria."
      onRowClick={handleRowClick}
      loading={loading}
    />
  );
}
