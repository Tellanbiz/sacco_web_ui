"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Plus, Search } from "lucide-react";
import { TopNavigation } from "@/components/top-navigation";
import Link from "next/link";
import { getUserRoles } from "@/lib/services/config/config-get";
import { UserRole } from "@/lib/services/config/models";
import { RolePermissionsDialog, RolesGrid } from "@/components/features/roles";

export default function RolesPage() {
  const router = useRouter();
  const [roles, setRoles] = useState<UserRole[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedRole, setSelectedRole] = useState<UserRole | null>(null);
  const [isPermissionsDialogOpen, setIsPermissionsDialogOpen] = useState(false);

  useEffect(() => {
    const fetchRoles = async () => {
      try {
        const data = await getUserRoles();
        setRoles(data);
      } catch (err) {
        console.error("Failed to fetch roles:", err);
        setError("Failed to load roles. Please try again later.");
      } finally {
        setIsLoading(false);
      }
    };

    fetchRoles();
  }, []);

  const filteredRoles = roles.filter((role) =>
    role.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    role.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleViewPermissions = (role: UserRole) => {
    setSelectedRole(role);
    setIsPermissionsDialogOpen(true);
  };

  const handleEdit = (role: UserRole) => {
    router.push(`/dashboard/settings/roles/${role.id}/edit`);
  };

  const breadcrumbs = [
    { label: "Dashboard", href: "/dashboard" },
    { label: "Settings", href: "/dashboard/settings" },
    { label: "Roles" },
  ];

  const addRoleButton = (
    <Link href="/dashboard/settings/roles/new">
      <Button size="sm">
        <Plus className="mr-2 h-4 w-4" />
        Add Role
      </Button>
    </Link>
  );

  return (
    <div>
      <TopNavigation breadcrumbs={breadcrumbs} actions={addRoleButton} />

      <div className="px-8 p-4 pt-20">
        {error && (
          <div className="mb-4 rounded-md bg-destructive/10 p-4 text-destructive">
            <p>{error}</p>
          </div>
        )}

        <div className="mb-4">
          <div className="relative max-w-md">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search roles..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 bg-white"
            />
          </div>
        </div>

        <RolesGrid
          roles={filteredRoles}
          isLoading={isLoading}
          onViewPermissions={handleViewPermissions}
          onEdit={handleEdit}
        />

        {!isLoading && filteredRoles.length > 0 && (
          <div className="mt-4 text-sm text-muted-foreground">
            Showing {filteredRoles.length} of {roles.length} roles
          </div>
        )}
      </div>

      <RolePermissionsDialog
        open={isPermissionsDialogOpen}
        onOpenChange={setIsPermissionsDialogOpen}
        role={selectedRole}
      />
    </div>
  );
}