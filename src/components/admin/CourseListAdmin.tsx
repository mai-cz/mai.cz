import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Course } from "@/types/academy";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

const CourseListAdmin = () => {
  const [courses, setCourses] = useState<Course[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();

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

  if (isLoading) return <div>Načítám kurzy...</div>;
  if (courses.length === 0) return <div>Žádné kurzy nebyly nalezeny.</div>;

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full text-sm border-collapse">
        <thead>
          <tr className="bg-gray-50 border-b border-gray-200">
            <th className="py-2 px-4 text-left font-medium text-gray-600">Název</th>
            <th className="py-2 px-4 text-left font-medium text-gray-600">Lektor</th>
            <th className="py-2 px-4 text-left font-medium text-gray-600">Studentů</th>
            <th className="py-2 px-4 text-left font-medium text-gray-600">Akce</th>
          </tr>
        </thead>
        <tbody>
          {courses.map((course) => (
            <tr key={course.id} className="border-b border-gray-100 hover:bg-gray-50">
              <td className="py-2 px-4 font-semibold text-gray-900">{course.title}</td>
              <td className="py-2 px-4">{course.instructor}</td>
              <td className="py-2 px-4">{course.students}</td>
              <td className="py-2 px-4">
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => navigate(`/akademie/kurz/${course.id}`)}
                >
                  Detail
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default CourseListAdmin; 