"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { ArrowLeft, Loader2 } from "lucide-react";
import { TopNavigation } from "@/components/top-navigation";
import Link from "next/link";
import { RolePermissionsForm } from "@/components/features/roles";

export default function NewRolePage() {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    description: "",
  });

  const [permissions, setPermissions] = useState<Record<string, boolean>>({
    // Member management
    register_member: false,
    view_members: false,
    edit_member: false,
    suspend_member: false,
    delete_member: false,
    view_member_reports: false,
    // Loan management
    create_loan_applications: false,
    view_loan_applications: false,
    approve_loan_applications: false,
    disburse_loan_applications: false,
    manage_loan_repayments: false,
    waive_interest: false,
    view_loan_reports: false,
    // Transaction management
    create_transactions: false,
    view_transactions: false,
    reverse_transactions: false,
    // Savings
    view_savings_accounts: false,
    manage_savings_accounts: false,
    // User & Role management
    register_user: false,
    manage_users: false,
    manage_roles: false,
    // System & Settings
    manage_settings: false,
    view_financial_reports: false,
    view_audit_logs: false,
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsSubmitting(true);

    try {
      // TODO: Implement role creation API call
      // const roleData = { ...formData, ...permissions };
      // await createRole(roleData);
      
      // Simulate API call for now
      await new Promise((resolve) => setTimeout(resolve, 1000));
      
      console.log("Creating role with data:", { ...formData, ...permissions });
      
      // Redirect to roles page after successful creation
      router.push("/dashboard/settings/roles");
    } catch (err) {
      console.error("Failed to create role:", err);
      setError("Failed to create role. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handlePermissionChange = (key: string, value: boolean) => {
    setPermissions({
      ...permissions,
      [key]: value,
    });
  };

  const breadcrumbs = [
    { label: "Dashboard", href: "/dashboard" },
    { label: "Settings", href: "/dashboard/settings" },
    { label: "Roles", href: "/dashboard/settings/roles" },
    { label: "New Role" },
  ];

  return (
    <div>
      <TopNavigation breadcrumbs={breadcrumbs} />

      {/* Page Header */}
      <div className="border-b bg-white px-8 py-6 mt-16">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">Create New Role</h1>
            <p className="text-muted-foreground mt-1">
              Add a new role to the system with permissions
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/dashboard/settings/roles">
              <Button variant="outline" size="sm">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Roles
              </Button>
            </Link>
            <Button
              size="sm"
              onClick={handleSubmit}
              disabled={isSubmitting || !formData.name || !formData.description}
            >
              {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              {isSubmitting ? "Creating..." : "Create Role"}
            </Button>
          </div>
        </div>
      </div>

      <div className="px-8 py-6">
        <div className="max-w-4xl mx-auto">
          {error && (
            <div className="mb-4 rounded-md bg-destructive/10 p-4 text-destructive">
              <p>{error}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Basic Information</CardTitle>
                <CardDescription>
                  Enter the role name and description
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Role Name *</Label>
                  <Input
                    id="name"
                    name="name"
                    placeholder="e.g., Administrator, Manager, Member"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    disabled={isSubmitting}
                    className="bg-white"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="description">Description *</Label>
                  <Textarea
                    id="description"
                    name="description"
                    placeholder="Describe the role and its responsibilities..."
                    value={formData.description}
                    onChange={handleChange}
                    required
                    disabled={isSubmitting}
                    rows={4}
                    className="bg-white resize-none"
                  />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Permissions</CardTitle>
                <CardDescription>
                  Select the permissions for this role
                </CardDescription>
              </CardHeader>
              <CardContent>
                <RolePermissionsForm
                  permissions={permissions}
                  onPermissionChange={handlePermissionChange}
                  disabled={isSubmitting}
                />
              </CardContent>
            </Card>
          </form>
        </div>
      </div>
    </div>
  );
}