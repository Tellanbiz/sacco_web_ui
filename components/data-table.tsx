"use client";

import type React from "react";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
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
import { Search, Filter } from "lucide-react";

export interface Column<T> {
  key: keyof T | string;
  header: string;
  render?: (item: T) => React.ReactNode;
  className?: string;
  width?: string;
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
  searchFields: (keyof T)[];
  searchPlaceholder?: string;
  filters?: FilterOption[];
  emptyMessage?: string;
  className?: string;
  onRowClick?: (item: T) => void;
}

export function DataTable<T extends Record<string, any>>({
  data,
  columns,
  searchFields,
  searchPlaceholder = "Search...",
  filters = [],
  emptyMessage = "No data found matching your criteria.",
  className = "",
  onRowClick,
}: DataTableProps<T>) {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterValues, setFilterValues] = useState<Record<string, string>>(
    filters.reduce((acc, filter) => ({ ...acc, [filter.key]: "all" }), {})
  );

  const filteredData = data.filter((item) => {
    // Search filter
    const matchesSearch = searchFields.some((field) => {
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

  const handleFilterChange = (filterKey: string, value: string) => {
    setFilterValues((prev) => ({ ...prev, [filterKey]: value }));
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
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <Input
              placeholder={searchPlaceholder}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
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
                  className={`px-2 py-2 text-xs font-medium text-gray-700 uppercase tracking-wide ${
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
            {filteredData.map((item, index) => (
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
                    className={`px-2 py-2 text-xs text-gray-900 ${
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
            ))}
          </TableBody>
        </Table>
      </div>

      {filteredData.length === 0 && (
        <div className="text-center py-12 text-gray-500 text-sm">
          {emptyMessage}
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
