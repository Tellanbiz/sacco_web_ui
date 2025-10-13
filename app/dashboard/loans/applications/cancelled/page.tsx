"use client";

import { useState } from "react";
import { DataTable } from "@/components/data-table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Filter, Download, MoreHorizontal, Eye, Trash2, RefreshCw } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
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
import { Badge } from "@/components/ui/badge";

// Mock data for cancelled loan applications
const cancelledApplications = [
  {
    id: "LA-001",
    memberName: "John Doe",
    memberId: "M001",
    loanAmount: 50000,
    loanType: "Personal Loan",
    applicationDate: "2024-01-15",
    cancelledDate: "2024-01-20",
    reason: "Member requested cancellation",
    status: "Cancelled",
  },
  {
    id: "LA-002",
    memberName: "Jane Smith",
    memberId: "M002",
    loanAmount: 75000,
    loanType: "Business Loan",
    applicationDate: "2024-01-18",
    cancelledDate: "2024-01-25",
    reason: "Insufficient documentation",
    status: "Cancelled",
  },
  {
    id: "LA-003",
    memberName: "Mike Johnson",
    memberId: "M003",
    loanAmount: 30000,
    loanType: "Emergency Loan",
    applicationDate: "2024-01-20",
    cancelledDate: "2024-01-22",
    reason: "Member withdrew application",
    status: "Cancelled",
  },
];

const columns = [
  {
    accessorKey: "id",
    header: "Application ID",
  },
  {
    accessorKey: "memberName",
    header: "Member Name",
  },
  {
    accessorKey: "memberId",
    header: "Member ID",
  },
  {
    accessorKey: "loanAmount",
    header: "Loan Amount",
    cell: ({ row }: any) => (
      <span className="font-medium">
        ${row.getValue("loanAmount").toLocaleString()}
      </span>
    ),
  },
  {
    accessorKey: "loanType",
    header: "Loan Type",
  },
  {
    accessorKey: "applicationDate",
    header: "Application Date",
  },
  {
    accessorKey: "cancelledDate",
    header: "Cancelled Date",
  },
  {
    accessorKey: "reason",
    header: "Cancellation Reason",
    cell: ({ row }: any) => (
      <span className="text-sm text-gray-600 max-w-xs truncate">
        {row.getValue("reason")}
      </span>
    ),
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }: any) => (
      <Badge variant="destructive" className="bg-red-100 text-red-800">
        {row.getValue("status")}
      </Badge>
    ),
  },
  {
    id: "actions",
    header: "Actions",
    cell: ({ row }: any) => {
      const application = row.original;

      return (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="h-8 w-8 p-0">
              <span className="sr-only">Open menu</span>
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuLabel>Actions</DropdownMenuLabel>
            <DropdownMenuItem
              onClick={() => navigator.clipboard.writeText(application.id)}
            >
              Copy application ID
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem>
              <Eye className="mr-2 h-4 w-4" />
              View Details
            </DropdownMenuItem>
            <DropdownMenuItem className="text-red-600">
              <Trash2 className="mr-2 h-4 w-4" />
              Delete Record
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      );
    },
  },
];

export default function CancelledApplicationsPage() {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredApplications = cancelledApplications.filter((app) =>
    app.memberName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    app.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
    app.memberId.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Cancelled Applications</h1>
          <p className="text-gray-600">
            View and manage cancelled loan applications
          </p>
        </div>
        <div className="flex items-center space-x-3">
          <Button variant="outline" size="sm">
            <Download className="h-4 w-4 mr-2" />
            Export
          </Button>
          <Button variant="outline" size="sm">
            <RefreshCw className="h-4 w-4 mr-2" />
            Refresh
          </Button>
        </div>
      </div>

      {/* Filters */}
      <div className="flex items-center space-x-4">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
          <Input
            placeholder="Search applications..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
        <Button variant="outline" size="sm">
          <Filter className="h-4 w-4 mr-2" />
          Filter
        </Button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-lg border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Cancelled</p>
              <p className="text-2xl font-bold text-gray-900">
                {cancelledApplications.length}
              </p>
            </div>
            <div className="h-12 w-12 bg-red-100 rounded-lg flex items-center justify-center">
              <span className="text-red-600 font-bold text-lg">C</span>
            </div>
          </div>
        </div>
        <div className="bg-white p-4 rounded-lg border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">This Month</p>
              <p className="text-2xl font-bold text-gray-900">
                {cancelledApplications.filter(app => 
                  new Date(app.cancelledDate).getMonth() === new Date().getMonth()
                ).length}
              </p>
            </div>
            <div className="h-12 w-12 bg-orange-100 rounded-lg flex items-center justify-center">
              <span className="text-orange-600 font-bold text-lg">M</span>
            </div>
          </div>
        </div>
        <div className="bg-white p-4 rounded-lg border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Amount</p>
              <p className="text-2xl font-bold text-gray-900">
                ${cancelledApplications.reduce((sum, app) => sum + app.loanAmount, 0).toLocaleString()}
              </p>
            </div>
            <div className="h-12 w-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <span className="text-blue-600 font-bold text-lg">$</span>
            </div>
          </div>
        </div>
        <div className="bg-white p-4 rounded-lg border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Avg. Amount</p>
              <p className="text-2xl font-bold text-gray-900">
                ${Math.round(cancelledApplications.reduce((sum, app) => sum + app.loanAmount, 0) / cancelledApplications.length).toLocaleString()}
              </p>
            </div>
            <div className="h-12 w-12 bg-green-100 rounded-lg flex items-center justify-center">
              <span className="text-green-600 font-bold text-lg">A</span>
            </div>
          </div>
        </div>
      </div>

      {/* Data Table */}
      <div className="bg-white rounded-lg border border-gray-200">
        <DataTable
          columns={columns}
          data={filteredApplications}
          searchFields={["memberName", "id", "memberId", "loanType"]}
          searchPlaceholder="Search applications..."
        />
      </div>
    </div>
  );
}