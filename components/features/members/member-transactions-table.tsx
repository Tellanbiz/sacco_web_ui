"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  ChevronLeft,
  ChevronRight,
  ArrowUpRight,
  ArrowDownLeft,
  FileDown,
} from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Transaction } from "@/lib/services/transactions/models";
import { formatCurrency, formatKenyanDate } from "@/lib/shared/utils";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

interface MemberTransactionsTableProps {
  transactions: Transaction[];
  loading?: boolean;
}

export function MemberTransactionsTable({
  transactions,
  loading = false,
}: MemberTransactionsTableProps) {
  const router = useRouter();
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [showExportDialog, setShowExportDialog] = useState(false);
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [searchTerm, setSearchTerm] = useState("");

  // Pagination calculations
  const normalizedSearch = searchTerm.trim().toLowerCase();
  const searchedTransactions = transactions.filter((transaction) => {
    if (!normalizedSearch) return true;

    const searchTarget = [
      transaction.id?.toString() || "",
      transaction.transaction_type,
      transaction.account?.name || "",
      transaction.account?.id?.toString() || "",
      transaction.initiator,
    ]
      .join(" ")
      .toLowerCase();

    return searchTarget.includes(normalizedSearch);
  });

  const totalItems = searchedTransactions.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const paginatedTransactions = searchedTransactions.slice(startIndex, endIndex);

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

  const generateTransactionsReport = () => {
    // Filter transactions by date range
    let exportTransactions = searchedTransactions;

    if (startDate || endDate) {
      exportTransactions = exportTransactions.filter((transaction) => {
        const transactionDate = new Date(transaction.created_at);
        const start = startDate ? new Date(startDate) : null;
        const end = endDate ? new Date(endDate) : null;

        if (start && end) {
          return transactionDate >= start && transactionDate <= end;
        } else if (start) {
          return transactionDate >= start;
        } else if (end) {
          return transactionDate <= end;
        }
        return true;
      });
    }

    // Create CSV content
    const headers = ["Transaction ID", "Date", "Type", "Amount", "Account", "Initiator", "Status"];
    const csvContent = [
      headers.join(","),
      ...exportTransactions.map((transaction) => [
        transaction.id,
        formatKenyanDate(transaction.created_at),
        `"${formatTransactionType(transaction.transaction_type)}"`,
        transaction.amount,
        `"${transaction.account?.name || ''} (ID: ${transaction.account?.id || 'N/A'})"`,
        `"${transaction.initiator}"`,
        transaction.transaction_type.includes("deposit") || transaction.transaction_type.includes("interest") || transaction.transaction_type.includes("loan_disbursement") || transaction.transaction_type.includes("transfer_in") || transaction.transaction_type.includes("dividend") ? "Credit" : "Debit"
      ].join(","))
    ].join("\n");

    // Create and download file
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const link = document.createElement("a");
    const url = URL.createObjectURL(blob);
    link.setAttribute("href", url);
    link.setAttribute("download", `transactions_report_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = "hidden";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setShowExportDialog(false);
    setStartDate("");
    setEndDate("");
  };

  const getTransactionIcon = (
    type:
      | "deposit"
      | "withdrawal"
      | "interest"
      | "fee"
      | "loan_disbursement"
      | "loan_repayment"
      | "transfer_out"
      | "transfer_in"
      | "dividend"
      | "adjustment"
  ) => {
    // Credit transactions (money coming in)
    const creditTypes = [
      "deposit",
      "interest",
      "loan_disbursement",
      "transfer_in",
      "dividend",
    ];

    if (creditTypes.includes(type)) {
      return <ArrowDownLeft className="h-4 w-4 text-green-600" />;
    }
    // Debit transactions (money going out)
    return <ArrowUpRight className="h-4 w-4 text-red-600" />;
  };

  const getTransactionBadge = (
    type:
      | "deposit"
      | "withdrawal"
      | "interest"
      | "fee"
      | "loan_disbursement"
      | "loan_repayment"
      | "transfer_out"
      | "transfer_in"
      | "dividend"
      | "adjustment"
  ) => {
    // Credit transactions (money coming in)
    const creditTypes = [
      "deposit",
      "interest",
      "loan_disbursement",
      "transfer_in",
      "dividend",
    ];

    if (creditTypes.includes(type)) {
      return (
        <Badge variant="default" className="bg-green-600 hover:bg-green-600">
          Credit
        </Badge>
      );
    }
    // Debit transactions (money going out)
    return (
      <Badge variant="destructive" className="hover:bg-red-600">
        Debit
      </Badge>
    );
  };

  const formatTransactionType = (type: string) => {
    if (!type) return "Unknown";
    return type
      .split("_")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-4">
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
                <SelectItem value="5">5</SelectItem>
                <SelectItem value="10">10</SelectItem>
                <SelectItem value="20">20</SelectItem>
                <SelectItem value="50">50</SelectItem>
              </SelectContent>
            </Select>
            <span className="text-sm text-muted-foreground">entries</span>
          </div>
          <div className="w-full sm:w-64">
            <Input
              type="search"
              placeholder="Search transactions..."
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setCurrentPage(1);
              }}
            />
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="text-sm text-muted-foreground">
            Showing {totalItems > 0 ? startIndex + 1 : 0} to{" "}
            {Math.min(endIndex, totalItems)} of {totalItems} transactions
          </div>
          <Dialog open={showExportDialog} onOpenChange={setShowExportDialog}>
            <DialogTrigger asChild>
              <Button
                variant="outline"
                size="sm"
                disabled={totalItems === 0}
              >
                <FileDown className="h-4 w-4 mr-2" />
                Export Report
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Export Transactions Report</DialogTitle>
                <DialogDescription>
                  Select a date range to filter transactions (optional)
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid gap-2">
                  <Label htmlFor="transactions-start-date">Start Date</Label>
                  <Input
                    id="transactions-start-date"
                    type="date"
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="transactions-end-date">End Date</Label>
                  <Input
                    id="transactions-end-date"
                    type="date"
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                  />
                </div>
              </div>
              <DialogFooter>
                <Button
                  variant="outline"
                  onClick={() => {
                    setShowExportDialog(false);
                    setStartDate("");
                    setEndDate("");
                  }}
                >
                  Cancel
                </Button>
                <Button onClick={generateTransactionsReport}>
                  <FileDown className="h-4 w-4 mr-2" />
                  Export
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <div className="bg-white rounded-lg border overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Transaction ID</TableHead>
              <TableHead>Date</TableHead>
              <TableHead>Type</TableHead>
              <TableHead>Amount</TableHead>
              <TableHead>Account</TableHead>
              <TableHead>Initiator</TableHead>
              <TableHead>Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {loading ? (
              <TableRow>
                <TableCell colSpan={7} className="text-center py-8">
                  Loading transactions...
                </TableCell>
              </TableRow>
            ) : transactions.length === 0 ? (
              <TableRow>
                <TableCell colSpan={7} className="text-center py-8">
                  No transactions found
                </TableCell>
              </TableRow>
            ) : (
              paginatedTransactions.map((transaction) => (
                <TableRow
                  key={transaction.id}
                  className="cursor-pointer hover:bg-gray-50"
                  onClick={() =>
                    router.push(`/dashboard/transactions/${transaction.id}`)
                  }
                >
                  <TableCell className="font-medium">
                    {transaction.id}
                  </TableCell>
                  <TableCell className="text-sm">
                    {formatKenyanDate(transaction.created_at)}
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      {getTransactionIcon(transaction.transaction_type)}
                      <span className="font-semibold">
                        {formatTransactionType(transaction.transaction_type)}
                      </span>
                    </div>
                  </TableCell>
                  <TableCell className="font-semibold">
                    {formatCurrency(transaction.amount)}
                  </TableCell>
                  <TableCell>
                    <div>
                      {transaction.account?.name && (
                        <div className="font-medium text-sm">
                          {transaction.account.name}
                        </div>
                      )}
                      <div className="text-xs text-muted-foreground">
                        ID: {transaction.account?.id || "N/A"}
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>{transaction.initiator}</TableCell>
                  <TableCell>
                    {getTransactionBadge(transaction.transaction_type)}
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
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
  );
}
