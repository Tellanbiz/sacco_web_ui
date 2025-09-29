"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Eye, CheckCircle, XCircle, Plus } from "lucide-react";
import { TopNavigation } from "@/components/top-navigation";
import {
  DataTable,
  type Column,
  type FilterOption,
  formatCurrency,
} from "@/components/data-table";
import { useRouter } from "next/navigation";
import {
  getLoanApplicationsAction,
  approveLoanAction,
  rejectLoanAction,
} from "@/lib/services/loans/actions";
import { LoanApplication } from "@/lib/services/loans/data";
import { toast } from "@/hooks/use-toast";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

const getStatusBadge = (status: string) => {
  switch (status) {
    case "approved":
      return (
        <Badge className="bg-green-100 text-green-800 hover:bg-green-100">
          Approved
        </Badge>
      );
    case "rejected":
      return (
        <Badge className="bg-red-100 text-red-800 hover:bg-red-100">
          Rejected
        </Badge>
      );
    case "pending":
      return (
        <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-100">
          Pending
        </Badge>
      );
    case "under_review":
      return (
        <Badge className="bg-blue-100 text-blue-800 hover:bg-blue-100">
          Under Review
        </Badge>
      );
    default:
      return <Badge variant="secondary">{status}</Badge>;
  }
};

export default function LoanApplicationsPage() {
  const router = useRouter();
  const [applications, setApplications] = useState<LoanApplication[]>([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState<
    "none" | "pending" | "approved" | "rejected" | "cancelled" | "disbursed"
  >("none");
  const [rejectDialogOpen, setRejectDialogOpen] = useState(false);
  const [selectedApplication, setSelectedApplication] =
    useState<LoanApplication | null>(null);
  const [rejectionReason, setRejectionReason] = useState("");
  const [processing, setProcessing] = useState(false);

  useEffect(() => {
    const fetchApplications = async () => {
      try {
        const data = await getLoanApplicationsAction(statusFilter);
        setApplications(data);
      } catch (error) {
        console.error("Failed to fetch loan applications:", error);
        toast({
          title: "Error",
          description: "Failed to load loan applications",
          variant: "destructive",
        });
      } finally {
        setLoading(false);
      }
    };
    fetchApplications();
  }, [statusFilter]);

  const columns: Column<LoanApplication>[] = [
    { key: "id", header: "ID", className: "font-medium", width: "80px" },
    {
      key: "member",
      header: "Member",
      width: "150px",
      render: (application) => (
        <div>
          <div className="font-medium text-xs">
            {application.member.full_name}
          </div>
          <div className="text-xs text-muted-foreground">
            ID: {application.member.id}
          </div>
        </div>
      ),
    },
    {
      key: "loan_type",
      header: "Type",
      width: "120px",
      render: (application) => application.loan_type.name,
    },
    {
      key: "amount_requested",
      header: "Amount",
      width: "100px",
      render: (application) => (
        <span className="font-medium text-xs">
          {formatCurrency(application.amount_requested)}
        </span>
      ),
    },
    { key: "purpose", header: "Purpose", width: "120px" },
    {
      key: "applied_at",
      header: "Date",
      width: "90px",
      render: (application) =>
        new Date(application.applied_at).toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
        }),
    },
    {
      key: "status",
      header: "Status",
      width: "100px",
      render: (application) => getStatusBadge(application.status),
    },
    {
      key: "actions",
      header: "Actions",
      width: "120px",
      render: (application) => (
        <div className="flex items-center space-x-1">
          <Button
            variant="ghost"
            size="sm"
            className="h-7 w-7 p-0"
            onClick={(e) => {
              e.stopPropagation(); // Prevent row click when clicking action button
              router.push(`/loans/info/${application.id}`);
            }}
          >
            <Eye className="h-3 w-3" />
          </Button>
          {application.status === "pending" && (
            <>
              <Button
                variant="ghost"
                size="sm"
                className="h-7 w-7 p-0 text-green-600 hover:text-green-700"
                onClick={(e) => {
                  e.stopPropagation();
                  handleApprove(application);
                }}
                disabled={processing}
              >
                <CheckCircle className="h-3 w-3" />
              </Button>
              <Button
                variant="ghost"
                size="sm"
                className="h-7 w-7 p-0 text-red-600 hover:text-red-700"
                onClick={(e) => {
                  e.stopPropagation();
                  openRejectDialog(application);
                }}
                disabled={processing}
              >
                <XCircle className="h-3 w-3" />
              </Button>
            </>
          )}
        </div>
      ),
    },
  ];

  const filters: FilterOption[] = [
    {
      key: "status",
      label: "Status",
      placeholder: "Filter by status",
      options: [
        { value: "none", label: "All" },
        { value: "pending", label: "Pending" },
        { value: "approved", label: "Approved" },
        { value: "rejected", label: "Rejected" },
        { value: "cancelled", label: "Cancelled" },
        { value: "disbursed", label: "Disbursed" },
      ],
    },
  ];

  const handleRowClick = (application: LoanApplication) => {
    router.push(`/loans/info/${application.id}`);
  };

  const handleApprove = async (application: LoanApplication) => {
    setProcessing(true);
    try {
      const success = await approveLoanAction(application.id);
      if (success) {
        toast({
          title: "Success",
          description: `Loan application ${application.id} has been approved`,
        });
        // Refresh the applications list
        const data = await getLoanApplicationsAction(statusFilter);
        setApplications(data);
      } else {
        toast({
          title: "Error",
          description: "Failed to approve loan application",
          variant: "destructive",
        });
      }
    } catch (error) {
      console.error("Error approving loan:", error);
      toast({
        title: "Error",
        description: "An error occurred while approving the loan",
        variant: "destructive",
      });
    } finally {
      setProcessing(false);
    }
  };

  const handleReject = async () => {
    if (!selectedApplication || !rejectionReason.trim()) {
      toast({
        title: "Error",
        description: "Please provide a reason for rejection",
        variant: "destructive",
      });
      return;
    }

    setProcessing(true);
    try {
      const success = await rejectLoanAction(
        selectedApplication.id,
        rejectionReason
      );
      if (success) {
        toast({
          title: "Success",
          description: `Loan application ${selectedApplication.id} has been rejected`,
        });
        // Refresh the applications list
        const data = await getLoanApplicationsAction(statusFilter);
        setApplications(data);
        setRejectDialogOpen(false);
        setRejectionReason("");
        setSelectedApplication(null);
      } else {
        toast({
          title: "Error",
          description: "Failed to reject loan application",
          variant: "destructive",
        });
      }
    } catch (error) {
      console.error("Error rejecting loan:", error);
      toast({
        title: "Error",
        description: "An error occurred while rejecting the loan",
        variant: "destructive",
      });
    } finally {
      setProcessing(false);
    }
  };

  const openRejectDialog = (application: LoanApplication) => {
    setSelectedApplication(application);
    setRejectDialogOpen(true);
  };

  const handleFilterChange = (key: string, value: string) => {
    if (key === "status") {
      setStatusFilter(
        value as
          | "none"
          | "pending"
          | "approved"
          | "rejected"
          | "cancelled"
          | "disbursed"
      );
    }
  };

  return (
    <div>
      <TopNavigation
        breadcrumbs={[
          { label: "Dashboard", href: "/" },
          { label: "Loans", href: "/loans" },
          { label: "Applications", href: "/loans/applications" },
        ]}
        actions={
          <Button
            size="sm"
            className="bg-gray-900 hover:bg-gray-800"
            onClick={() => router.push("/loans/new")}
          >
            <Plus className="h-4 w-4 mr-2" />
            New Application
          </Button>
        }
      />

      <div className="max-w-7xl mx-auto p-6 pt-20">
        <DataTable
          data={applications}
          columns={columns}
          searchFields={["member.full_name", "id"]}
          searchPlaceholder="Search by name or application ID..."
          filters={filters}
          emptyMessage="No loan applications found matching your criteria."
          onRowClick={handleRowClick}
          onFilterChange={handleFilterChange}
          loading={loading}
        />
      </div>

      {/* Reject Dialog */}
      <Dialog open={rejectDialogOpen} onOpenChange={setRejectDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Reject Loan Application</DialogTitle>
            <DialogDescription>
              Please provide a reason for rejecting this loan application.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            {selectedApplication && (
              <div className="p-3 bg-gray-50 rounded-lg">
                <div className="text-sm font-medium">
                  Application #{selectedApplication.id}
                </div>
                <div className="text-sm text-gray-600">
                  {selectedApplication.member.full_name} -{" "}
                  {formatCurrency(selectedApplication.amount_requested)}
                </div>
              </div>
            )}
            <div className="space-y-2">
              <Label htmlFor="rejectionReason">Reason for Rejection *</Label>
              <Textarea
                id="rejectionReason"
                placeholder="Enter the reason for rejecting this loan application..."
                value={rejectionReason}
                onChange={(e) => setRejectionReason(e.target.value)}
                rows={4}
              />
            </div>
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => {
                setRejectDialogOpen(false);
                setRejectionReason("");
                setSelectedApplication(null);
              }}
              disabled={processing}
            >
              Cancel
            </Button>
            <Button
              variant="destructive"
              onClick={handleReject}
              disabled={processing || !rejectionReason.trim()}
            >
              {processing ? "Rejecting..." : "Reject Application"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
