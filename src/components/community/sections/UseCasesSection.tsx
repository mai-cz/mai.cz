
import { useState } from "react";
import { useUseCases, UseCase } from "@/hooks/useCommunityData";
import { useUserRoles } from "@/hooks/useUserRoles";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Plus, Target, Users, BarChart, ShoppingCart, Building, Edit, Trash2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { UseCaseForm } from "../forms/UseCaseForm";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";

// Temporary UseCaseCard component with premium styling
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
    <Card className="group hover:shadow-xl transition-all duration-300 border-0 shadow-lg bg-gradient-to-br from-white to-gray-50/30 dark:from-gray-900 dark:to-gray-800/30">
      <CardContent className="p-8">
        <div className="flex justify-between items-start mb-6">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-4">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white leading-tight">{useCase.title}</h3>
              {useCase.category && (
                <Badge className="bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 border-blue-200 dark:border-blue-800">
                  {useCase.category}
                </Badge>
              )}
            </div>
            <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-4">{useCase.description}</p>
            {useCase.company && (
              <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
                <Building className="h-4 w-4" />
                <span>{useCase.company}</span>
              </div>
            )}
          </div>
          {showActions && (
            <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
              <Button variant="outline" size="sm" onClick={() => onEdit(useCase)} className="hover:bg-blue-50 hover:border-blue-200">
                <Edit className="h-4 w-4" />
              </Button>
              <AlertDialog>
                <AlertDialogTrigger asChild>
                  <Button variant="outline" size="sm" className="hover:bg-red-50 hover:border-red-200">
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
                    <AlertDialogAction onClick={() => onDelete(useCase.id)} className="bg-red-600 hover:bg-red-700">
                      Smazat
                    </AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            </div>
          )}
        </div>

        {(useCase.roi || useCase.time_to_implement) && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            {useCase.roi && (
              <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-xl border border-green-200 dark:border-green-800">
                <p className="text-sm font-medium text-green-800 dark:text-green-300 mb-1">ROI</p>
                <p className="text-lg font-bold text-green-900 dark:text-green-200">{useCase.roi}</p>
              </div>
            )}
            {useCase.time_to_implement && (
              <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-xl border border-blue-200 dark:border-blue-800">
                <p className="text-sm font-medium text-blue-800 dark:text-blue-300 mb-1">Doba implementace</p>
                <p className="text-lg font-bold text-blue-900 dark:text-blue-200">{useCase.time_to_implement}</p>
              </div>
            )}
          </div>
        )}
        
        {useCase.tags && useCase.tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-4">
            {useCase.tags.map((tag) => (
              <Badge key={tag} variant="secondary" className="bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300">
                #{tag}
              </Badge>
            ))}
          </div>
        )}
        
        <div className="flex items-center justify-between pt-4 border-t border-gray-200 dark:border-gray-700">
          <div className="flex items-center gap-4 text-sm text-gray-500 dark:text-gray-400">
            <span>❤️ {useCase.likes || 0}</span>
            <span>💬 {useCase.comments || 0}</span>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" className="text-blue-600 hover:bg-blue-50 hover:border-blue-200">
              Zobrazit detail
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

