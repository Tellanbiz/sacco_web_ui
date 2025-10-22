"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Loader2, Shield, X } from "lucide-react";
import { User } from "@/lib/services/auth/data";
import { UserRole, UserRoleParams } from "@/lib/services/config/models";
import { assignRole } from "@/lib/services/config/config-post";
import { toast } from "sonner";

interface AssignRoleSidebarProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  users: User[];
  roles: UserRole[];
  onSuccess: () => void;
  selectedUser: User;
}

export function AssignRoleSidebar({
  open,
  onOpenChange,
  users,
  roles,
  onSuccess,
  selectedUser,
}: AssignRoleSidebarProps) {
  if (!selectedUser) return null;
  const [isSubmitting, setIsSubmitting] = useState(false);

  const assignRoleToUser = async (roleId: string) => {
    setIsSubmitting(true);

    try {      
      const params: UserRoleParams = {
        user_id: selectedUser.id,
        role_id: roleId,
      };

      await assignRole(params);

      toast.success("Role assigned successfully");

      onSuccess();
      onOpenChange(false);
    } catch (err) {
      console.error("Failed to assign role:", err);
      toast.error("Failed to assign role");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      {/* Overlay */}
      {open && (
        <div
          className="fixed inset-0 bg-black/50 z-50 transition-opacity"
          onClick={() => onOpenChange(false)}
        />
      )}

      {/* Sidebar */}
      <div
        className={`fixed top-0 right-0 h-full w-full md:w-[600px] bg-white shadow-2xl z-50 transform transition-transform duration-300 ease-in-out ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-4 border-b">
            <div className="flex items-center gap-2">
              <Shield className="h-4 w-4 text-muted-foreground" />
              <h2 className="text-base font-medium">Assign Role to {selectedUser.full_name}</h2>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onOpenChange(false)}
              className="h-8 w-8 p-0"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>

          {/* Roles List */}
          <div className="flex-1 overflow-auto px-6 py-4">
            {roles.filter(role => role.name !== "Super Administrator" && role.name !== "System Administrator").length === 0 ? (
              <div className="text-center py-12 text-muted-foreground">
                <Shield className="mx-auto h-10 w-10 mb-3 opacity-50" />
                <p className="text-sm">No roles available</p>
              </div>
            ) : (
              <div className="space-y-2">
                {roles.filter(role => role.name !== "Super Administrator" && role.name !== "System Administrator").map((role) => (
                  <div
                    key={role.id}
                    className={`border rounded-lg p-4 hover:bg-muted/50 cursor-pointer transition-colors ${
                      isSubmitting ? "opacity-50 cursor-not-allowed" : ""
                    }`}
                    onClick={() => !isSubmitting && assignRoleToUser(role.id)}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex-1 min-w-0">
                        <h3 className="font-semibold text-base leading-tight truncate">
                          {role.name}
                        </h3>
                        {role.description && (
                          <p className="text-xs text-muted-foreground mt-1 line-clamp-2">
                            {role.description}
                          </p>
                        )}
                      </div>
                      {isSubmitting && <Loader2 className="h-4 w-4 animate-spin flex-shrink-0" />}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
