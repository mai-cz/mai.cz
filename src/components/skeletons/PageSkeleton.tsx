import { useLocation } from "react-router-dom";
import { SkeletonPage } from "@/components/ui/skeleton";
import AgentsPageSkeleton from "./AgentsPageSkeleton";
import NewsPageSkeleton from "./NewsPageSkeleton";

export default function PageSkeleton() {
  const location = useLocation();
  
  // Rozhoduj podle cesty, který skeleton použít
  if (location.pathname.startsWith('/platforma')) {
    return <AgentsPageSkeleton />;
  }
  
  if (location.pathname.startsWith('/novinky')) {
    return <NewsPageSkeleton />;
  }
  
  if (location.pathname.startsWith('/akademie')) {
    return <AcademyPageSkeleton />;
  }
  
  // Výchozí skeleton pro ostatní stránky
  return <SkeletonPage />;
}

// Academy page skeleton
function AcademyPageSkeleton() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navbar skeleton */}
      <div className="bg-white border-b animate-fade-in">
        <div className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <div className="h-8 w-24 bg-gray-200 rounded animate-shimmer" />
            <div className="flex gap-4">
              <div className="h-10 w-20 bg-gray-200 rounded animate-shimmer" />
              <div className="h-10 w-24 bg-gray-200 rounded animate-shimmer" />
            </div>
          </div>
        </div>
      </div>

      {/* Hero section */}
      <div className="py-16 bg-gradient-to-r from-purple-50 to-blue-50 animate-fade-in" style={{ animationDelay: '100ms' }}>
        <div className="container mx-auto px-4 text-center">
          <div className="h-12 w-[60%] bg-gray-200 rounded mx-auto mb-4 animate-shimmer" />
          <div className="h-6 w-[40%] bg-gray-200 rounded mx-auto mb-8 animate-shimmer" />
        </div>
      </div>

      {/* Courses grid */}
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="animate-fade-in" style={{ animationDelay: `${200 + i * 100}ms` }}>
              <div className="bg-white rounded-xl p-6 shadow-sm border">
                <div className="h-8 w-8 bg-gray-200 rounded mb-4 animate-shimmer" />
                <div className="h-6 w-[80%] bg-gray-200 rounded mb-2 animate-shimmer" />
                <div className="h-4 w-full bg-gray-200 rounded mb-2 animate-shimmer" />
                <div className="h-4 w-[70%] bg-gray-200 rounded mb-4 animate-shimmer" />
                <div className="h-10 w-full bg-gray-200 rounded animate-shimmer" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
} 