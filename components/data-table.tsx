"use client";

import React from "react";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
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
import { Search, Filter, ChevronLeft, ChevronRight, Download } from "lucide-react";
import { exportTableToPDF } from "@/lib/shared/utils";

export interface Column<T> {
  key: keyof T | string;
  header: string;
  render?: (item: T) => React.ReactNode;
  className?: string;
  width?: string;
  exportValue?: (item: T) => string | number;
}

export interface FilterOption {
  key: string;
  label: string;
  options: { value: string; label: string }[];
  placeholder?: string;
}

interface DataTableProps<T> {
  data: T[];
  columns: Column<T>[];
  searchFields?: (keyof T)[];
  searchPlaceholder?: string;
  filters?: FilterOption[];
  emptyMessage?: string;
  className?: string;
  onRowClick?: (item: T) => void;
  onFilterChange?: (key: string, value: string) => void;
  loading?: boolean;
  itemsPerPage?: number;
  exportFilename?: string;
  exportTitle?: string;
}

export function DataTable<T extends Record<string, any>>({
  data,
  columns,
  searchFields = [],
  searchPlaceholder = "Search...",
  filters = [],
  emptyMessage = "No data found matching your criteria.",
  className = "",
  onRowClick,
  onFilterChange,
  loading = false,
  itemsPerPage = 10,
  exportFilename = "export.pdf",
  exportTitle,
}: DataTableProps<T>) {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterValues, setFilterValues] = useState<Record<string, string>>(
    filters.reduce((acc, filter) => ({ ...acc, [filter.key]: "all" }), {})
  );
  const [currentPage, setCurrentPage] = useState(1);

  const filteredData = data.filter((item) => {
    // Search filter
    const matchesSearch = !searchTerm || searchFields.length === 0 || searchFields.some((field) => {
      const value = item[field];
      return (
        value &&
        value.toString().toLowerCase().includes(searchTerm.toLowerCase())
      );
    });

    // Custom filters
    const matchesFilters = filters.every((filter) => {
      const filterValue = filterValues[filter.key];
      if (filterValue === "all") return true;

      const itemValue = item[filter.key];
      if (typeof itemValue === "string") {
        return (
          itemValue.toLowerCase().replace(/\s+/g, "") ===
          filterValue.toLowerCase()
        );
      }
      return itemValue === filterValue;
    });

    return matchesSearch && matchesFilters;
  });

  // Pagination logic
  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const paginatedData = filteredData.slice(startIndex, endIndex);

  // Reset to first page when filters change
  React.useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, filterValues]);

  const handleFilterChange = (filterKey: string, value: string) => {
    setFilterValues((prev) => ({ ...prev, [filterKey]: value }));
    onFilterChange?.(filterKey, value);
  };

  const handleExportPDF = () => {
    const headers = columns.map(col => col.header);
    const exportData = filteredData.map(item =>
      columns.map(col => {
        if (col.exportValue) {
          return col.exportValue(item);
        }
        if (col.render) {
          // For columns with custom render, try to extract text content
          const rendered = col.render(item);
          if (typeof rendered === 'string') return rendered;
          if (typeof rendered === 'number') return rendered.toString();
          // For complex renders, fall back to raw value
          return item[col.key as keyof T]?.toString() || '';
        }
        return item[col.key as keyof T]?.toString() || '';
      })
    );

    exportTableToPDF(headers, exportData, exportFilename, exportTitle);
  };

  const renderCellContent = (item: T, column: Column<T>) => {
    if (column.render) {
      return column.render(item);
    }

    const value = item[column.key as keyof T];
    return value?.toString() || "";
  };

  return (
    <div className={className}>
      {/* Search and Filters */}
      <div className="mb-4">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex gap-2 space-x-4">
           
            {/* <div className="relative flex-1 min-w-[300px]">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                placeholder={searchPlaceholder}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div> */}

            <Button
              variant="outline"
              size="sm"
              onClick={handleExportPDF}
              className="flex items-center gap-2"
            >
              <Download className="h-4 w-4" />
              Export PDF
            </Button>
          </div>
          {filters.length > 0 && (
            <div className="flex gap-2 flex-wrap">
              {filters.map((filter) => (
                <Select
                  key={filter.key}
                  value={filterValues[filter.key]}
                  onValueChange={(value) =>
                    handleFilterChange(filter.key, value)
                  }
                >
                  <SelectTrigger className="w-[140px]">
                    <Filter className="h-4 w-4 mr-2" />
                    <SelectValue
                      placeholder={filter.placeholder || filter.label}
                    />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All {filter.label}</SelectItem>
                    {filter.options.map((option) => (
                      <SelectItem key={option.value} value={option.value}>
                        {option.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-lg border border-gray-200 ">
        <Table>
          <TableHeader>
            <TableRow className="bg-white hover:bg-white">
              {columns.map((column, index) => (
                <TableHead
                  key={index}
                  className={`px-3 py-3 text-sm font-medium text-gray-700 uppercase tracking-wide ${
                    column.className || ""
                  }`}
                  style={{ width: column.width }}
                >
                  {column.header}
                </TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {loading ? (
              <TableRow>
                <TableCell colSpan={columns.length} className="text-center py-8">
                  <div className="flex items-center justify-center">
                    <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-gray-900"></div>
                    <span className="ml-2 text-sm text-gray-600">Loading...</span>
                  </div>
                </TableCell>
              </TableRow>
            ) : (
              paginatedData.map((item, index) => (
              <TableRow
                key={index}
                className={`hover:bg-gray-50 ${
                  onRowClick ? "cursor-pointer" : ""
                }`}
                onClick={() => onRowClick?.(item)}
              >
                {columns.map((column, colIndex) => (
                  <TableCell
                    key={colIndex}
                    className={`px-3 py-3 text-sm text-gray-900 ${
                      column.className || ""
                    }`}
                    style={{ width: column.width }}
                  >
                    <div className="truncate">
                      {renderCellContent(item, column)}
                    </div>
                  </TableCell>
                ))}
              </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      {filteredData.length === 0 && !loading && (
        <div className="text-center py-12 text-gray-500 text-sm">
          {emptyMessage}
        </div>
      )}

      {/* Pagination */}
      {filteredData.length > 0 && (
        <div className="flex items-center justify-between px-4 py-3 bg-white border-t border-gray-200">
          <div className="flex items-center text-sm text-gray-700">
            <span>
              Showing {startIndex + 1} to {Math.min(endIndex, filteredData.length)} of{" "}
              {filteredData.length} results
            </span>
          </div>
          
          <div className="flex items-center space-x-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
              disabled={currentPage === 1}
              className="h-8 w-8 p-0"
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            
            <div className="flex items-center space-x-1">
              {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                let pageNum;
                if (totalPages <= 5) {
                  pageNum = i + 1;
                } else if (currentPage <= 3) {
                  pageNum = i + 1;
                } else if (currentPage >= totalPages - 2) {
                  pageNum = totalPages - 4 + i;
                } else {
                  pageNum = currentPage - 2 + i;
                }
                
                return (
                  <Button
                    key={pageNum}
                    variant={currentPage === pageNum ? "default" : "outline"}
                    size="sm"
                    onClick={() => setCurrentPage(pageNum)}
                    className="h-8 w-8 p-0"
                  >
                    {pageNum}
                  </Button>
                );
              })}
            </div>
            
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
              disabled={currentPage === totalPages}
              className="h-8 w-8 p-0"
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}

// Utility function for status badges
export const createStatusBadge = (
  status: string,
  variants: Record<string, string>
) => {
  const variant = variants[status.toLowerCase()] || "secondary";
  return <Badge className={variant}>{status}</Badge>;
};

// Utility function for currency formatting
export const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat("en-KE", {
    style: "currency",
    currency: "KES",
    minimumFractionDigits: 0,
  }).format(amount);
};

// Utility function for date formatting
export const formatDate = (dateString: string) => {
  return new Date(dateString).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
};
