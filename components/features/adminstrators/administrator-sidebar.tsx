"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Loader2, User as UserIcon, X } from "lucide-react";
import { User } from "@/lib/services/auth/data";
import { SubmitAdministratorRequest } from "@/lib/services/config/models";
import { submitAdministrator } from "@/lib/services/config/config-post";
import { toast } from "sonner";

interface AdministratorSidebarProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSuccess: () => void;
  user?: User | null; // For edit mode
  mode: 'create' | 'edit';
}

export function AdministratorSidebar({
  open,
  onOpenChange,
  onSuccess,
  user,
  mode,
}: AdministratorSidebarProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    full_name: "",
    email: "",
    phone_number: "",
    password: "",
  });

  // Reset form when opening for create or when user changes
  useEffect(() => {
    if (open) {
      if (mode === 'edit' && user) {
        setFormData({
          full_name: user.full_name || "",
          email: user.email || "",
          phone_number: user.phone_number || "",
          password: "", // Don't prefill password
        });
      } else {
        setFormData({
          full_name: "",
          email: "",
          phone_number: "",
          password: "",
        });
      }
    }
  }, [open, mode, user]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const submitData: SubmitAdministratorRequest = {
        full_name: formData.full_name,
        email: formData.email,
        phone_number: formData.phone_number,
        password: mode === 'create' ? formData.password : undefined,
      };

      await submitAdministrator(submitData);

      toast.success(
        mode === 'create'
          ? "Administrator created successfully"
          : "Administrator updated successfully"
      );

      onSuccess();
      onOpenChange(false);
    } catch (err) {
      console.error("Failed to submit administrator:", err);
      toast.error(
        mode === 'create'
          ? "Failed to create administrator"
          : "Failed to update administrator"
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const title = mode === 'create' ? 'Create New Administrator' : 'Edit Administrator';
  const description = mode === 'create'
    ? 'Add a new administrator to the system. Fill in all required fields.'
    : 'Update administrator information. Leave password blank to keep current password.';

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
        className={`fixed top-0 right-0 h-full w-full md:w-[800px] bg-white shadow-2xl z-50 transform transition-transform duration-300 ease-in-out ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-4 border-b">
            <div className="flex items-center gap-2">
              <UserIcon className="h-4 w-4 text-muted-foreground" />
              <h2 className="text-base font-medium">{title}</h2>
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

          {/* Form Content */}
          <div className="flex-1 overflow-y-auto">
            <form onSubmit={handleSubmit} className="p-6 space-y-6">
              <div className="space-y-4">
                {/* Full Name Field */}
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-sm font-medium">
                    Full Name <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="name"
                    value={formData.full_name}
                    onChange={(e) =>
                      setFormData({ ...formData, full_name: e.target.value })
                    }
                    placeholder="John Doe"
                    required
                    disabled={isSubmitting}
                    className="px-4 py-2.5"
                  />
                </div>

                {/* Email Field */}
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-sm font-medium">
                    Email <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    placeholder="john@example.com"
                    required
                    disabled={isSubmitting}
                    className="px-4 py-2.5"
                  />
                </div>

                {/* Phone Number Field */}
                <div className="space-y-2">
                  <Label htmlFor="phone" className="text-sm font-medium">
                    Phone Number
                  </Label>
                  <Input
                    id="phone"
                    value={formData.phone_number}
                    onChange={(e) =>
                      setFormData({ ...formData, phone_number: e.target.value })
                    }
                    placeholder="+254700000000"
                    disabled={isSubmitting}
                    className="px-4 py-2.5"
                  />
                </div>

                {/* Password Field - Only for Create */}
                {mode === 'create' && (
                  <div className="space-y-2">
                    <Label htmlFor="password" className="text-sm font-medium">
                      Password <span className="text-red-500">*</span>
                    </Label>
                    <Input
                      id="password"
                      type="password"
                      value={formData.password}
                      onChange={(e) =>
                        setFormData({ ...formData, password: e.target.value })
                      }
                      placeholder="Enter password"
                      required
                      disabled={isSubmitting}
                      className="px-4 py-2.5"
                    />
                  </div>
                )}
              </div>

              {/* Footer */}
              <div className="flex gap-3 pt-6 border-t">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => onOpenChange(false)}
                  disabled={isSubmitting}
                  className="px-4 py-2.5 h-auto flex-1"
                >
                  Cancel
                </Button>
                <Button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="px-4 py-2.5 h-auto flex-1"
                >
                  {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                  {mode === 'create' ? 'Create' : 'Update'}
                </Button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}
