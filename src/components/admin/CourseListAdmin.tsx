import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Course } from "@/types/academy";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

const CourseListAdmin = () => {
  const [courses, setCourses] = useState<Course[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();
  const [search, setSearch] = useState("");

  useEffect(() => {
    const fetchCourses = async () => {
      setIsLoading(true);
      const { data, error } = await supabase
        .from("courses")
        .select("*")
        .order("created_at", { ascending: false });
      if (!error && data) setCourses(data);
      setIsLoading(false);
    };
    fetchCourses();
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
                <TableHead>Popis</TableHead>
                <TableHead>Vytvořen</TableHead>
                <TableHead>Zhlédnutí</TableHead>
                <TableHead className="text-right">Akce</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredCourses.length === 0 && (
                <TableRow>
                  <TableCell colSpan={7} className="text-center py-8 text-gray-500">
                    {search ? 'Žádné kurzy neodpovídají hledání.' : 'Zatím nejsou v systému žádné kurzy.'}
                  </TableCell>
                </TableRow>
              )}
              {filteredCourses.map((course) => (
                <TableRow key={course.id} className="hover:bg-gray-50 transition-colors">
                  <TableCell>
                    {course.image_url ? (
                      <img src={course.image_url} alt={course.title} className="w-12 h-12 object-cover rounded-md border" />
                    ) : (
                      <div className="w-12 h-12 bg-gray-100 rounded-md flex items-center justify-center text-gray-300 text-xl font-bold border">
                        <span>📚</span>
                      </div>
                    )}
                  </TableCell>
                  <TableCell className="font-medium text-gray-900 max-w-xs truncate">{course.title}</TableCell>
                  <TableCell className="text-gray-700">{course.instructor}</TableCell>
                  <TableCell>{course.students}</TableCell>
                  <TableCell className="text-gray-700 max-w-xs truncate">{course.description}</TableCell>
                  <TableCell className="text-gray-500">{new Date(course.created_at).toLocaleDateString('cs-CZ')}</TableCell>
                  <TableCell>{course.views ?? 0}</TableCell>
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