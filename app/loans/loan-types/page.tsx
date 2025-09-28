"use client";

import type React from "react";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { DataTable } from "@/components/data-table";
import { TopNavigation } from "@/components/top-navigation";
import { Plus, Edit, Trash2, Banknote, Calendar } from "lucide-react";
import { toast } from "@/hooks/use-toast";
import { getLoanTypesAction } from "@/lib/services/loans/actions";
import { LoanType } from "@/lib/services/loans/data";

export default function LoanTypesPage() {
  const [loanTypes, setLoanTypes] = useState<LoanType[]>([]);
  const [loading, setLoading] = useState(true);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    default_interest_rate: "",
    max_term_months: "",
  });

  useEffect(() => {
    const fetchLoanTypes = async () => {
      try {
        const data = await getLoanTypesAction();
        setLoanTypes(data);
      } catch (error) {
        console.error("Failed to fetch loan types:", error);
        toast({
          title: "Error",
          description: "Failed to load loan types",
          variant: "destructive",
        });
      } finally {
        setLoading(false);
      }
    };
    fetchLoanTypes();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Basic validation
    if (!formData.name.trim()) {
      toast({
        title: "Error",
        description: "Loan type name is required",
        variant: "destructive",
      });
      return;
    }

    if (
      !formData.default_interest_rate ||
      Number.parseFloat(formData.default_interest_rate) < 0
    ) {
      toast({
        title: "Error",
        description: "Please enter a valid interest rate",
        variant: "destructive",
      });
      return;
    }

    if (
      !formData.max_term_months ||
      Number.parseInt(formData.max_term_months) <= 0
    ) {
      toast({
        title: "Error",
        description: "Please enter a valid maximum term in months",
        variant: "destructive",
      });
      return;
    }

    // Create new loan type
    const newLoanType: LoanType = {
      id: Math.max(...loanTypes.map((lt) => lt.id)) + 1,
      name: formData.name.trim(),
      description: formData.description.trim() || null,
      default_interest_rate: Number.parseFloat(formData.default_interest_rate),
      max_term_months: Number.parseInt(formData.max_term_months),
      created_at: new Date().toISOString(),
    };

    setLoanTypes([...loanTypes, newLoanType]);
    setFormData({
      name: "",
      description: "",
      default_interest_rate: "",
      max_term_months: "",
    });
    setIsAddDialogOpen(false);

    toast({
      title: "Success",
      description: "Loan type created successfully",
    });
  };

  const columns = [
    {
      key: "name" as keyof LoanType,
      header: "Loan Type",
      render: (loanType: LoanType) => (
        <div>
          <div className="font-medium text-sm">{loanType.name}</div>
          {loanType.description && (
            <div className="text-xs text-muted-foreground mt-1 line-clamp-2">
              {loanType.description}
            </div>
          )}
        </div>
      ),
    },
    {
      key: "default_interest_rate" as keyof LoanType,
      header: "Interest Rate",
      render: (loanType: LoanType) => (
        <div className="flex items-center gap-1">
          <Banknote className="h-3 w-3 text-muted-foreground" />
          <span className="text-sm font-medium">
            {loanType.default_interest_rate}%
          </span>
        </div>
      ),
    },
    {
      key: "max_term_months" as keyof LoanType,
      header: "Max Term",
      render: (loanType: LoanType) => (
        <div className="flex items-center gap-1">
          <Calendar className="h-3 w-3 text-muted-foreground" />
          <span className="text-sm">
            {loanType.max_term_months}{" "}
            {loanType.max_term_months === 1 ? "month" : "months"}
          </span>
        </div>
      ),
    },
    {
      key: "created_at" as keyof LoanType,
      header: "Created",
      render: (loanType: LoanType) => (
        <span className="text-sm text-muted-foreground">
          {new Date(loanType.created_at).toLocaleDateString()}
        </span>
      ),
    },
    {
      key: "actions" as keyof LoanType,
      header: "Actions",
      render: (loanType: LoanType) => (
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
            <Edit className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            className="h-8 w-8 p-0 text-destructive hover:text-destructive"
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      ),
    },
  ];

  const breadcrumbs = [
    { label: "Loans", href: "/loans" },
    { label: "Loan Types", href: "/loans/loan-types" },
  ];

  const addLoanTypeButton = (
    <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
      <DialogTrigger asChild>
        <Button className="gap-2">
          <Plus className="h-4 w-4" />
          Add Loan Type
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[500px]">
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle>Add New Loan Type</DialogTitle>
            <DialogDescription>
              Create a new loan type with specific terms and conditions.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="name">Loan Type Name *</Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                placeholder="e.g., Personal Loan, Business Loan"
                required
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                value={formData.description}
                onChange={(e) =>
                  setFormData({ ...formData, description: e.target.value })
                }
                placeholder="Brief description of this loan type..."
                rows={3}
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="interest_rate">
                  Default Interest Rate (%) *
                </Label>
                <Input
                  id="interest_rate"
                  type="number"
                  step="0.01"
                  min="0"
                  max="100"
                  value={formData.default_interest_rate}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      default_interest_rate: e.target.value,
                    })
                  }
                  placeholder="12.50"
                  required
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="max_term">Max Term (Months) *</Label>
                <Input
                  id="max_term"
                  type="number"
                  min="1"
                  value={formData.max_term_months}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      max_term_months: e.target.value,
                    })
                  }
                  placeholder="36"
                  required
                />
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => setIsAddDialogOpen(false)}
            >
              Cancel
            </Button>
            <Button type="submit">Create Loan Type</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );

  return (
    <div className="min-h-screen bg-background">
      <TopNavigation
        title="Loan Types"
        breadcrumbs={breadcrumbs}
        actions={addLoanTypeButton}
      />

      <div className="max-w-7xl mx-auto p-6 pt-20">
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-semibold text-foreground">
                Loan Types
              </h1>
              <p className="text-sm text-muted-foreground mt-1">
                Manage different types of loans offered by your SACCO
              </p>
            </div>
            <Badge variant="secondary" className="text-xs">
              {loanTypes.length} {loanTypes.length === 1 ? "Type" : "Types"}
            </Badge>
          </div>

          <DataTable
            data={loanTypes}
            columns={columns}
            searchFields={["name", "description"]}
            placeholder="Search loan types..."
          />
        </div>
      </div>
    </div>
  );
}
