import { cn } from "@/lib/utils"

function Skeleton({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn("animate-shimmer rounded-md bg-gray-200", className)}
      {...props}
    />
  )
}

function SkeletonCard() {
  return (
    <div className="rounded-xl border bg-white p-6 shadow-sm animate-fade-in">
      <div className="space-y-4">
        <Skeleton className="h-4 w-[60%]" />
        <Skeleton className="h-4 w-[80%]" />
        <Skeleton className="h-4 w-[40%]" />
      </div>
    </div>
  )
}

function SkeletonGrid({ count = 6 }: { count?: number }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} style={{ animationDelay: `${i * 100}ms` }}>
          <SkeletonCard />
        </div>
      ))}
    </div>
  )
}

function SkeletonPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header skeleton */}
      <div className="bg-white border-b animate-fade-in">
        <div className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <Skeleton className="h-8 w-24" />
            <div className="flex gap-4">
              <Skeleton className="h-10 w-20" />
              <Skeleton className="h-10 w-20" />
            </div>
          </div>
        </div>
      </div>

      {/* Main content skeleton */}
      <div className="container mx-auto px-4 py-8">
        <div className="space-y-8">
          {/* Title */}
          <div className="text-center space-y-4 animate-fade-in" style={{ animationDelay: '200ms' }}>
            <Skeleton className="h-12 w-[60%] mx-auto" />
            <Skeleton className="h-6 w-[40%] mx-auto" />
          </div>

          {/* Content grid */}
          <div style={{ animationDelay: '400ms' }}>
            <SkeletonGrid count={6} />
          </div>

          {/* Additional content */}
          <div className="space-y-6 animate-fade-in" style={{ animationDelay: '600ms' }}>
            <Skeleton className="h-8 w-[30%]" />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <SkeletonCard />
              <SkeletonCard />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export { Skeleton, SkeletonCard, SkeletonGrid, SkeletonPage }
