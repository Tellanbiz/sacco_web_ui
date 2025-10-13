import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Users, PiggyBank, FileText, TrendingUp } from "lucide-react";
import { TopNavigation } from "@/components/top-navigation";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { AlertCircle } from "lucide-react";

interface HomePageProps {
  searchParams: { error?: string };
}

export default function HomePage({ searchParams }: HomePageProps) {
  return (
    <div>
      <TopNavigation breadcrumbs={[{ label: "Dashboard" }]} />

      <div className="max-w-7xl mx-auto p-4 pt-20">
        {searchParams.error && (
          <Alert variant="destructive" className="mb-6">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>
              Authentication Error: {decodeURIComponent(searchParams.error)}
            </AlertDescription>
          </Alert>
        )}

        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900">
            SACCO Management Dashboard
          </h1>
          <p className="text-gray-600 mt-1">
            Welcome to your comprehensive SACCO management system. Monitor key
            metrics and manage operations efficiently.
          </p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <Card className="border-gray-200 shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">
                Total Members
              </CardTitle>
              <Users className="h-4 w-4 text-gray-400" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-semibold text-gray-900">2,847</div>
              <p className="text-xs text-green-600">+12% from last month</p>
            </CardContent>
          </Card>

          <Card className="border-gray-200 shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">
                Active Loans
              </CardTitle>
              <FileText className="h-4 w-4 text-gray-400" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-semibold text-gray-900">1,234</div>
              <p className="text-xs text-gray-500">KES 45.2M outstanding</p>
            </CardContent>
          </Card>

          <Card className="border-gray-200 shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">
                Total Savings
              </CardTitle>
              <PiggyBank className="h-4 w-4 text-gray-400" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-semibold text-gray-900">
                KES 78.5M
              </div>
              <p className="text-xs text-green-600">+8.2% growth</p>
            </CardContent>
          </Card>

          <Card className="border-gray-200 shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">
                Portfolio Health
              </CardTitle>
              <TrendingUp className="h-4 w-4 text-gray-400" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-semibold text-gray-900">96.8%</div>
              <p className="text-xs text-gray-500">PAR &lt; 5%</p>
            </CardContent>
          </Card>
        </div>

        {/* Recent Activity */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <Card className="border-gray-200 shadow-sm">
            <CardHeader>
              <CardTitle className="text-lg font-medium text-gray-900">
                Recent Transactions
              </CardTitle>
              <CardDescription className="text-gray-600">
                Latest member activities
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-900">
                      John Kamau - Deposit
                    </p>
                    <p className="text-xs text-gray-500">2 minutes ago</p>
                  </div>
                  <div className="text-sm font-medium text-green-600">
                    +KES 5,000
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-900">
                      Mary Wanjiku - Loan Repayment
                    </p>
                    <p className="text-xs text-gray-500">15 minutes ago</p>
                  </div>
                  <div className="text-sm font-medium text-blue-600">
                    KES 12,500
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-900">
                      Peter Ochieng - Withdrawal
                    </p>
                    <p className="text-xs text-gray-500">1 hour ago</p>
                  </div>
                  <div className="text-sm font-medium text-red-600">
                    -KES 8,000
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-gray-200 shadow-sm">
            <CardHeader>
              <CardTitle className="text-lg font-medium text-gray-900">
                Pending Approvals
              </CardTitle>
              <CardDescription className="text-gray-600">
                Items requiring your attention
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-900">
                      Loan Application - Sarah Muthoni
                    </p>
                    <p className="text-xs text-gray-500">
                      KES 150,000 - Emergency Loan
                    </p>
                  </div>
                  <div className="text-xs bg-yellow-100 text-yellow-800 px-2 py-1 rounded">
                    Pending
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-900">
                      Member Registration - David Kiprop
                    </p>
                    <p className="text-xs text-gray-500">
                      KYC documents submitted
                    </p>
                  </div>
                  <div className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded">
                    Review
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-900">
                      Bulk Transaction Upload
                    </p>
                    <p className="text-xs text-gray-500">245 salary deposits</p>
                  </div>
                  <div className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded">
                    Ready
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
