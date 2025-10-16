"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Edit, Eye } from "lucide-react";
import { UserRole } from "@/lib/services/config/models";

interface RolesGridProps {
  roles: UserRole[];
  isLoading: boolean;
  onViewPermissions: (role: UserRole) => void;
  onEdit: (role: UserRole) => void;
}

export function RolesGrid({
  roles,
  isLoading,
  onViewPermissions,
  onEdit,
}: RolesGridProps) {
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {[1, 2, 3].map((i) => (
          <Card key={i} className="animate-pulse border-2">
            <CardHeader>
              <div className="h-6 bg-gray-200 rounded w-3/4 mb-2"></div>
              <div className="h-4 bg-gray-200 rounded w-full"></div>
            </CardHeader>
          </Card>
        ))}
      </div>
    );
  }

  if (roles.length === 0) {
    return (
      <Card className="border-1">
        <CardContent className="py-12 text-center text-muted-foreground">
          No roles found
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {roles.map((role) => (
        <Card key={role.id} className="border-1 hover:border-primary transition-colors">
          <CardHeader>
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <CardTitle className="text-lg mb-2">{role.name}</CardTitle>
                <CardDescription className="line-clamp-2">
                  {role.description}
                </CardDescription>
              </div>
            </div>
            <div className="flex gap-2 mt-4">
              <Button
                variant="outline"
                size="sm"
                className="flex-1"
                onClick={() => onViewPermissions(role)}
              >
                <Eye className="mr-2 h-4 w-4" />
                View Permissions
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => onEdit(role)}
              >
                <Edit className="h-4 w-4" />
              </Button>
            </div>
          </CardHeader>
        </Card>
      ))}
    </div>
  );
}
