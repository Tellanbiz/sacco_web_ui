"use client";

import { useState, useEffect } from "react";
import {
  Search,
  Filter,
  Plus,
  Download,
  Eye,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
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
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { TopNavigation } from "@/components/top-navigation";
import {
  getMemberAccountsAction,
  getAccountTypesAction,
} from "@/lib/services/accounting/actions";
import { Account, AccountType } from "@/lib/services/accounting/data";

export default function SavingsAccountsPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterBy, setFilterBy] = useState("name");
  const [accounts, setAccounts] = useState<Account[]>([]);
  const [accountTypes, setAccountTypes] = useState<AccountType[]>([]);
  const [loading, setLoading] = useState(true);
  const [groupByType, setGroupByType] = useState(false);
  const [selectedAccountType, setSelectedAccountType] = useState<string>("all");
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [accountsData, accountTypesData] = await Promise.all([
          getMemberAccountsAction(),
          getAccountTypesAction(),
        ]);
        setAccounts(accountsData);
        setAccountTypes(accountTypesData);
      } catch (error) {
        console.error("Failed to fetch data:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  // Reset to page 1 when search term, filter, or account type changes
  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, filterBy, selectedAccountType]);

  // Filter accounts based on search and account type selection
  const filteredAccounts = accounts.filter((account) => {
    const searchValue = searchTerm.toLowerCase();
    let matchesSearch = false;

    switch (filterBy) {
      case "name":
        matchesSearch = account.member.full_name
          .toLowerCase()
          .includes(searchValue);
        break;
      case "account":
        matchesSearch = account.account_id.toString().includes(searchValue);
        break;
      case "member":
        matchesSearch = account.member.id.toString().includes(searchValue);
        break;
      case "status":
        matchesSearch = account.status.toLowerCase().includes(searchValue);
        break;
      default:
        matchesSearch =
          account.member.full_name.toLowerCase().includes(searchValue) ||
          account.account_id.toString().includes(searchValue) ||
          account.member.id.toString().includes(searchValue) ||
          account.status.toLowerCase().includes(searchValue);
    }

    // Filter by account type if not "all"
    const matchesAccountType =
      selectedAccountType === "all" ||
      account.account_type.id.toString() === selectedAccountType;

    return matchesSearch && matchesAccountType;
  });

  // Pagination calculations
  const totalItems = filteredAccounts.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const paginatedAccounts = filteredAccounts.slice(startIndex, endIndex);

  const handlePageChange = (newPage: number) => {
    if (newPage >= 1 && newPage <= totalPages) {
      setCurrentPage(newPage);
    }
  };

  const getPageNumbers = () => {
    const pages: (number | string)[] = [];
    const maxVisible = 5;

    if (totalPages <= maxVisible) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      if (currentPage <= 3) {
        for (let i = 1; i <= 4; i++) {
          pages.push(i);
        }
        pages.push("...");
        pages.push(totalPages);
      } else if (currentPage >= totalPages - 2) {
        pages.push(1);
        pages.push("...");
        for (let i = totalPages - 3; i <= totalPages; i++) {
          pages.push(i);
        }
      } else {
        pages.push(1);
        pages.push("...");
        pages.push(currentPage - 1);
        pages.push(currentPage);
        pages.push(currentPage + 1);
        pages.push("...");
        pages.push(totalPages);
      }
    }

    return pages;
  };

  // Group accounts by type if grouping is enabled
  const groupedAccounts = groupByType
    ? accountTypes.reduce((groups, accountType) => {
        const typeAccounts = paginatedAccounts.filter(
          (account) => account.account_type.id === accountType.id
        );
        if (typeAccounts.length > 0) {
          // Special handling for Share Capital (ID 101)
          const groupName =
            accountType.id === 101 ? "Share Capital" : accountType.label;
          groups[groupName] = typeAccounts;
        }
        return groups;
      }, {} as Record<string, Account[]>)
    : { "All Accounts": paginatedAccounts };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-KE", {
      style: "currency",
      currency: "KES",
    }).format(amount);
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "Active":
        return (
          <Badge className="bg-green-100 text-green-800 hover:bg-green-100">
            Active
          </Badge>
        );
      case "Dormant":
        return (
          <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-100">
            Dormant
          </Badge>
        );
      case "Closed":
        return (
          <Badge className="bg-red-100 text-red-800 hover:bg-red-100">
            Closed
          </Badge>
        );
      default:
        return <Badge variant="secondary">{status}</Badge>;
    }
  };

  const breadcrumbs = [
    { label: "Dashboard", href: "/dashboard" },
    { label: "Savings & Shares", href: "/savings" },
    { label: "Savings Accounts" },
  ];

  const actions = (
    <div className="flex items-center space-x-3">
      <Button variant="outline" size="sm">
        <Download className="w-4 h-4 mr-2" />
        Export
      </Button>
      <Button size="sm">
        <Plus className="w-4 h-4 mr-2" />
        New Account
      </Button>
    </div>
  );

  return (
    <div>
      <TopNavigation breadcrumbs={breadcrumbs} actions={actions} />

      <div className="px-8 p-4 pt-20">
        {/* Search and Filter Section */}
        <div className="mb-4 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search savings accounts..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <div className="flex items-center space-x-2">
              <Select value={filterBy} onValueChange={setFilterBy}>
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Filter by" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="name">Member Name</SelectItem>
                  <SelectItem value="account">Account Number</SelectItem>
                  <SelectItem value="member">Member ID</SelectItem>
                  <SelectItem value="status">Status</SelectItem>
                </SelectContent>
              </Select>

              <Select
                value={selectedAccountType}
                onValueChange={setSelectedAccountType}
              >
                <SelectTrigger className="w-[200px]">
                  <SelectValue placeholder="Select account type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Types</SelectItem>
                  {accountTypes.map((type) => (
                    <SelectItem key={type.id} value={type.id.toString()}>
                      {type.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-sm text-muted-foreground">Show</span>
              <Select
                value={itemsPerPage.toString()}
                onValueChange={(value) => {
                  setItemsPerPage(Number(value));
                  setCurrentPage(1);
                }}
              >
                <SelectTrigger className="w-20">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="10">10</SelectItem>
                  <SelectItem value="15">15</SelectItem>
                  <SelectItem value="25">25</SelectItem>
                  <SelectItem value="50">50</SelectItem>
                  <SelectItem value="100">100</SelectItem>
                </SelectContent>
              </Select>
              <span className="text-sm text-muted-foreground">entries</span>
            </div>

            <div className="text-sm text-muted-foreground">
              Showing {totalItems > 0 ? startIndex + 1 : 0} to{" "}
              {Math.min(endIndex, totalItems)} of {totalItems} accounts
            </div>
          </div>
        </div>

        {/* Savings Accounts Table */}
        <div className="bg-white rounded-lg border">
          {loading ? (
            <div className="p-8 text-center">Loading accounts...</div>
          ) : Object.keys(groupedAccounts).length === 0 ? (
            <div className="p-8 text-center">No accounts found</div>
          ) : (
            Object.entries(groupedAccounts).map(
              ([groupName, groupAccounts]) => (
                <div key={groupName} className="border-b last:border-b-0">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Member</TableHead>
                        <TableHead>Account Number</TableHead>
                        <TableHead>Balance</TableHead>
                        <TableHead>Interest Rate</TableHead>
                        <TableHead>Date Opened</TableHead>
                        <TableHead>Status</TableHead>
                        {!groupByType && <TableHead>Account Type</TableHead>}
                        <TableHead className="text-right">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {groupAccounts.map((account) => (
                        <TableRow key={account.account_id}>
                          <TableCell>
                            <div>
                              <div className="font-semibold">
                                {account.member.full_name}
                              </div>
                              <div className="text-sm text-muted-foreground">
                                ID: {account.member.id}
                              </div>
                            </div>
                          </TableCell>
                          <TableCell className="font-mono text-sm">
                            {account.account_id}
                          </TableCell>
                          <TableCell className="font-semibold">
                            {formatCurrency(account.balance)}
                          </TableCell>
                          <TableCell>
                            {account.account_type.interest_rate}%
                          </TableCell>
                          <TableCell>
                            {new Date(account.opened_at).toLocaleDateString()}
                          </TableCell>
                          <TableCell>
                            {getStatusBadge(account.status)}
                          </TableCell>
                          {!groupByType && (
                            <TableCell>
                              <div className="text-sm text-muted-foreground">
                                {account.account_type.label}
                              </div>
                            </TableCell>
                          )}
                          <TableCell className="text-right">
                            <Button variant="ghost" size="sm">
                              <Eye className="w-4 h-4" />
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              )
            )
          )}
        </div>

        {/* Pagination Controls */}
        {!loading && totalItems > 0 && (
          <div className="mt-4 flex items-center justify-between">
            <div className="text-sm text-muted-foreground">
              Page {currentPage} of {totalPages}
            </div>

            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={currentPage === 1}
              >
                <ChevronLeft className="h-4 w-4 mr-1" />
                Previous
              </Button>

              <div className="hidden sm:flex items-center gap-1">
                {getPageNumbers().map((page, index) => (
                  <div key={index}>
                    {page === "..." ? (
                      <span className="px-3 py-2 text-sm text-muted-foreground">
                        ...
                      </span>
                    ) : (
                      <Button
                        variant={currentPage === page ? "default" : "outline"}
                        size="sm"
                        onClick={() => handlePageChange(page as number)}
                        className="min-w-[40px]"
                      >
                        {page}
                      </Button>
                    )}
                  </div>
                ))}
              </div>

              <Button
                variant="outline"
                size="sm"
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
              >
                Next
                <ChevronRight className="h-4 w-4 ml-1" />
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
