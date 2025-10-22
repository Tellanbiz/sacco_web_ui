"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Search, Plus, MoreHorizontal, Eye, Edit } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { TopNavigation } from "@/components/top-navigation";
import Link from "next/link";
import { getMembersAction } from "@/lib/services/members/actions";
import { Member } from "@/lib/services/members/data";
import { MembersTable } from "@/components/features/members/members-table";

export default function InactiveMembersPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterBy, setFilterBy] = useState("name");
  const [members, setMembers] = useState<Member[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMembers = async () => {
      try {
        const data = await getMembersAction();
        setMembers(data);
      } catch (error) {
        console.error("Failed to fetch members:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchMembers();
  }, []);

  const filteredMembers = members.filter((member) => {
    const matchesSearch =
      member.full_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      member.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      member.phone_number.toLowerCase().includes(searchTerm.toLowerCase()) ||
      member.id.toString().includes(searchTerm.toLowerCase());

    const matchesFilter =
      filterBy === "all" ||
      (filterBy === "name" &&
        member.full_name.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (filterBy === "email" &&
        member.email.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (filterBy === "phone" &&
        member.phone_number.toLowerCase().includes(searchTerm.toLowerCase()));

    return matchesSearch && matchesFilter;
  });

  const breadcrumbs = [
    { label: "Dashboard", href: "/dashboard" },
    { label: "Members", href: "/members" },
    { label: "Inactive Members" },
  ];

 

  return (
    <div>
      <TopNavigation breadcrumbs={breadcrumbs} actions={<div></div>} />

      <div className="px-8 p-4 pt-20">
          <MembersTable />
      </div>
    </div>
  );
}
