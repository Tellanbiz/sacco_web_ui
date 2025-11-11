"use client";

import type React from "react";

import { useMemo, useState } from "react";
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
import { Save, User, Mail } from "lucide-react";
import { TopNavigation } from "@/components/top-navigation";
import { createMemberAction } from "@/lib/services/members/actions";
import { CreateMemberParams } from "@/lib/services/members/data";
import { useRouter } from "next/navigation";
import { useToast } from "@/components/ui/use-toast";

export default function NewMemberPage() {
  const router = useRouter();
  const { toast } = useToast();
  const defaultFormState = useMemo(
    () => ({
      firstName: "",
      middleName: "",
      lastName: "",
      email: "",
      phone: "",
      idNumber: "",
      dateOfBirth: "",
      gender: "",
    }),
    []
  );
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState(defaultFormState);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleInputChange = (field: string, value: string) => {
    // Special handling for phone number formatting
    if (field === "phone") {
      const formattedPhone = formatPhoneNumber(value);
      setFormData((prev) => ({ ...prev, [field]: formattedPhone }));
    } else {
      setFormData((prev) => ({ ...prev, [field]: value }));
    }
    
    setErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  };

  const formatPhoneNumber = (input: string): string => {
    // Remove all non-digit characters
    const digits = input.replace(/\D/g, '');
    
    // Handle empty input
    if (digits.length === 0) return '';
    
    // Limit to maximum 12 digits (254 + 9 digits for Kenyan number)
    const limitedDigits = digits.slice(0, 12);
    
    // If input starts with 254, add + prefix
    if (limitedDigits.startsWith('254')) {
      return `+${limitedDigits}`;
    }
    
    // If input starts with 0 and has 9+ digits, convert to +254 format
    if (limitedDigits.startsWith('0') && limitedDigits.length >= 10) {
      return `+254${limitedDigits.slice(1, 10)}`;
    }
    
    // If digits are 9+ and don't start with 0, add +254 prefix
    if (limitedDigits.length >= 9 && !limitedDigits.startsWith('0')) {
      return `+254${limitedDigits.slice(0, 9)}`;
    }
    
    // For shorter inputs, just add +254 prefix if it doesn't already have it
    if (limitedDigits.length > 0 && !input.includes('+254')) {
      return `+254${limitedDigits}`;
    }
    
    // Return input as is if no formatting needed
    return input;
  };

  const validateForm = () => {
    const nextErrors: Record<string, string> = {};

    // First Name validation - Kenyan names typically have 2-20 characters
    if (!formData.firstName.trim()) {
      nextErrors.firstName = "First name is required";
    } else if (!/^[A-Za-z\s'-]{2,20}$/.test(formData.firstName.trim())) {
      nextErrors.firstName = "First name should only contain letters, spaces, hyphens or apostrophes (2-20 characters)";
    }

    // Middle Name validation (optional but if provided, must be valid)
    if (formData.middleName.trim() && !/^[A-Za-z\s'-]{1,20}$/.test(formData.middleName.trim())) {
      nextErrors.middleName = "Middle name should only contain letters, spaces, hyphens or apostrophes (1-20 characters)";
    }

    // Last Name validation - Kenyan names typically have 2-20 characters
    if (!formData.lastName.trim()) {
      nextErrors.lastName = "Last name is required";
    } else if (!/^[A-Za-z\s'-]{2,20}$/.test(formData.lastName.trim())) {
      nextErrors.lastName = "Last name should only contain letters, spaces, hyphens or apostrophes (2-20 characters)";
    }

    // Kenyan ID Number validation - 8 digits, no letters, no special characters
    if (!formData.idNumber.trim()) {
      nextErrors.idNumber = "ID number is required";
    } else if (!/^\d{8}$/.test(formData.idNumber.trim())) {
      nextErrors.idNumber = "Kenyan ID number must be exactly 8 digits";
    } else if (/^(\d)\1{7}$/.test(formData.idNumber.trim())) {
      nextErrors.idNumber = "ID number cannot have all same digits";
    }

    // Date of Birth validation - must be at least 18 years old and not older than 100 years
    if (!formData.dateOfBirth) {
      nextErrors.dateOfBirth = "Date of birth is required";
    } else {
      const birthDate = new Date(formData.dateOfBirth);
      const today = new Date();
      const age = today.getFullYear() - birthDate.getFullYear();
      const monthDiff = today.getMonth() - birthDate.getMonth();
      const dayDiff = today.getDate() - birthDate.getDate();
      const actualAge = monthDiff < 0 || (monthDiff === 0 && dayDiff < 0) ? age - 1 : age;

      if (birthDate > today) {
        nextErrors.dateOfBirth = "Date of birth cannot be in the future";
      } else if (actualAge < 18) {
        nextErrors.dateOfBirth = "Member must be at least 18 years old to register";
      } else if (actualAge > 100) {
        nextErrors.dateOfBirth = "Please enter a valid date of birth (age cannot exceed 100 years)";
      }
    }

    // Gender validation
    if (!formData.gender) {
      nextErrors.gender = "Please select a gender";
    }

    // Email validation - optional but if provided, must be valid
    if (formData.email.trim()) {
      if (!/^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/.test(formData.email.trim())) {
        nextErrors.email = "Please enter a valid email address (e.g., user@domain.com)";
      } else if (formData.email.length > 254) {
        nextErrors.email = "Email address is too long (maximum 254 characters)";
      }
    }

    // Kenyan Phone Number validation - works with +254 format
    if (!formData.phone.trim()) {
      nextErrors.phone = "Phone number is required";
    } else {
      const cleanPhone = formData.phone.replace(/\D/g, '');
      if (!/^254\d{9}$/.test(cleanPhone)) {
        nextErrors.phone = "Please enter a valid Kenyan phone number (e.g., 712345678 or 0712345678)";
      }
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;
    setIsSubmitting(true);

    try {
      const memberData: CreateMemberParams = {
        passport_url: "none", // Default value as requested
        first_name: formData.firstName,
        middle_name: formData.middleName,
        last_name: formData.lastName,
        national_id: formData.idNumber,
        gender: formData.gender,
        phone_number: formData.phone, // Already in correct format
        email: formData.email,
      };

      const success = await createMemberAction(memberData);

      if (success) {
        toast({
          title: "Member created",
          description: "The new member has been registered successfully.",
        });
        setFormData(defaultFormState);
        router.push("/dashboard/members");
      } else {
        toast({
          title: "Unable to create member",
          description: "Please try again in a moment.",
          variant: "destructive",
        });
      }
    } catch (error) {
      toast({
        title: "Something went wrong",
        description: "We were unable to create the member. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const breadcrumbs = [
    { label: "Dashboard", href: "/dashboard" },
    { label: "Members", href: "/members" },
    { label: "Add New Member" },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Top Navigation */}
      <TopNavigation
        breadcrumbs={breadcrumbs}
        actions={<></>}
      />

      {/* Action Bar */}
      <div className="bg-white border-b shadow-sm mt-4 sm:mt-18">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-4 sm:py-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 md:gap-4">
            <div className="min-w-0 flex-1">
              <h1 className="text-lg md:text-xl font-semibold text-gray-900 truncate">
                Register New Member
              </h1>
              <p className="text-xs text-muted-foreground mt-1">
                Fill in the details below to register a new member
              </p>
            </div>
            <div className="flex gap-2 md:gap-3 flex-shrink-0 w-full md:w-auto">
              <Button
                type="submit"
                form="member-form"
                size="sm"
                disabled={isSubmitting}
                className="flex-1 md:flex-none whitespace-nowrap w-full md:w-auto"
              >
                {isSubmitting ? "Registering..." : "Register Member"}
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-6 sm:py-8 pb-16 sm:pb-20">
        <form id="member-form" onSubmit={handleSubmit} className="space-y-6">
          {/* Personal Information */}
          <Card className="shadow-sm">
            <CardHeader>
              <CardTitle className="text-base font-medium">
                Personal Information
              </CardTitle>
              <p className="text-xs text-muted-foreground mt-1.5">
                Enter the member's full legal name and identification details
              </p>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid gap-4 md:grid-cols-3">
                <div className="space-y-2">
                  <Label htmlFor="firstName" className="text-sm font-medium">
                    First Name *
                  </Label>
                  <Input
                    id="firstName"
                    value={formData.firstName}
                    onChange={(e) =>
                      handleInputChange("firstName", e.target.value)
                    }
                    required
                    placeholder="John"
                    autoComplete="given-name"
                    className="h-11"
                    aria-invalid={Boolean(errors.firstName)}
                    aria-describedby={errors.firstName ? "firstName-error" : undefined}
                  />
                  {errors.firstName && (
                    <p id="firstName-error" className="text-sm text-red-500">
                      {errors.firstName}
                    </p>
                  )}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="middleName" className="text-sm font-medium">
                    Middle Name
                  </Label>
                  <Input
                    id="middleName"
                    value={formData.middleName}
                    onChange={(e) =>
                      handleInputChange("middleName", e.target.value)
                    }
                    placeholder="K"
                    autoComplete="additional-name"
                    className="h-11"
                    aria-invalid={Boolean(errors.middleName)}
                    aria-describedby={errors.middleName ? "middleName-error" : undefined}
                  />
                  {errors.middleName && (
                    <p id="middleName-error" className="text-sm text-red-500">
                      {errors.middleName}
                    </p>
                  )}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="lastName" className="text-sm font-medium">
                    Last Name *
                  </Label>
                  <Input
                    id="lastName"
                    value={formData.lastName}
                    onChange={(e) =>
                      handleInputChange("lastName", e.target.value)
                    }
                    required
                    placeholder="Doe"
                    autoComplete="family-name"
                    className="h-11"
                    aria-invalid={Boolean(errors.lastName)}
                    aria-describedby={errors.lastName ? "lastName-error" : undefined}
                  />
                  {errors.lastName && (
                    <p id="lastName-error" className="text-sm text-red-500">
                      {errors.lastName}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-3">
                <div className="space-y-2">
                  <Label htmlFor="idNumber" className="text-sm font-medium">
                    ID Number *
                  </Label>
                  <Input
                    id="idNumber"
                    value={formData.idNumber}
                    onChange={(e) =>
                      handleInputChange("idNumber", e.target.value)
                    }
                    required
                    placeholder="12345678"
                    className="h-11"
                    aria-invalid={Boolean(errors.idNumber)}
                    aria-describedby={errors.idNumber ? "idNumber-error" : undefined}
                  />
                  {errors.idNumber && (
                    <p id="idNumber-error" className="text-sm text-red-500">
                      {errors.idNumber}
                    </p>
                  )}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="dateOfBirth" className="text-sm font-medium">
                    Date of Birth *
                  </Label>
                  <Input
                    id="dateOfBirth"
                    type="date"
                    value={formData.dateOfBirth}
                    onChange={(e) =>
                      handleInputChange("dateOfBirth", e.target.value)
                    }
                    required
                    className="h-11"
                    aria-invalid={Boolean(errors.dateOfBirth)}
                    aria-describedby={errors.dateOfBirth ? "dateOfBirth-error" : undefined}
                  />
                  {errors.dateOfBirth && (
                    <p id="dateOfBirth-error" className="text-sm text-red-500">
                      {errors.dateOfBirth}
                    </p>
                  )}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="gender" className="text-sm font-medium">
                    Gender *
                  </Label>
                  <Select
                    value={formData.gender}
                    onValueChange={(value) =>
                      handleInputChange("gender", value)
                    }
                    required
                  >
                    <SelectTrigger className="h-11">
                      <SelectValue placeholder="Select gender" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="male">Male</SelectItem>
                      <SelectItem value="female">Female</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                  {errors.gender && (
                    <p className="text-sm text-red-500">{errors.gender}</p>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Contact Information */}
          <Card className="shadow-sm">
            <CardHeader>
              <CardTitle className="text-base font-medium">
                Contact Information
              </CardTitle>
              <p className="text-xs text-muted-foreground mt-1.5">
                Provide valid contact details for member communication
              </p>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-sm font-medium">
                    Email Address
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleInputChange("email", e.target.value)}
                    placeholder="john.doe@example.com"
                    autoComplete="email"
                    className="h-11"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? "email-error" : undefined}
                  />
                  {errors.email && (
                    <p id="email-error" className="text-sm text-red-500">
                      {errors.email}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="phone" className="text-sm font-medium">
                    Phone Number *
                  </Label>
                  <Input
                    id="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => handleInputChange("phone", e.target.value)}
                    placeholder="+254712345678"
                    maxLength={13}
                    required
                    autoComplete="tel"
                    className="h-11"
                    aria-invalid={Boolean(errors.phone)}
                    aria-describedby={errors.phone ? "phone-error" : undefined}
                  />
                  {errors.phone && (
                    <p id="phone-error" className="text-sm text-red-500">
                      {errors.phone}
                    </p>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        </form>
      </div>
    </div>
  );
}
