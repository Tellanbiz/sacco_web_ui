import { Skeleton } from "@/components/ui/skeleton"
import { Card, CardContent, CardHeader } from "@/components/ui/card"

export default function NewLoanApplicationLoading() {
  return (
    <div className="flex-1 bg-gray-50 min-h-screen ml-64">
      {/* Fixed Top Navigation Skeleton */}
      <div className="fixed top-0 left-64 right-0 bg-white border-b border-gray-200 z-30">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Skeleton className="h-6 w-6" />
              <Skeleton className="h-6 w-48" />
            </div>
            <div className="flex items-center space-x-3">
              <Skeleton className="h-8 w-24" />
              <Skeleton className="h-8 w-32" />
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-6 pt-20 space-y-6">
        {/* Form Cards Skeleton */}
        {[1, 2, 3, 4, 5].map((i) => (
          <Card key={i}>
            <CardHeader>
              <Skeleton className="h-6 w-48" />
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Skeleton className="h-10 w-full" />
                <Skeleton className="h-10 w-full" />
              </div>
              {i === 2 && <Skeleton className="h-20 w-full" />}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
