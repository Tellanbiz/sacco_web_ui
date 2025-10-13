"use client";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import {
  ArrowLeft,
  Download,
  Phone,
  Mail,
  Calendar,
  Banknote,
  TrendingUp,
  CheckCircle,
  User,
  FileText,
  Clock,
  XCircle,
  Eye,
} from "lucide-react";
import { TopNavigation } from "@/components/top-navigation";
import { formatCurrency } from "@/utils/currency";
import Link from "next/link";
import { DataTable, type Column } from "@/components/data-table";

const applicationData = {
  id: "LA001",
  memberName: "John Doe",
  memberNumber: "M001",
  loanType: "Personal Loan",
  requestedAmount: 500000,
  purpose: "Business Expansion",
  applicationDate: "2024-01-15",
  status: "pending", // pending, under_review, approved, rejected
  guarantors: [
    {
      name: "Jane Smith",
      phone: "+254712345678",
      email: "jane.smith@email.com",
      relationship: "Spouse",
      monthlyIncome: 45000,
    },
    {
      name: "Robert Johnson",
      phone: "+254723456789",
      email: "robert.j@email.com",
      relationship: "Business Partner",
      monthlyIncome: 60000,
    },
  ],
  collateral: "Property Title",
  collateralValue: 800000,
  monthlyIncome: 75000,
  creditScore: 720,
  employmentStatus: "Employed",
  employer: "ABC Company Ltd",
  yearsEmployed: 5,
  bankStatements: true,
  payslips: true,
  collateralDocuments: true,
  reviewedBy: null,
  reviewDate: null,
  reviewNotes: "",
  approvedAmount: null,
  interestRate: null,
  termMonths: null,
  disbursementDate: null,
};

const applicationTimeline = [
  {
    id: "1",
    date: "2024-01-15",
    action: "Application Submitted",
    description: "Loan application submitted by member",
    status: "completed",
    user: "John Doe",
  },
  {
    id: "2",
    date: "2024-01-16",
    action: "Documents Verified",
    description: "All required documents verified and uploaded",
    status: "completed",
    user: "Loan Officer A",
  },
  {
    id: "3",
    date: "2024-01-17",
    action: "Credit Check",
    description: "Credit score verification completed",
    status: "completed",
    user: "System",
  },
  {
    id: "4",
    date: "2024-01-18",
    action: "Under Review",
    description: "Application under review by loan committee",
    status: "in_progress",
    user: "Loan Committee",
  },
];

