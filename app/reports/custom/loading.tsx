import { Skeleton } from "@/components/ui/skeleton"

export default function Loading() {
  return (
    <div className="ml-64 flex-1 min-h-screen bg-gray-50">
      <div className="sticky top-0 z-30 bg-white border-b border-gray-200">
        <div className="px-6 py-4">
          <Skeleton className="h-8 w-48" />
        </div>
      </div>
      <div className="p-6 space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <Skeleton className="h-96" />
          </div>
          <div className="space-y-6">
            <Skeleton className="h-80" />
            <Skeleton className="h-40" />
          </div>
        </div>
      </div>
    </div>
  )
}
