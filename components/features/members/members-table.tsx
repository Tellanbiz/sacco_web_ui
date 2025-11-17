"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Eye, EyeOff, Search } from "lucide-react";
import {
  DataTable,
  type Column,
  type FilterOption,
} from "@/components/data-table";
import { useRouter } from "next/navigation";
import { getMembers } from "@/lib/services/members/get";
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
  const [searchTerm, setSearchTerm] = useState("");
  const [filterType, setFilterType] = useState("name");

  useEffect(() => {
    const fetchMembers = async () => {
      setLoading(true);
      try {
        if (!searchTerm) {
          const data = await getMembers({});
          setMembers(data);
          return;
        }

        // Search based on selected filter type
        let params: any = {};
        switch (filterType) {
          case "name":
            params = { full_name: searchTerm };
            break;
          case "email":
            params = { email: searchTerm };
            break;
          case "phone":
            params = { phone_number: searchTerm };
            break;
          case "national_id":
            params = { national_id: searchTerm };
            break;
          case "account_id":
            params = { account_id: searchTerm };
            break;
          default:
            params = { full_name: searchTerm };
        }

        const data = await getMembers(params);
        setMembers(data);
      } catch (error) {
        console.error("Failed to fetch members:", error);
        toast({
          title: "Error",
          description: "Failed to load members",
          variant: "destructive",
        });
        setMembers([]);
      } finally {
        setLoading(false);
      }
    };

    fetchMembers();
  }, [searchTerm, filterType]);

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
    <>
      {/* Search Controls */}
      <div className="mb-4 flex flex-col sm:flex-row gap-4">
        <div className="relative ">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder={`Search by ${filterType.replace('_', ' ')}...`}
            value={searchTerm}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSearchTerm(e.target.value)}
            className="pl-10 w-[300px]"
          />
        </div>

        <Select value={filterType} onValueChange={setFilterType}>
          <SelectTrigger className="w-full sm:w-[180px]">
            <SelectValue placeholder="Select search field" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="name">Name</SelectItem>
            <SelectItem value="email">Email</SelectItem>
            <SelectItem value="phone">Phone Number</SelectItem>
            <SelectItem value="national_id">National ID</SelectItem>
            <SelectItem value="account_id">Account ID</SelectItem>
          </SelectContent>
        </Select>
        
      </div>

      <DataTable
        data={members}
        columns={columns}
        filters={filters}
        emptyMessage="No members found matching yours criteria."
        onRowClick={handleRowClick}
        loading={loading}
      />
    </>
  );
}
