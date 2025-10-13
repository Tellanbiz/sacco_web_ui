"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Search, Filter, Download, Plus } from "lucide-react";
import { TopNavigation } from "@/components/top-navigation";

// Mock data for shares
const sharesData = [
  {
    id: "SH001",
    memberName: "John Doe",
    memberId: "M001",
    shareBalance: 50000,
    totalShares: 500,
    shareValue: 100,
    lastTransaction: "2024-01-15",
    status: "Active",
    dividendEarned: 2500,
  },
  {
    id: "SH002",
    memberName: "Jane Smith",
    memberId: "M002",
    shareBalance: 75000,
    totalShares: 750,
    shareValue: 100,
    lastTransaction: "2024-01-20",
    status: "Active",
    dividendEarned: 3750,
  },
  {
    id: "SH003",
    memberName: "Mike Johnson",
    memberId: "M003",
    shareBalance: 30000,
    totalShares: 300,
    shareValue: 100,
    lastTransaction: "2024-01-10",
    status: "Active",
    dividendEarned: 1500,
  },
  {
    id: "SH004",
    memberName: "Sarah Wilson",
    memberId: "M004",
    shareBalance: 100000,
    totalShares: 1000,
    shareValue: 100,
    lastTransaction: "2024-01-25",
    status: "Active",
    dividendEarned: 5000,
  },
  {
    id: "SH005",
    memberName: "David Brown",
    memberId: "M005",
    shareBalance: 25000,
    totalShares: 250,
    shareValue: 100,
    lastTransaction: "2023-12-15",
    status: "Inactive",
    dividendEarned: 1250,
  },
];

export default function SharesPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterBy, setFilterBy] = useState("Name");
  const [statusFilter, setStatusFilter] = useState("All");

  const filteredShares = sharesData.filter((share) => {
    const matchesSearch =
      filterBy === "Name"
        ? share.memberName.toLowerCase().includes(searchTerm.toLowerCase())
        : filterBy === "Member ID"
        ? share.memberId.toLowerCase().includes(searchTerm.toLowerCase())
        : filterBy === "Share ID"
        ? share.id.toLowerCase().includes(searchTerm.toLowerCase())
        : share.memberName.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus =
      statusFilter === "All" || share.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const breadcrumbs = [
    { label: "Dashboard", href: "/dashboard" },
    { label: "Savings & Shares", href: "/savings" },
    { label: "Share Capital" },
  ];

  const actions = (
    <div className="flex items-center space-x-3">
      <Button variant="outline" size="sm">
        <Download className="h-4 w-4 mr-2" />
        Export
      </Button>
      <Button size="sm">
        <Plus className="h-4 w-4 mr-2" />
        Add Shares
      </Button>
    </div>
  );

  return (
    <div>
      <TopNavigation breadcrumbs={breadcrumbs} actions={actions} />

      <div className="max-w-7xl mx-auto p-4 pt-20">
        {/* Search and Filter Section */}
        <div className="mb-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search shares..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <div className="flex gap-2">
              <Select value={filterBy} onValueChange={setFilterBy}>
                <SelectTrigger className="w-[140px]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Name">Name</SelectItem>
                  <SelectItem value="Member ID">Member ID</SelectItem>
                  <SelectItem value="Share ID">Share ID</SelectItem>
                </SelectContent>
              </Select>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-[120px]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="All">All Status</SelectItem>
                  <SelectItem value="Active">Active</SelectItem>
                  <SelectItem value="Inactive">Inactive</SelectItem>
                </SelectContent>
              </Select>
              <Button variant="outline" size="sm">
                <Filter className="h-4 w-4 mr-2" />
                Filter
              </Button>
            </div>
          </div>
        </div>

        {/* Shares Table */}
        <div className="bg-white rounded-lg border border-gray-200">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Share ID</TableHead>
                <TableHead>Member</TableHead>
                <TableHead>Member ID</TableHead>
                <TableHead>Total Shares</TableHead>
                <TableHead>Share Value</TableHead>
                <TableHead>Share Balance</TableHead>
                <TableHead>Dividend Earned</TableHead>
                <TableHead>Last Transaction</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredShares.map((share) => (
                <TableRow key={share.id}>
                  <TableCell className="font-medium">{share.id}</TableCell>
                  <TableCell>{share.memberName}</TableCell>
                  <TableCell>{share.memberId}</TableCell>
                  <TableCell>{share.totalShares}</TableCell>
                  <TableCell>KSh {share.shareValue.toLocaleString()}</TableCell>
                  <TableCell className="font-medium">
                    KSh {share.shareBalance.toLocaleString()}
                  </TableCell>
                  <TableCell className="text-green-600 font-medium">
                    KSh {share.dividendEarned.toLocaleString()}
                  </TableCell>
                  <TableCell>{share.lastTransaction}</TableCell>
                  <TableCell>
                    <Badge
                      variant={
                        share.status === "Active" ? "default" : "secondary"
                      }
                      className={
                        share.status === "Active"
                          ? "bg-green-100 text-green-800"
                          : ""
                      }
                    >
                      {share.status}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center space-x-2">
                      <Button variant="ghost" size="sm">
                        View
                      </Button>
                      <Button variant="ghost" size="sm">
                        Edit
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>

        {/* Results Summary */}
        <div className="mt-4 text-sm text-gray-600">
          Showing {filteredShares.length} of {sharesData.length} share accounts
        </div>
      </div>
    </div>
  );
}
