import { Skeleton } from "@/components/ui/skeleton";

export default function NewsPageSkeleton() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navbar skeleton */}
      <div className="bg-white border-b animate-fade-in">
        <div className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <Skeleton className="h-8 w-24" />
            <div className="flex gap-4">
              <Skeleton className="h-10 w-20" />
              <Skeleton className="h-10 w-24" />
            </div>
          </div>
        </div>
      </div>

      {/* Hero section skeleton */}
      <div className="py-16 bg-gradient-to-r from-blue-50 to-purple-50 animate-fade-in" style={{ animationDelay: '100ms' }}>
        <div className="container mx-auto px-4 text-center">
          <Skeleton className="h-12 w-[60%] mx-auto mb-4" />
          <Skeleton className="h-6 w-[40%] mx-auto mb-8" />
          <Skeleton className="h-12 w-48 mx-auto rounded-lg" />
        </div>
      </div>

      {/* Featured article skeleton */}
      <div className="container mx-auto px-4 py-8 animate-fade-in" style={{ animationDelay: '200ms' }}>
        <div className="bg-white rounded-xl p-8 shadow-sm mb-12">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <Skeleton className="h-8 w-[80%] mb-4" />
              <Skeleton className="h-5 w-full mb-2" />
              <Skeleton className="h-5 w-[90%] mb-6" />
              <div className="flex gap-4 items-center">
                <Skeleton className="h-6 w-20 rounded-full" />
                <Skeleton className="h-4 w-24" />
              </div>
            </div>
            <Skeleton className="h-64 w-full rounded-lg" />
          </div>
        </div>
      </div>

      {/* Articles grid skeleton */}
      <div className="container mx-auto px-4 pb-16">
        <Skeleton className="h-8 w-48 mb-8 animate-fade-in" style={{ animationDelay: '300ms' }} />
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="animate-fade-in" style={{ animationDelay: `${400 + i * 100}ms` }}>
              <div className="bg-white rounded-xl overflow-hidden shadow-sm border hover:shadow-md transition-shadow">
                <Skeleton className="h-48 w-full" />
                <div className="p-6">
                  <div className="flex gap-2 mb-3">
                    <Skeleton className="h-5 w-16 rounded-full" />
                    <Skeleton className="h-5 w-20 rounded-full" />
                  </div>
                  <Skeleton className="h-6 w-full mb-2" />
                  <Skeleton className="h-6 w-[80%] mb-3" />
                  <Skeleton className="h-4 w-full mb-2" />
                  <Skeleton className="h-4 w-[70%] mb-4" />
                  <div className="flex justify-between items-center">
                    <Skeleton className="h-4 w-24" />
                    <Skeleton className="h-8 w-20 rounded-lg" />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
} 