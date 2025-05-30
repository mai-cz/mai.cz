
import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Target, Building, ShoppingCart, Users, BarChart, Plus, Edit, Trash2 } from "lucide-react";
import { useUseCases, UseCase } from "@/hooks/useCommunityData";
import { UseCaseForm } from "@/components/community/forms/UseCaseForm";
import { useUserRoles } from "@/hooks/useUserRoles";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";

const UseCasesSection = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingUseCase, setEditingUseCase] = useState<UseCase | undefined>();
  const { useCases, isLoading, createUseCase, updateUseCase, deleteUseCase } = useUseCases();
  const { isAdmin } = useUserRoles();
  const { toast } = useToast();

  const categories = [
    { id: "all", name: "Všechny", icon: Target },
    { id: "customer-service", name: "Zákaznický servis", icon: Users },
    { id: "finance", name: "Finance", icon: BarChart },
    { id: "sales", name: "Prodej", icon: ShoppingCart },
    { id: "hr", name: "HR", icon: Building }
  ];

  const filteredUseCases = selectedCategory === "all" 
    ? useCases 
    : useCases.filter(useCase => useCase.category === selectedCategory);

  const handleSubmit = async (data: any) => {
    if (editingUseCase) {
      await updateUseCase(editingUseCase.id, data);
    } else {
      await createUseCase(data);
    }
    setEditingUseCase(undefined);
  };

  const handleEdit = (useCase: UseCase) => {
    setEditingUseCase(useCase);
    setIsFormOpen(true);
  };

  const handleDelete = async (id: string) => {
    await deleteUseCase(id);
  };

  const canEditDelete = async (useCase: UseCase) => {
    if (isAdmin) return true;
    
    const { data: { user } } = await supabase.auth.getUser();
    return user?.id === useCase.user_id;
  };

  const openCreateForm = () => {
    setEditingUseCase(undefined);
    setIsFormOpen(true);
  };

  if (isLoading) {
    return <div className="flex justify-center py-8">Načítám use-casy...</div>;
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Target className="h-5 w-5" />
              Reálné use-casy z praxe
            </div>
            <Button size="sm" onClick={openCreateForm}>
              <Plus className="h-4 w-4 mr-2" />
              Přidat use-case
            </Button>
          </CardTitle>
          <p className="text-sm text-muted-foreground">
            Sdílejte konkrétní implementace AI agentů ve vašich firmách včetně ROI a praktických zkušeností
          </p>
        </CardHeader>
      </Card>

      <div className="flex flex-wrap gap-2 mb-6">
        {categories.map((category) => {
          const Icon = category.icon;
          return (
            <Button
              key={category.id}
              variant={selectedCategory === category.id ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedCategory(category.id)}
              className="flex items-center gap-2"
            >
              <Icon className="h-4 w-4" />
              {category.name}
            </Button>
          );
        })}
      </div>

      <div className="grid gap-6">
        {filteredUseCases.map((useCase) => (
          <UseCaseCard 
            key={useCase.id} 
            useCase={useCase} 
            onEdit={handleEdit}
            onDelete={handleDelete}
            canEditDelete={() => canEditDelete(useCase)}
          />
        ))}
        {filteredUseCases.length === 0 && (
          <div className="text-center py-8 text-muted-foreground">
            Zatím zde nejsou žádné use-casy pro vybranou kategorii.
          </div>
        )}
      </div>

      <UseCaseForm
        open={isFormOpen}
        onOpenChange={setIsFormOpen}
        useCase={editingUseCase}
        onSubmit={handleSubmit}
      />
    </div>
  );
};

function UseCaseCard({ useCase, onEdit, onDelete, canEditDelete }: {
  useCase: UseCase;
  onEdit: (useCase: UseCase) => void;
  onDelete: (id: string) => void;
  canEditDelete: () => Promise<boolean>;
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
    <Card className="hover:shadow-md transition-shadow">
      <CardHeader>
        <div className="flex justify-between items-start">
          <div className="flex-1">
            <CardTitle className="text-lg mb-2">{useCase.title}</CardTitle>
            <p className="text-sm text-muted-foreground mb-3">{useCase.description}</p>
            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              <span>🏢 {useCase.company}</span>
            </div>
          </div>
          {showActions && (
            <div className="flex gap-2">
              <Button variant="outline" size="sm" onClick={() => onEdit(useCase)}>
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
                    <AlertDialogTitle>Smazat use-case</AlertDialogTitle>
                    <AlertDialogDescription>
                      Opravdu chcete smazat tento use-case? Tato akce je nevratná.
                    </AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogCancel>Zrušit</AlertDialogCancel>
                    <AlertDialogAction onClick={() => onDelete(useCase.id)}>
                      Smazat
                    </AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            </div>
          )}
        </div>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
          <div className="bg-green-50 p-3 rounded-lg">
            <p className="text-sm font-medium text-green-800">ROI</p>
            <p className="text-lg font-bold text-green-900">{useCase.roi}</p>
          </div>
          <div className="bg-blue-50 p-3 rounded-lg">
            <p className="text-sm font-medium text-blue-800">Doba implementace</p>
            <p className="text-lg font-bold text-blue-900">{useCase.time_to_implement}</p>
          </div>
          <div className="bg-purple-50 p-3 rounded-lg">
            <p className="text-sm font-medium text-purple-800">Reakce komunity</p>
            <p className="text-lg font-bold text-purple-900">❤️ {useCase.likes} 💬 {useCase.comments}</p>
          </div>
        </div>
        
        <div className="flex flex-wrap gap-2 mb-4">
          {useCase.tags?.map((tag) => (
            <Badge key={tag} variant="secondary">#{tag}</Badge>
          ))}
        </div>
        
        <div className="flex gap-2">
          <Button variant="outline" size="sm">Zobrazit detail</Button>
          <Button variant="outline" size="sm">Kontaktovat autora</Button>
        </div>
      </CardContent>
    </Card>
  );
}

export default UseCasesSection;
