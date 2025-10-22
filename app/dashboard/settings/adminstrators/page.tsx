"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Plus, Search, ChevronLeft, ChevronRight } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { TopNavigation } from "@/components/top-navigation";
import { getAccounts, getUserRoles } from "@/lib/services/config/config-get";
import { User } from "@/lib/services/auth/data";
import { UserRole } from "@/lib/services/config/models";
import {
  AdministratorSidebar,
  AdministratorsTable,
  AssignRoleSidebar,
} from "@/components/features/adminstrators";

export default function AdministratorsPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [roles, setRoles] = useState<UserRole[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterBy, setFilterBy] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  
  // Sidebar states
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [sidebarMode, setSidebarMode] = useState<'create' | 'edit'>('create');
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [isAssignRoleSidebarOpen, setIsAssignRoleSidebarOpen] = useState(false);
  const [selectedUserForRole, setSelectedUserForRole] = useState<User | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [usersData, rolesData] = await Promise.all([
          getAccounts(),
          getUserRoles(),
        ]);
        setUsers(usersData);
        setRoles(rolesData);
      } catch (err) {
        console.error("Failed to fetch data:", err);
        setError("Failed to load administrators. Please try again later.");
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, []);

  // Reset to page 1 when search term or filter changes
  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, filterBy]);

  const filteredUsers = users.filter((user) => {
    const matchesSearch =
      user.full_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.role.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (user.phone_number && user.phone_number.toLowerCase().includes(searchTerm.toLowerCase()));

    const matchesFilter =
      filterBy === "all" ||
      (filterBy === "name" &&
        user.full_name.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (filterBy === "email" &&
        user.email.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (filterBy === "role" &&
        user.role.toLowerCase().includes(searchTerm.toLowerCase()));

    return matchesSearch && matchesFilter;
  });

  // Pagination calculations
  const totalItems = filteredUsers.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const paginatedUsers = filteredUsers.slice(startIndex, endIndex);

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

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  const handleCreateSuccess = async () => {
    try {
      const usersData = await getAccounts();
      setUsers(usersData);
    } catch (err) {
      console.error("Failed to refresh users:", err);
      setError("Failed to refresh administrators list.");
    }
  };

  const handleEditSuccess = async () => {
    try {
      const usersData = await getAccounts();
      setUsers(usersData);
    } catch (err) {
      console.error("Failed to refresh users:", err);
      setError("Failed to refresh administrators list.");
    }
  };

  const handleAssignRole = (user: User) => {
    setSelectedUserForRole(user);
    setIsAssignRoleSidebarOpen(true);
  };

  const handleEdit = (user: User) => {
    setSelectedUser(user);
    setSidebarMode('edit');
    setIsSidebarOpen(true);
  };

  const breadcrumbs = [
    { label: "Dashboard", href: "/dashboard" },
    { label: "Settings", href: "/dashboard/settings" },
    { label: "Administrators" },
  ];
  const addAdminButton = (
    <Button size="sm" onClick={() => { setSidebarMode('create'); setIsSidebarOpen(true); }}>
      <Plus className="mr-2 h-4 w-4" />
      Add Administrator
    </Button>
  );

  return (
    <div>
      <TopNavigation 
        breadcrumbs={breadcrumbs} 
        actions={[addAdminButton]} 
      />

      <div className="px-8 p-4 pt-20">
        {error && (
          <div className="mb-4 rounded-md bg-destructive/10 p-4 text-destructive">
            <p>{error}</p>
          </div>
        )}

        <div className="mb-4 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-2xl">
            <div className="relative">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search administrators..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 bg-white"
              />
            </div>

            <Select value={filterBy} onValueChange={setFilterBy}>
              <SelectTrigger>
                <SelectValue placeholder="Filter by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Fields</SelectItem>
                <SelectItem value="name">Name</SelectItem>
                <SelectItem value="email">Email</SelectItem>
                <SelectItem value="role">Role</SelectItem>
              </SelectContent>
            </Select>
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
                  <SelectItem value="5">5</SelectItem>
                  <SelectItem value="10">10</SelectItem>
                  <SelectItem value="20">20</SelectItem>
                  <SelectItem value="50">50</SelectItem>
                  <SelectItem value="100">100</SelectItem>
                </SelectContent>
              </Select>
              <span className="text-sm text-muted-foreground">entries</span>
            </div>

            <div className="text-sm text-muted-foreground">
              Showing {totalItems > 0 ? startIndex + 1 : 0} to{" "}
              {Math.min(endIndex, totalItems)} of {totalItems} administrators
            </div>
          </div>
        </div>

        <AdministratorsTable
          users={paginatedUsers}
          isLoading={isLoading}
          onEdit={handleEdit}
          onAssignRole={handleAssignRole}
        />

        {/* Pagination Controls */}
        {!isLoading && totalItems > 0 && (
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

      <AdministratorSidebar
        open={isSidebarOpen}
        onOpenChange={setIsSidebarOpen}
        onSuccess={handleCreateSuccess}
        user={selectedUser}
        mode={sidebarMode}
      />

      <AssignRoleSidebar
        open={isAssignRoleSidebarOpen}
        onOpenChange={setIsAssignRoleSidebarOpen}
        users={users}
        roles={roles}
        onSuccess={handleCreateSuccess}
        selectedUser={selectedUserForRole!}
      />
    </div>
  );
}