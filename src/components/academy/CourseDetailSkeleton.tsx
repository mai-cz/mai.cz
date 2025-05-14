
import { Skeleton } from "@/components/ui/skeleton";
import { Card, CardContent, CardHeader } from "@/components/ui/card";

export function CourseDetailSkeleton() {
  return (
    <div className="space-y-8">
      {/* Course header skeleton */}
      <div className="space-y-4">
        <div className="flex items-center gap-2 mb-2">
          <Skeleton className="h-6 w-20" />
          <Skeleton className="h-5 w-36" />
          <Skeleton className="h-5 w-24" />
        </div>
        <Skeleton className="h-10 w-3/4 mb-2" />
        <Skeleton className="h-6 w-full max-w-2xl" />
      </div>
      
      {/* Course content skeleton */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          {/* Progress skeleton */}
          <Card>
            <CardHeader className="pb-2">
              <Skeleton className="h-6 w-32 mb-2" />
              <Skeleton className="h-4 w-48" />
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <Skeleton className="h-4 w-20" />
                  <Skeleton className="h-4 w-12" />
                </div>
                <Skeleton className="h-2 w-full" />
              </div>
            </CardContent>
          </Card>
          
          {/* Modules skeleton */}
          <div className="space-y-6">
            <Skeleton className="h-8 w-40" />
            {[1, 2].map((module) => (
              <div key={module} className="space-y-4">
                <Skeleton className="h-7 w-56" />
                <Skeleton className="h-5 w-3/4" />
                
                <div className="space-y-3">
                  {[1, 2, 3].map((lesson) => (
                    <Card key={lesson} className="border-l-4 border-l-gray-200">
                      <CardContent className="p-4 flex items-center justify-between">
                        <div className="flex items-center gap-4">
                          <Skeleton className="h-8 w-8 rounded-full" />
                          <div>
                            <Skeleton className="h-5 w-48 mb-1" />
                            <Skeleton className="h-4 w-20" />
                          </div>
                        </div>
                        <Skeleton className="h-8 w-20" />
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
        
        {/* Sidebar skeleton */}
        <div className="space-y-6">
          {[1, 2, 3].map((card) => (
            <Card key={card}>
              <CardHeader>
                <Skeleton className="h-6 w-32" />
              </CardHeader>
              <CardContent className="space-y-4">
                {[1, 2, 3].map((item) => (
                  <div key={item} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                    <Skeleton className="h-6 w-6 rounded-full" />
                    <div>
                      <Skeleton className="h-5 w-40 mb-1" />
                      <Skeleton className="h-4 w-56" />
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