const UseCasesSection = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingUseCase, setEditingUseCase] = useState<UseCase | undefined>();
  const { useCases, isLoading, createUseCase, updateUseCase, deleteUseCase } = useUseCases();
  const { isAdmin } = useUserRoles();

  const categories = [
    { id: "all", name: "Všechny", icon: Target, color: "bg-blue-50 hover:bg-blue-100 text-blue-700 border-blue-200 dark:bg-blue-950/30 dark:hover:bg-blue-900/50 dark:text-blue-300 dark:border-blue-800" },
    { id: "customer-service", name: "Zákaznický servis", icon: Users, color: "bg-green-50 hover:bg-green-100 text-green-700 border-green-200 dark:bg-green-950/30 dark:hover:bg-green-900/50 dark:text-green-300 dark:border-green-800" },
    { id: "finance", name: "Finance", icon: BarChart, color: "bg-orange-50 hover:bg-orange-100 text-orange-700 border-orange-200 dark:bg-orange-950/30 dark:hover:bg-orange-900/50 dark:text-orange-300 dark:border-orange-800" },
    { id: "sales", name: "Prodej", icon: ShoppingCart, color: "bg-purple-50 hover:bg-purple-100 text-purple-700 border-purple-200 dark:bg-purple-950/30 dark:hover:bg-purple-900/50 dark:text-purple-300 dark:border-purple-800" },
    { id: "hr", name: "HR", icon: Building, color: "bg-pink-50 hover:bg-pink-100 text-pink-700 border-pink-200 dark:bg-pink-950/30 dark:hover:bg-pink-900/50 dark:text-pink-300 dark:border-pink-800" }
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
    <div className="space-y-8">
      {/* Header Section with enhanced styling */}
      <Card className="border-0 shadow-lg bg-gradient-to-br from-white to-gray-50/50 dark:from-gray-900 dark:to-gray-800/50">
        <CardHeader className="pb-6">
          <CardTitle className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-xl">
                <Target className="h-6 w-6 text-blue-600 dark:text-blue-400" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-gray-900 dark:text-white">Reálné use-casy z praxe</h2>
                <p className="text-sm text-muted-foreground mt-1">
                  Sdílejte konkrétní implementace AI agentů ve vašich firmách včetně ROI a praktických zkušeností
                </p>
              </div>
            </div>
            <Button 
              size="sm" 
              onClick={openCreateForm}
              className="bg-blue-600 hover:bg-blue-700 text-white shadow-md hover:shadow-lg transition-all duration-200"
            >
              <Plus className="h-4 w-4 mr-2" />
              Přidat use-case
            </Button>
          </CardTitle>
        </CardHeader>
      </Card>

      {/* Premium Category Filters */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Kategorie</h3>
        <div className="flex flex-wrap gap-3">
          {categories.map((category) => {
            const Icon = category.icon;
            const isSelected = selectedCategory === category.id;
            return (
              <Button
                key={category.id}
                variant="outline"
                size="lg"
                onClick={() => setSelectedCategory(category.id)}
                className={`
                  group relative flex items-center gap-3 px-6 py-3 h-auto min-h-[50px] 
                  rounded-xl border-2 font-medium transition-all duration-300 ease-out
                  ${isSelected 
                    ? 'bg-blue-600 text-white border-blue-600 shadow-lg shadow-blue-600/25 scale-[1.02] transform' 
                    : `${category.color} border-current hover:scale-[1.01] transform shadow-sm hover:shadow-md`
                  }
                `}
              >
                <Icon className={`h-5 w-5 transition-transform duration-300 ${isSelected ? 'scale-110' : ''}`} />
                <span className="text-sm font-semibold">{category.name}</span>
                
                {/* Selection indicator */}
                {isSelected && (
                  <div className="absolute inset-0 bg-blue-400 rounded-xl opacity-20 blur-lg transform scale-110" />
                )}
              </Button>
            );
          })}
        </div>
      </div>

      {/* Use Cases Grid with enhanced spacing */}
      <div className="grid gap-8">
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
          <div className="text-center py-16">
            <div className="w-16 h-16 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-4">
              <Target className="h-8 w-8 text-gray-400" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
              Zatím zde nejsou žádné use-casy
            </h3>
            <p className="text-gray-500 dark:text-gray-400 max-w-md mx-auto">
              {selectedCategory === "all" 
                ? "Buďte první, kdo sdílí svou zkušenost s implementací AI agentů." 
                : "Pro vybranou kategorii zatím nejsou k dispozici žádné use-casy."
              }
            </p>
            <Button 
              onClick={openCreateForm}
              className="mt-6 bg-blue-600 hover:bg-blue-700 text-white"
            >
              <Plus className="h-4 w-4 mr-2" />
              Přidat první use-case
            </Button>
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

export default UseCasesSection;
