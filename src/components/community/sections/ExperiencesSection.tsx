
import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Lightbulb, Star, ThumbsUp, MessageSquare, Plus, Edit, Trash2 } from "lucide-react";
import { useExperiences, Experience } from "@/hooks/useCommunityData";
import { ExperienceForm } from "@/components/community/forms/ExperienceForm";
import { useUserRoles } from "@/hooks/useUserRoles";
import { supabase } from "@/integrations/supabase/client";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";

const ExperiencesSection = () => {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingExperience, setEditingExperience] = useState<Experience | undefined>();
  const { experiences, isLoading, createExperience, updateExperience, deleteExperience } = useExperiences();
  const { isAdmin } = useUserRoles();

  const handleSubmit = async (data: any) => {
    if (editingExperience) {
      await updateExperience(editingExperience.id, data);
    } else {
      await createExperience(data);
    }
    setEditingExperience(undefined);
  };

  const handleEdit = (experience: Experience) => {
    setEditingExperience(experience);
    setIsFormOpen(true);
  };

  const handleDelete = async (id: string) => {
    await deleteExperience(id);
  };

  const canEditDelete = async (experience: Experience) => {
    if (isAdmin) return true;
    
    const { data: { user } } = await supabase.auth.getUser();
    return user?.id === experience.user_id;
  };

  const openCreateForm = () => {
    setEditingExperience(undefined);
    setIsFormOpen(true);
  };

  const getCategoryBadge = (category: string) => {
    const styles = {
      "success-story": "bg-green-100 text-green-800",
      "lessons-learned": "bg-orange-100 text-orange-800",
      "financial": "bg-blue-100 text-blue-800",
      "technical": "bg-purple-100 text-purple-800"
    };
    
    const labels = {
      "success-story": "Success Story",
      "lessons-learned": "Poučení",
      "financial": "Finance",
      "technical": "Technické"
    };
    
    return (
      <Badge className={styles[category as keyof typeof styles] || "bg-gray-100 text-gray-800"}>
        {labels[category as keyof typeof labels] || category}
      </Badge>
    );
  };

  const getDifficultyColor = (difficulty: string) => {
    const colors = {
      "Začátečník": "text-green-600",
      "Středně pokročilý": "text-orange-600",
      "Pokročilý": "text-red-600"
    };
    return colors[difficulty as keyof typeof colors] || "text-gray-600";
  };

  if (isLoading) {
    return <div className="flex justify-center py-8">Načítám zkušenosti...</div>;
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Lightbulb className="h-5 w-5" />
              Sdílení zkušeností a know-how
            </div>
            <Button size="sm" onClick={openCreateForm}>
              <Plus className="h-4 w-4 mr-2" />
              Sdílet zkušenost
            </Button>
          </CardTitle>
          <p className="text-sm text-muted-foreground">
            Praktické zkušenosti, poučení z chyb, success stories a detailní návody od zkušených praktiků
          </p>
        </CardHeader>
      </Card>

      <div className="grid gap-6">
        {experiences.map((experience) => (
          <ExperienceCard
            key={experience.id}
            experience={experience}
            onEdit={handleEdit}
            onDelete={handleDelete}
            canEditDelete={() => canEditDelete(experience)}
            getCategoryBadge={getCategoryBadge}
            getDifficultyColor={getDifficultyColor}
          />
        ))}
        {experiences.length === 0 && (
          <div className="text-center py-8 text-muted-foreground">
            Zatím zde nejsou žádné zkušenosti. Buďte první, kdo se podělí o svou zkušenost!
          </div>
        )}
      </div>

      <ExperienceForm
        open={isFormOpen}
        onOpenChange={setIsFormOpen}
        experience={editingExperience}
        onSubmit={handleSubmit}
      />
    </div>
  );
};

function ExperienceCard({ experience, onEdit, onDelete, canEditDelete, getCategoryBadge, getDifficultyColor }: {
  experience: Experience;
  onEdit: (experience: Experience) => void;
  onDelete: (id: string) => void;
  canEditDelete: () => Promise<boolean>;
  getCategoryBadge: (category: string) => JSX.Element;
  getDifficultyColor: (difficulty: string) => string;
}) {
  const [showActions, setShowActions] = useState(false);

  const handleCheckPermissions = async () => {
    const canEdit = await canEditDelete();
    setShowActions(canEdit);
  };

  useState(() => {
    handleCheckPermissions();
  });

  return (
    <Card className="hover:shadow-lg transition-all duration-200">
      <CardHeader>
        <div className="flex justify-between items-start mb-4">
          <div className="flex items-center gap-3 flex-1">
            <Avatar>
              <AvatarFallback>AU</AvatarFallback>
              <AvatarImage src={`https://api.dicebear.com/7.x/personas/svg?seed=${experience.user_id}`} />
            </Avatar>
            <div>
              <h3 className="font-semibold">Autor</h3>
              <p className="text-sm text-muted-foreground">Člen komunity</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Star className="h-4 w-4 text-yellow-500 fill-current" />
            <span className="text-sm font-medium">{experience.rating}</span>
            {showActions && (
              <div className="flex gap-2 ml-4">
                <Button variant="outline" size="sm" onClick={() => onEdit(experience)}>
                  <Edit className="h-4 w-4" />
                </Button>
                <AlertDialog>
                  <AlertDialogTrigger asChild>
                    <Button variant="outline" size="sm">
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </AlertDialogTrigger>
                  <AlertDialogContent>
                    <AlertDialogHeader>
                      <AlertDialogTitle>Smazat zkušenost</AlertDialogTitle>
                      <AlertDialogDescription>
                        Opravdu chcete smazat tuto zkušenost? Tato akce je nevratná.
                      </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                      <AlertDialogCancel>Zrušit</AlertDialogCancel>
                      <AlertDialogAction onClick={() => onDelete(experience.id)}>
                        Smazat
                      </AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>
              </div>
            )}
          </div>
        </div>
        
        <div className="flex items-center gap-2 mb-3">
          {getCategoryBadge(experience.category)}
          <Badge variant="outline" className={getDifficultyColor(experience.difficulty)}>
            {experience.difficulty}
          </Badge>
          <Badge variant="outline">📖 {experience.read_time}</Badge>
        </div>
        
        <CardTitle className="text-xl mb-2">{experience.title}</CardTitle>
      </CardHeader>
      
      <CardContent>
        <p className="text-muted-foreground mb-4">{experience.content}</p>
        
        <div className="flex flex-wrap gap-2 mb-4">
          {experience.tags?.map((tag) => (
            <Badge key={tag} variant="secondary" className="text-xs">#{tag}</Badge>
          ))}
        </div>
        
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-1">
              <ThumbsUp className="h-4 w-4" />
              <span>{experience.likes}</span>
            </div>
            <div className="flex items-center gap-1">
              <MessageSquare className="h-4 w-4" />
              <span>{experience.comments}</span>
            </div>
          </div>
          
          <div className="flex gap-2">
            <Button variant="outline" size="sm">Číst celé</Button>
            <Button variant="outline" size="sm">
              <ThumbsUp className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export default ExperiencesSection;
