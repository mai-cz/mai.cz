import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Course } from "@/types/academy";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Eye } from "lucide-react";

interface CourseWithViews extends Course {
  viewCount?: number;
}

const CourseListAdmin = () => {
  const [courses, setCourses] = useState<CourseWithViews[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();
  const [search, setSearch] = useState("");

  useEffect(() => {
    const fetchCoursesWithViews = async () => {
      setIsLoading(true);
      try {
        // Fetch courses
        const { data: coursesData, error: coursesError } = await supabase
          .from("courses")
          .select("*")
          .order("created_at", { ascending: false });
          
        if (coursesError) throw coursesError;
        if (!coursesData || coursesData.length === 0) {
          setCourses([]);
          setIsLoading(false);
          return;
        }
        
        // Get course IDs for view count query
        const courseIds = coursesData.map(course => course.id);
        
        // Create a map to store view counts
        const viewCountMap: Record<string, number> = {};
        
        // Fetch view counts for all courses in one batch
        await Promise.all(
          courseIds.map(async (courseId) => {
            const { count, error } = await supabase
              .from('views')
              .select('*', { count: 'exact', head: true })
              .eq('entity_type', 'course')
              .eq('entity_id', courseId);
              
            if (!error && typeof count === 'number') {
              viewCountMap[courseId] = count;
            } else {
              console.error(`Chyba při načítání views pro kurz ${courseId}:`, error);
              viewCountMap[courseId] = 0;
            }
          })
        );
        
        // Combine courses with view counts
        const coursesWithViews = coursesData.map(course => ({
          ...course,
          viewCount: viewCountMap[course.id] || 0
        }));
        
        setCourses(coursesWithViews);
      } catch (error) {
        console.error("Error fetching courses:", error);
      } finally {
        setIsLoading(false);
      }
    };
    
    fetchCoursesWithViews();
  }, []);

  const filteredCourses = courses.filter(course => {
    const q = search.toLowerCase();
    return (
      course.title?.toLowerCase().includes(q) ||
      course.instructor?.toLowerCase().includes(q) ||
      course.description?.toLowerCase().includes(q)
    );
  });

  if (isLoading) return <div>Načítám kurzy...</div>;
  if (courses.length === 0) return <div>Žádné kurzy nebyly nalezeny.</div>;

  return (
    <Card className="space-y-6">
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <span>Správa kurzů</span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="mb-4 max-w-xs">
          <Input
            placeholder="Hledat kurzy..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-16">Obrázek</TableHead>
                <TableHead>Název</TableHead>
                <TableHead>Lektor</TableHead>
                <TableHead>Studentů</TableHead>
                <TableHead className="text-center">
                  <div className="flex items-center justify-center gap-1">
                    <Eye size={14} />
                    <span>Zhlédnutí</span>
                  </div>
                </TableHead>
                <TableHead>Popis</TableHead>
                <TableHead>Vytvořen</TableHead>
                <TableHead className="text-right">Akce</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredCourses.length === 0 && (
                <TableRow>
                  <TableCell colSpan={8} className="text-center py-8 text-gray-500">
                    {search ? 'Žádné kurzy neodpovídají hledání.' : 'Zatím nejsou v systému žádné kurzy.'}
                  </TableCell>
                </TableRow>
              )}
              {filteredCourses.map((course) => (
                <TableRow key={course.id} className="hover:bg-accent/50 transition-colors">
                  <TableCell>
                    {course.image_url ? (
                      <img src={course.image_url} alt={course.title} className="w-12 h-12 object-cover rounded-md border" />
                    ) : (
                      <div className="w-12 h-12 bg-muted rounded-md flex items-center justify-center text-muted-foreground text-xl font-bold border">
                        <span>📚</span>
                      </div>
                    )}
                  </TableCell>
                  <TableCell className="font-medium text-foreground max-w-xs truncate">{course.title}</TableCell>
                  <TableCell className="text-foreground">{course.instructor}</TableCell>
                  <TableCell>{course.students}</TableCell>
                  <TableCell className="text-center">
                    {course.viewCount || 0}
                  </TableCell>
                  <TableCell className="text-foreground max-w-xs truncate">{course.description}</TableCell>
                  <TableCell className="text-gray-500">{new Date(course.created_at).toLocaleDateString('cs-CZ')}</TableCell>
                  <TableCell className="text-right">
                    <Button size="sm" variant="outline" onClick={() => navigate(`/akademie/kurz/${course.id}`)}>
                      Detail
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  );
};

export default CourseListAdmin; 