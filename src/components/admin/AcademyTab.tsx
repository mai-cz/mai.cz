import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Book, BookOpen, Plus, GraduationCap } from "lucide-react";
import { useNavigate } from "react-router-dom";
import CourseListAdmin from "@/components/admin/CourseListAdmin";

export const AcademyTab: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="mb-16">
      <Card className="rounded-2xl shadow border mb-8">
        <CardHeader className="flex flex-row items-center justify-between bg-gradient-to-r from-agent-blue/10 to-agent-purple/10 dark:from-agent-blue/20 dark:to-agent-purple/20 rounded-t-lg">
          <CardTitle className="text-lg font-bold text-agent-blue">Správa akademie</CardTitle>
          <Button 
            className="bg-primary hover:bg-primary/80 text-primary-foreground"
            size="sm"
          >
            <Plus className="w-4 h-4 mr-2" />
            Nový kurz
          </Button>
        </CardHeader>
        <CardContent className="p-6 space-y-6">
          <div className="flex flex-wrap gap-4">
            <Button 
              variant="outline" 
              className="w-full bg-primary hover:bg-primary/80 text-primary-foreground"
              size="sm"
            >
              <BookOpen className="w-4 h-4 mr-2" />
              Spravovat kurzy
            </Button>
            <Button 
              variant="outline" 
              className="w-full bg-primary hover:bg-primary/80 text-primary-foreground"
              size="sm"
            >
              <GraduationCap className="w-4 h-4 mr-2" />
              Statistiky studentů
            </Button>
          </div>
          
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-foreground">Kurzy</h3>
            <CourseListAdmin />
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