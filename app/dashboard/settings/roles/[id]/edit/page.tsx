"use client";

import { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { ArrowLeft, Loader2 } from "lucide-react";
import { TopNavigation } from "@/components/top-navigation";
import Link from "next/link";
import { RolePermissionsForm } from "@/components/features/roles";
import { getUserRoles } from "@/lib/services/config/config-get";
import { UserRole } from "@/lib/services/config/models";

export default function EditRolePage() {
  const router = useRouter();
  const params = useParams();
  const roleId = params.id as string;

  const [isLoading, setIsLoading] = useState(true);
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

  useEffect(() => {
    const fetchRole = async () => {
      try {
        const roles = await getUserRoles();
        const role = roles.find((r) => r.id === roleId);

        if (!role) {
          setError("Role not found");
          setIsLoading(false);
          return;
        }

        setFormData({
          name: role.name,
          description: role.description,
        });

        // Set permissions from the role
        setPermissions({
          register_member: role.register_member,
          view_members: role.view_members,
          edit_member: role.edit_member,
          suspend_member: role.suspend_member,
          delete_member: role.delete_member,
          view_member_reports: role.view_member_reports,
          create_loan_applications: role.create_loan_applications,
          view_loan_applications: role.view_loan_applications,
          approve_loan_applications: role.approve_loan_applications,
          disburse_loan_applications: role.disburse_loan_applications,
          manage_loan_repayments: role.manage_loan_repayments,
          waive_interest: role.waive_interest,
          view_loan_reports: role.view_loan_reports,
          create_transactions: role.create_transactions,
          view_transactions: role.view_transactions,
          reverse_transactions: role.reverse_transactions,
          view_savings_accounts: role.view_savings_accounts,
          manage_savings_accounts: role.manage_savings_accounts,
          register_user: role.register_user,
          manage_users: role.manage_users,
          manage_roles: role.manage_roles,
          manage_settings: role.manage_settings,
          view_financial_reports: role.view_financial_reports,
          view_audit_logs: role.view_audit_logs,
        });

        setIsLoading(false);
      } catch (err) {
        console.error("Failed to fetch role:", err);
        setError("Failed to load role. Please try again later.");
        setIsLoading(false);
      }
    };

    fetchRole();
  }, [roleId]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsSubmitting(true);

    try {
      // TODO: Implement role update API call
      // const roleData = { ...formData, ...permissions };
      // await updateRole(roleId, roleData);

      // Simulate API call for now
      await new Promise((resolve) => setTimeout(resolve, 1000));

      console.log("Updating role with data:", { id: roleId, ...formData, ...permissions });

      // Redirect to roles page after successful update
      router.push("/dashboard/settings/roles");
    } catch (err) {
      console.error("Failed to update role:", err);
      setError("Failed to update role. Please try again.");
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
    { label: "Edit Role" },
  ];

  const backButton = (
    <Link href="/dashboard/settings/roles">
      <Button variant="outline" size="sm">
        <ArrowLeft className="mr-2 h-4 w-4" />
        Back to Roles
      </Button>
    </Link>
  );

  if (isLoading) {
    return (
      <div>
        <TopNavigation breadcrumbs={breadcrumbs} />
        <div className="px-8 p-4 pt-20">
          <div className="flex items-center justify-center py-12">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        </div>
      </div>
    );
  }

  if (error && !formData.name) {
    return (
      <div>
        <TopNavigation breadcrumbs={breadcrumbs} />
        <div className="px-8 p-4 pt-20">
          <div className="rounded-md bg-destructive/10 p-4 text-destructive">
            <p>{error}</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      <TopNavigation breadcrumbs={breadcrumbs} />

      {/* Page Header */}
      <div className="border-b bg-white px-8 py-6 mt-16">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">Edit Role</h1>
            <p className="text-muted-foreground mt-1">
              Update the role information and permissions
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
              {isSubmitting ? "Saving..." : "Save Changes"}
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
                  Update the role name and description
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
                  Update the permissions for this role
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
