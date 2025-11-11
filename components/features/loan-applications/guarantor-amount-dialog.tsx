"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

interface Member {
  id: number;
  full_name: string;
  email: string;
  phone_number: string;
  national_id: string;
  passport_url: string;
  gender: string;
  registration_type: string;
}

interface GuarantorAmountDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  selectedMember: Member | null;
  amount: string;
  onAmountChange: (amount: string) => void;
  onConfirm: () => void;
}

export function GuarantorAmountDialog({
  open,
  onOpenChange,
  selectedMember,
  amount,
  onAmountChange,
  onConfirm,
}: GuarantorAmountDialogProps) {
  const handleCancel = () => {
    onOpenChange(false);
    onAmountChange("");
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Add Guarantor Amount</DialogTitle>
          <DialogDescription>
            Enter the amount that {selectedMember?.full_name} will guarantee for this loan.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="space-y-2">
            <Label htmlFor="guarantor-amount" className="text-sm font-medium">
              Guaranteed Amount (KES) *
            </Label>
            <Input
              id="guarantor-amount"
              type="number"
              placeholder="Enter amount"
              value={amount}
              onChange={(e) => onAmountChange(e.target.value)}
              className="h-11"
              min="1"
              step="0.01"
            />
          </div>
        </div>
        <DialogFooter>
          <Button type="button" variant="outline" onClick={handleCancel}>
            Cancel
          </Button>
          <Button type="button" onClick={onConfirm}>
            Add Guarantor
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
