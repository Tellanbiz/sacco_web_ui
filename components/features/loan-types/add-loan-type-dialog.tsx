"use client";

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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Plus } from "lucide-react";
import { toast } from "@/hooks/use-toast";
import { submitLoanType } from "@/lib/services/loans/post";
import { CreateLoanType, LoanType } from "@/lib/services/loans/data";

interface AddLoanTypeDialogProps {
  onLoanTypeSubmitted?: () => void;
  loanTypeToEdit?: LoanType | null;
}

interface LoanTypeFormData {
  name: string;
  description: string;
  default_interest_rate: string;
  max_term_months: string;
  interest_cycle: "monthly" | "yearly";
}

export function AddLoanTypeDialog({
  onLoanTypeSubmitted,
  loanTypeToEdit,
}: AddLoanTypeDialogProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState<LoanTypeFormData>({
    name: "",
    description: "",
    default_interest_rate: "",
    max_term_months: "",
    interest_cycle: "yearly",
  });

  const isEditing = !!loanTypeToEdit;

  useEffect(() => {
    if (loanTypeToEdit) {
      setFormData({
        name: loanTypeToEdit.name,
        description: loanTypeToEdit.description || "",
        default_interest_rate: loanTypeToEdit.default_interest_rate.toString(),
        max_term_months: loanTypeToEdit.max_term_months.toString(),
        interest_cycle: loanTypeToEdit.interest_cycle || "yearly",
      });
      setIsOpen(true);
    } else {
      setFormData({
        name: "",
        description: "",
        default_interest_rate: "",
        max_term_months: "",
        interest_cycle: "yearly",
      });
    }
  }, [loanTypeToEdit]);

  const handleSubmit = async (e: React.FormEvent) => {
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

    setIsSubmitting(true);

    try {
      const loanTypeData: CreateLoanType = {
        id: loanTypeToEdit?.id || 0,
        name: formData.name.trim(),
        description: formData.description.trim() || null,
        default_interest_rate: Number.parseFloat(
          formData.default_interest_rate
        ),
        max_term_months: Number.parseInt(formData.max_term_months),
        interest_cycle: formData.interest_cycle,
      };

      const success = await submitLoanType(loanTypeData);

      if (success) {
        toast({
          title: "Success",
          description: `Loan type ${
            isEditing ? "updated" : "created"
          } successfully`,
        });
        setFormData({
          name: "",
          description: "",
          default_interest_rate: "",
          max_term_months: "",
          interest_cycle: "yearly",
        });
        setIsOpen(false);
        onLoanTypeSubmitted?.();
      } else {
        toast({
          title: "Error",
          description: `Failed to ${isEditing ? "update" : "create"} loan type`,
          variant: "destructive",
        });
      }
    } catch (error) {
      console.error("Error submitting loan type:", error);
      toast({
        title: "Error",
        description: `An error occurred while ${
          isEditing ? "updating" : "creating"
        } the loan type`,
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      {!isEditing && (
        <DialogTrigger asChild>
          <Button className="gap-2">
            <Plus className="h-4 w-4" />
            Add Loan Type
          </Button>
        </DialogTrigger>
      )}
      <DialogContent className="sm:max-w-[500px]">
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle>
              {isEditing ? "Edit Loan Type" : "Add New Loan Type"}
            </DialogTitle>
            <DialogDescription>
              {isEditing
                ? "Update the loan type details below."
                : "Create a new loan type with specific terms and conditions."}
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
                disabled={isSubmitting}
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
                disabled={isSubmitting}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="interest_cycle">Interest Cycle *</Label>
              <Select
                value={formData.interest_cycle}
                onValueChange={(value: "monthly" | "yearly") =>
                  setFormData({ ...formData, interest_cycle: value })
                }
                disabled={isSubmitting}
              >
                <SelectTrigger id="interest_cycle">
                  <SelectValue placeholder="Select interest cycle" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="monthly">Monthly</SelectItem>
                  <SelectItem value="yearly">Yearly (Annual)</SelectItem>
                </SelectContent>
              </Select>
              <p className="text-xs text-muted-foreground">
                {formData.interest_cycle === "monthly"
                  ? "Interest is calculated per month"
                  : "Interest is calculated per year (APR)"}
              </p>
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
                  disabled={isSubmitting}
                />
                <p className="text-xs text-muted-foreground">
                  {formData.interest_cycle === "monthly"
                    ? "Rate applied per month"
                    : "Annual Percentage Rate (APR)"}
                </p>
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
                  disabled={isSubmitting}
                />

                <p className="text-xs text-muted-foreground">Maximum term in months</p>
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => setIsOpen(false)}
              disabled={isSubmitting}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting
                ? isEditing
                  ? "Updating..."
                  : "Creating..."
                : isEditing
                ? "Update Loan Type"
                : "Create Loan Type"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
