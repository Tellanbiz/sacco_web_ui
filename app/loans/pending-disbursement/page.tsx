"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Eye, Calendar, Banknote } from "lucide-react";
import { TopNavigation } from "@/components/top-navigation";
import {
  DataTable,
  type Column,
  type FilterOption,
} from "@/components/data-table";
import { formatCurrency } from "@/utils/currency";
import {
  getLoanApplicationsAction,
  disburseLoanAction,
} from "@/lib/services/loans/actions";
import { LoanApplication } from "@/lib/services/loans/data";
import { toast } from "@/hooks/use-toast";
import { useRouter } from "next/navigation";

export default function PendingDisbursementPage() {
  const router = useRouter();
  const [applications, setApplications] = useState<LoanApplication[]>([]);
  const [loading, setLoading] = useState(true);
  const [processing, setProcessing] = useState(false);

  useEffect(() => {
    const fetchApprovedApplications = async () => {
      try {
        const data = await getLoanApplicationsAction("approved");
        setApplications(data);
      } catch (error) {
        console.error("Failed to fetch approved applications:", error);
        toast({
          title: "Error",
          description: "Failed to load approved applications",
          variant: "destructive",
        });
      } finally {
        setLoading(false);
      }
    };
    fetchApprovedApplications();
  }, []);

  const handleDisburse = async (application: LoanApplication) => {
    setProcessing(true);
    try {
      const success = await disburseLoanAction(application.id);
      if (success) {
        toast({
          title: "Success",
          description: `Loan ${application.id} has been disbursed successfully`,
        });
        // Refresh the applications list
        const data = await getLoanApplicationsAction("approved");
        setApplications(data);
      } else {
        toast({
          title: "Error",
          description: "Failed to disburse loan",
          variant: "destructive",
        });
      }
    } catch (error) {
      console.error("Error disbursing loan:", error);
      toast({
        title: "Error",
        description: "An error occurred while disbursing the loan",
        variant: "destructive",
      });
    } finally {
      setProcessing(false);
    }
  };
  const columns: Column<LoanApplication>[] = [
    { key: "id", header: "Loan ID", className: "font-medium" },
    {
      key: "member",
      header: "Member",
      render: (application) => (
        <div>
          <div className="font-medium">{application.member.full_name}</div>
          <div className="text-sm text-gray-500">
            ID: {application.member.id}
          </div>
        </div>
      ),
    },
    {
      key: "loan_type",
      header: "Loan Type",
      render: (application) => application.loan_type.name,
    },
    {
      key: "amount_requested",
      header: "Approved Amount",
      render: (application) => (
        <span className="font-medium text-green-600">
          {formatCurrency(application.amount_requested)}
        </span>
      ),
    },
    {
      key: "applied_at",
      header: "Approval Date",
      render: (application) =>
        new Date(application.applied_at).toLocaleDateString("en-US", {
          year: "numeric",
          month: "short",
          day: "numeric",
        }),
    },
    {
      key: "actions",
      header: "Actions",
      render: (application) => (
        <div className="flex items-center space-x-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => router.push(`/loans/info/${application.id}`)}
          >
            <Eye className="h-4 w-4" />
          </Button>
          <Button
            variant="outline"
            size="sm"
            className="text-green-600 border-green-200 hover:bg-green-50 bg-transparent"
            onClick={() => handleDisburse(application)}
            disabled={processing}
          >
            <Banknote className="h-4 w-4 mr-1" />
            {processing ? "Processing..." : "Disburse"}
          </Button>
        </div>
      ),
    },
  ];

  const filters: FilterOption[] = [
    {
      key: "loan_type.name",
      label: "Loan Type",
      options: [
        { value: "Personal Loan", label: "Personal Loan" },
        { value: "Business Loan", label: "Business Loan" },
        { value: "Emergency Loan", label: "Emergency Loan" },
        { value: "Development Loan", label: "Development Loan" },
      ],
    },
  ];

  return (
    <div>
      <TopNavigation
        breadcrumbs={[
          { label: "Dashboard", href: "/" },
          { label: "Loans", href: "/loans" },
          {
            label: "Pending Disbursement",
            href: "/loans/pending-disbursement",
          },
        ]}
        actions={
          <div className="flex items-center space-x-3">
            <Button variant="outline" size="sm">
              <Calendar className="h-4 w-4 mr-2" />
              Disbursement Schedule
            </Button>
            <Button size="sm" className="bg-green-600 hover:bg-green-700">
              <Banknote className="h-4 w-4 mr-2" />
              Bulk Disburse
            </Button>
          </div>
        }
      />

      <div className="max-w-7xl mx-auto p-6 pt-20">
        <DataTable
          data={applications}
          columns={columns}
          searchFields={["member.full_name", "id"]}
          searchPlaceholder="Search by member name or loan ID..."
          filters={filters}
          emptyMessage="No approved applications pending disbursement found."
          loading={loading}
        />
      </div>
    </div>
  );
}
