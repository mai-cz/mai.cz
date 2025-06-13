import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Book, BookOpen } from "lucide-react";
import { useNavigate } from "react-router-dom";
import CourseListAdmin from "@/components/admin/CourseListAdmin";

export const AcademyTab: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="mb-16">
      <Card className="rounded-2xl shadow-md mb-8">
        <CardHeader className="flex flex-row items-center justify-between bg-gradient-to-r from-agent-blue/10 to-agent-purple/10 rounded-t-lg">
          <CardTitle className="text-xl font-bold text-agent-blue">Správa akademie</CardTitle>
          <Button 
            onClick={() => navigate('/akademie')}
            className="bg-gray-800 hover:bg-gray-700 text-white"
          >
            <BookOpen className="w-4 h-4 mr-2" /> Přejít do akademie
          </Button>
        </CardHeader>
        <CardContent className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="border border-gray-200 shadow-sm hover:shadow transition-shadow">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center">
                  <Book className="w-5 h-5 mr-2 text-agent-blue" /> Kurzy
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-500 mb-4">Správa kurzů, sekcí a lekcí v akademii</p>
                <Button 
                  onClick={() => navigate('/akademie')}
                  className="w-full bg-gray-800 hover:bg-gray-700 text-white"
                >
                  Spravovat kurzy
                </Button>
              </CardContent>
            </Card>
            <Card className="border border-gray-200 shadow-sm hover:shadow transition-shadow">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center">
                  <BookOpen className="w-5 h-5 mr-2 text-agent-purple" /> Materiály
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-500 mb-4">Správa studijních materiálů a návodů</p>
                <Button 
                  onClick={() => navigate('/akademie')}
                  className="w-full bg-gray-800 hover:bg-gray-700 text-white"
                >
                  Spravovat materiály
                </Button>
              </CardContent>
            </Card>
          </div>
        </CardContent>
      </Card>
      
      {/* Course List */}
      <Card className="rounded-2xl shadow bg-white">
        <CardHeader>
          <CardTitle className="text-lg font-bold text-agent-blue">Existující kurzy</CardTitle>
        </CardHeader>
        <CardContent>
          <CourseListAdmin />
        </CardContent>
      </Card>
    </div>
  );
}; 