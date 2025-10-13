"use client";

import type React from "react";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Save, User, Mail, Upload, ImageIcon } from "lucide-react";
import { TopNavigation } from "@/components/top-navigation";
import Link from "next/link";
import { createMemberAction } from "@/lib/services/members/actions";
import { CreateMemberParams } from "@/lib/services/members/data";
import { useRouter } from "next/navigation";

export default function NewMemberPage() {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    firstName: "",
    middleName: "",
    lastName: "",
    email: "",
    phone: "",
    idNumber: "",
    dateOfBirth: "",
    gender: "",
  });

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const memberData: CreateMemberParams = {
        passport_url: "none", // Default value as requested
        first_name: formData.firstName,
        middle_name: formData.middleName,
        last_name: formData.lastName,
        national_id: formData.idNumber,
        gender: formData.gender,
        phone_number: formData.phone,
        email: formData.email,
      };

      const success = await createMemberAction(memberData);

      if (success) {
        router.push("/members");
      } else {
        console.error("Failed to create member");
      }
    } catch (error) {
      console.error("Error creating member:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const breadcrumbs = [
    { label: "Dashboard", href: "/dashboard" },
    { label: "Members", href: "/members" },
    { label: "Add New Member" },
  ];

  const actions = (
    <div className="flex items-center space-x-3">
      <Link href="/members">
        <Button variant="outline" size="sm">
          Cancel
        </Button>
      </Link>
      <Button
        type="submit"
        form="member-form"
        size="sm"
        disabled={isSubmitting}
      >
        <Save className="mr-2 h-4 w-4" />
        {isSubmitting ? "Saving..." : "Save Member"}
      </Button>
    </div>
  );

  return (
    <div>
      <TopNavigation breadcrumbs={breadcrumbs} actions={actions} />

      <div className="max-w-4xl mx-auto p-6 pt-20">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900">Add New Member</h1>
          <p className="text-gray-600 mt-1">
            Register a new member to your SACCO
          </p>
        </div>

        <form id="member-form" onSubmit={handleSubmit} className="space-y-6">
          {/* Document Upload Section - Temporarily Hidden */}
          {/* 
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <ImageIcon className="mr-2 h-5 w-5" />
                Document Upload
              </CardTitle>
              <p className="text-sm text-gray-600 mt-2">
                Upload clear, high-quality images of required documents. Ensure all text is readable and photos are
                well-lit.
              </p>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-6 md:grid-cols-3">
                <div className="space-y-2">
                  <Label htmlFor="passportPhoto">Passport Photo *</Label>
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center hover:border-gray-400 transition-colors">
                    <input
                      id="passportPhoto"
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleFileChange("passportPhoto", e.target.files?.[0] || null)}
                      className="hidden"
                      required
                    />
                    <label htmlFor="passportPhoto" className="cursor-pointer">
                      <Upload className="mx-auto h-8 w-8 text-gray-400 mb-2" />
                      <p className="text-sm text-gray-600">
                        {formData.passportPhoto ? formData.passportPhoto.name : "Click to upload passport photo"}
                      </p>
                    </label>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="idFrontPhoto">ID Front *</Label>
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center hover:border-gray-400 transition-colors">
                    <input
                      id="idFrontPhoto"
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleFileChange("idFrontPhoto", e.target.files?.[0] || null)}
                      className="hidden"
                      required
                    />
                    <label htmlFor="idFrontPhoto" className="cursor-pointer">
                      <Upload className="mx-auto h-8 w-8 text-gray-400 mb-2" />
                      <p className="text-sm text-gray-600">
                        {formData.idFrontPhoto ? formData.idFrontPhoto.name : "Click to upload ID front"}
                      </p>
                    </label>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="idBackPhoto">ID Back *</Label>
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center hover:border-gray-400 transition-colors">
                    <input
                      id="idBackPhoto"
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleFileChange("idBackPhoto", e.target.files?.[0] || null)}
                      className="hidden"
                      required
                    />
                    <label htmlFor="idBackPhoto" className="cursor-pointer">
                      <Upload className="mx-auto h-8 w-8 text-gray-400 mb-2" />
                      <p className="text-sm text-gray-600">
                        {formData.idBackPhoto ? formData.idBackPhoto.name : "Click to upload ID back"}
                      </p>
                    </label>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
          */}

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <User className="mr-2 h-5 w-5" />
                Personal Information
              </CardTitle>
              <p className="text-sm text-gray-600 mt-2">
                Enter the member's full legal name as it appears on their ID
                document. ID number must match the uploaded ID photos.
              </p>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-3">
                <div className="space-y-2">
                  <Label htmlFor="firstName">First Name *</Label>
                  <Input
                    id="firstName"
                    value={formData.firstName}
                    onChange={(e) =>
                      handleInputChange("firstName", e.target.value)
                    }
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="middleName">Middle Name</Label>
                  <Input
                    id="middleName"
                    value={formData.middleName}
                    onChange={(e) =>
                      handleInputChange("middleName", e.target.value)
                    }
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="lastName">Last Name *</Label>
                  <Input
                    id="lastName"
                    value={formData.lastName}
                    onChange={(e) =>
                      handleInputChange("lastName", e.target.value)
                    }
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="idNumber">ID Number *</Label>
                <Input
                  id="idNumber"
                  value={formData.idNumber}
                  onChange={(e) =>
                    handleInputChange("idNumber", e.target.value)
                  }
                  required
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="dateOfBirth">Date of Birth *</Label>
                  <Input
                    id="dateOfBirth"
                    type="date"
                    value={formData.dateOfBirth}
                    onChange={(e) =>
                      handleInputChange("dateOfBirth", e.target.value)
                    }
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="gender">Gender *</Label>
                  <Select
                    value={formData.gender}
                    onValueChange={(value) =>
                      handleInputChange("gender", value)
                    }
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select gender" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="male">Male</SelectItem>
                      <SelectItem value="female">Female</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Mail className="mr-2 h-5 w-5" />
                Contact Information
              </CardTitle>
              <p className="text-sm text-gray-600 mt-2">
                Provide valid contact details for member communication. Email
                will be used for account notifications and phone for SMS alerts.
              </p>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email Address *</Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleInputChange("email", e.target.value)}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone">Phone Number *</Label>
                <Input
                  id="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => handleInputChange("phone", e.target.value)}
                  placeholder="+254 712 345 678"
                  required
                />
              </div>
            </CardContent>
          </Card>
        </form>
      </div>
    </div>
  );
}
