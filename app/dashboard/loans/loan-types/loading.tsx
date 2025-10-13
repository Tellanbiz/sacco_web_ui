import { Skeleton } from "@/components/ui/skeleton"
import { TopNavigation } from "@/components/top-navigation"

export default function LoanTypesLoading() {
  const breadcrumbs = [
    { label: "Loans", href: "/loans" },
    { label: "Loan Types", href: "/loans/loan-types" },
  ]

  return (
    <div className="min-h-screen bg-background">
      <TopNavigation title="Loan Types" breadcrumbs={breadcrumbs} actions={<Skeleton className="h-10 w-32" />} />

      <div className="pt-16 p-6">
        <div className="max-w-7xl mx-auto space-y-6">
          <div className="flex items-center justify-between">
            <div className="space-y-2">
              <Skeleton className="h-8 w-48" />
              <Skeleton className="h-4 w-96" />
            </div>
            <Skeleton className="h-6 w-16" />
          </div>

          <div className="space-y-4">
            <Skeleton className="h-10 w-full max-w-sm" />
            <div className="space-y-2">
              {Array.from({ length: 5 }).map((_, i) => (
                <Skeleton key={i} className="h-16 w-full" />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