export default function LoanDetailPage({ params }: { params: { id: string } }) {
  const getStatusBadge = (status: string) => {
    switch (status) {
      case "approved":
        return (
          <Badge className="bg-green-100 text-green-800 hover:bg-green-100">
            <CheckCircle className="h-3 w-3 mr-1" />
            Approved
          </Badge>
        );
      case "rejected":
        return (
          <Badge className="bg-red-100 text-red-800 hover:bg-red-100">
            <XCircle className="h-3 w-3 mr-1" />
            Rejected
          </Badge>
        );
      case "pending":
        return (
          <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-100">
            <Clock className="h-3 w-3 mr-1" />
            Pending
          </Badge>
        );
      case "under_review":
        return (
          <Badge className="bg-blue-100 text-blue-800 hover:bg-blue-100">
            <Eye className="h-3 w-3 mr-1" />
            Under Review
          </Badge>
        );
      default:
        return <Badge variant="secondary">{status}</Badge>;
    }
  };

  const timelineColumns: Column<(typeof applicationTimeline)[0]>[] = [
    {
      key: "date",
      header: "Date",
      width: "100px",
      render: (item) =>
        new Date(item.date).toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
          year: "numeric",
        }),
    },
    {
      key: "action",
      header: "Action",
      width: "150px",
      render: (item) => <span className="font-medium">{item.action}</span>,
    },
    {
      key: "description",
      header: "Description",
      width: "200px",
    },
    {
      key: "status",
      header: "Status",
      width: "100px",
      render: (item) => {
        switch (item.status) {
          case "completed":
            return (
              <Badge className="bg-green-100 text-green-800 hover:bg-green-100">
                Completed
              </Badge>
            );
          case "in_progress":
            return (
              <Badge className="bg-blue-100 text-blue-800 hover:bg-blue-100">
                In Progress
              </Badge>
            );
          case "pending":
            return (
              <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-100">
                Pending
              </Badge>
            );
          default:
            return <Badge variant="secondary">{item.status}</Badge>;
        }
      },
    },
    {
      key: "user",
      header: "User",
      width: "120px",
    },
  ];

  return (
    <div>
      <TopNavigation
        breadcrumbs={[
          { label: "Dashboard", href: "/" },
          { label: "Loans", href: "/loans" },
          { label: "Applications", href: "/dashboard/loans/applications" },
          {
            label: `Application ${params.id}`,
            href: `/loans/info/${params.id}`,
          },
        ]}
        actions={
          <div className="flex items-center space-x-2">
            <Button variant="outline" size="sm">
              <Download className="h-4 w-4 mr-2" />
              Export
            </Button>
            {applicationData.status === "pending" && (
              <>
                <Button size="sm" className="bg-green-600 hover:bg-green-700">
                  <CheckCircle className="h-4 w-4 mr-2" />
                  Approve
                </Button>
                <Button size="sm" variant="destructive">
                  <XCircle className="h-4 w-4 mr-2" />
                  Reject
                </Button>
              </>
            )}
          </div>
        }
      />

      <div className="pt-20 mx-auto p-4">
        <div className="mb-4">
          <Link href="/dashboard/loans/applications">
            <Button variant="ghost" size="sm" className="mb-4">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Applications
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-6">
          <Card className="lg:col-span-2">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg">Application Overview</CardTitle>
                {getStatusBadge(applicationData.status)}
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div>
                  <p className="text-xs text-muted-foreground">
                    Application ID
                  </p>
                  <p className="font-medium">{applicationData.id}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Loan Type</p>
                  <p className="font-medium">{applicationData.loanType}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Purpose</p>
                  <p className="font-medium">{applicationData.purpose}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">
                    Application Date
                  </p>
                  <p className="font-medium">
                    {new Date(
                      applicationData.applicationDate
                    ).toLocaleDateString()}
                  </p>
                </div>
              </div>

              <Separator />

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-blue-100 rounded-lg">
                    <Banknote className="h-4 w-4 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">
                      Requested Amount
                    </p>
                    <p className="font-semibold text-lg">
                      {formatCurrency(applicationData.requestedAmount)}
                    </p>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-green-100 rounded-lg">
                    <TrendingUp className="h-4 w-4 text-green-600" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">
                      Monthly Income
                    </p>
                    <p className="font-semibold text-lg">
                      {formatCurrency(applicationData.monthlyIncome)}
                    </p>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-purple-100 rounded-lg">
                    <Calendar className="h-4 w-4 text-purple-600" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">
                      Credit Score
                    </p>
                    <p className="font-semibold text-lg">
                      {applicationData.creditScore}
                    </p>
                  </div>
                </div>
              </div>

              <div>
                <p className="text-sm font-medium mb-2">Document Status</p>
                <div className="grid grid-cols-3 gap-2">
                  <div className="flex items-center space-x-2">
                    {applicationData.bankStatements ? (
                      <CheckCircle className="h-4 w-4 text-green-600" />
                    ) : (
                      <XCircle className="h-4 w-4 text-red-600" />
                    )}
                    <span className="text-xs">Bank Statements</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    {applicationData.payslips ? (
                      <CheckCircle className="h-4 w-4 text-green-600" />
                    ) : (
                      <XCircle className="h-4 w-4 text-red-600" />
                    )}
                    <span className="text-xs">Payslips</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    {applicationData.collateralDocuments ? (
                      <CheckCircle className="h-4 w-4 text-green-600" />
                    ) : (
                      <XCircle className="h-4 w-4 text-red-600" />
                    )}
                    <span className="text-xs">Collateral Docs</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Member & Employment Info */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center">
                <User className="h-4 w-4 mr-2" />
                Member Details
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <p className="text-xs text-muted-foreground">Member Name</p>
                <p className="font-medium">{applicationData.memberName}</p>
                <p className="text-xs text-muted-foreground">
                  {applicationData.memberNumber}
                </p>
              </div>

              <div>
                <p className="text-xs text-muted-foreground">
                  Employment Status
                </p>
                <p className="font-medium">
                  {applicationData.employmentStatus}
                </p>
              </div>

              <div>
                <p className="text-xs text-muted-foreground">Employer</p>
                <p className="font-medium">{applicationData.employer}</p>
              </div>

              <div>
                <p className="text-xs text-muted-foreground">Years Employed</p>
                <p className="font-medium">
                  {applicationData.yearsEmployed} years
                </p>
              </div>

              <Separator />

              <div>
                <p className="text-xs text-muted-foreground">Collateral</p>
                <p className="font-medium">{applicationData.collateral}</p>
                <p className="text-xs text-muted-foreground">
                  Value: {formatCurrency(applicationData.collateralValue)}
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="text-lg">
              Guarantors ({applicationData.guarantors.length})
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {applicationData.guarantors.map((guarantor, index) => (
                <div key={index} className="border rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-medium">{guarantor.name}</h4>
                    <Badge variant="outline">{guarantor.relationship}</Badge>
                  </div>
                  <div className="space-y-1 text-sm">
                    <p className="text-muted-foreground">
                      Income: {formatCurrency(guarantor.monthlyIncome)}
                    </p>
                    <div className="flex items-center space-x-2 mt-2">
                      <Button variant="outline" size="sm">
                        <Phone className="h-3 w-3 mr-1" />
                        Call
                      </Button>
                      <Button variant="outline" size="sm">
                        <Mail className="h-3 w-3 mr-1" />
                        Email
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg flex items-center">
              <FileText className="h-4 w-4 mr-2" />
              Application Timeline
            </CardTitle>
          </CardHeader>
          <CardContent>
            <DataTable
              data={applicationTimeline}
              columns={timelineColumns}
              searchFields={["action", "description"]}
              searchPlaceholder="Search timeline..."
              emptyMessage="No timeline events found."
            />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
