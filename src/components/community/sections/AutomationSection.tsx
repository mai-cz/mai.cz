
import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Zap, Code, Download, GitBranch, Star, Plus, Edit, Trash2 } from "lucide-react";
import { useAutomations, Automation } from "@/hooks/useCommunityData";
import { AutomationForm } from "@/components/community/forms/AutomationForm";
import { useUserRoles } from "@/hooks/useUserRoles";
import { supabase } from "@/integrations/supabase/client";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";

const AutomationSection = () => {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingAutomation, setEditingAutomation] = useState<Automation | undefined>();
  const { automations, isLoading, createAutomation, updateAutomation, deleteAutomation } = useAutomations();
  const { isAdmin } = useUserRoles();

  const handleSubmit = async (data: any) => {
    if (editingAutomation) {
      await updateAutomation(editingAutomation.id, data);
    } else {
      await createAutomation(data);
    }
    setEditingAutomation(undefined);
  };

  const handleEdit = (automation: Automation) => {
    setEditingAutomation(automation);
    setIsFormOpen(true);
  };

  const handleDelete = async (id: string) => {
    await deleteAutomation(id);
  };

  const canEditDelete = async (automation: Automation) => {
    if (isAdmin) return true;
    
    const { data: { user } } = await supabase.auth.getUser();
    return user?.id === automation.user_id;
  };

  const openCreateForm = () => {
    setEditingAutomation(undefined);
    setIsFormOpen(true);
  };

  const getComplexityColor = (complexity: string) => {
    const colors = {
      "Začátečník": "bg-green-100 text-green-800",
      "Středně pokročilý": "bg-orange-100 text-orange-800",
      "Pokročilý": "bg-red-100 text-red-800"
    };
    return colors[complexity as keyof typeof colors] || "bg-gray-100 text-gray-800";
  };

  if (isLoading) {
    return <div className="flex justify-center py-8">Načítám automatizace...</div>;
  }

  return (
    <div className="space-y-8">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Zap className="h-5 w-5" />
              Automatizační šablony a workflows
            </div>
            <Button size="sm" onClick={openCreateForm}>
              <Plus className="h-4 w-4 mr-2" />
              Přidat šablonu
            </Button>
          </CardTitle>
          <p className="text-sm text-muted-foreground">
            Hotové kódové šablony, workflows a návody pro rychlou implementaci AI automatizace
          </p>
        </CardHeader>
      </Card>

      {/* Templates Section */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold flex items-center gap-2">
          <Code className="h-5 w-5" />
          Kódové šablony
        </h3>
        
        <div className="grid gap-6">
          {automations.map((automation) => (
            <AutomationCard
              key={automation.id}
              automation={automation}
              onEdit={handleEdit}
              onDelete={handleDelete}
              canEditDelete={() => canEditDelete(automation)}
              getComplexityColor={getComplexityColor}
            />
          ))}
          {automations.length === 0 && (
            <div className="text-center py-8 text-muted-foreground">
              Zatím zde nejsou žádné automatizace. Přidejte první šablonu!
            </div>
          )}
        </div>
      </div>

      <AutomationForm
        open={isFormOpen}
        onOpenChange={setIsFormOpen}
        automation={editingAutomation}
        onSubmit={handleSubmit}
      />
    </div>
  );
};

function AutomationCard({ automation, onEdit, onDelete, canEditDelete, getComplexityColor }: {
  automation: Automation;
  onEdit: (automation: Automation) => void;
  onDelete: (id: string) => void;
  canEditDelete: () => Promise<boolean>;
  getComplexityColor: (complexity: string) => string;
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
            <CardTitle className="text-lg mb-2">{automation.title}</CardTitle>
            <p className="text-sm text-muted-foreground mb-3">{automation.description}</p>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <span>👤 Autor</span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Star className="h-4 w-4 text-yellow-500 fill-current" />
            <span className="text-sm font-medium">{automation.rating}</span>
            {showActions && (
              <div className="flex gap-2 ml-4">
                <Button variant="outline" size="sm" onClick={() => onEdit(automation)}>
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
                      <AlertDialogTitle>Smazat automatizaci</AlertDialogTitle>
                      <AlertDialogDescription>
                        Opravdu chcete smazat tuto automatizaci? Tato akce je nevratná.
                      </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                      <AlertDialogCancel>Zrušit</AlertDialogCancel>
                      <AlertDialogAction onClick={() => onDelete(automation.id)}>
                        Smazat
                      </AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>
              </div>
            )}
          </div>
        </div>
      </CardHeader>
      
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
          <div className="bg-gray-50 p-3 rounded-lg">
            <p className="text-sm font-medium text-gray-600">Složitost</p>
            <Badge className={getComplexityColor(automation.complexity)}>
              {automation.complexity}
            </Badge>
          </div>
          <div className="bg-gray-50 p-3 rounded-lg">
            <p className="text-sm font-medium text-gray-600">Jazyk</p>
            <p className="font-semibold">{automation.language}</p>
          </div>
          <div className="bg-gray-50 p-3 rounded-lg">
            <p className="text-sm font-medium text-gray-600">Framework</p>
            <p className="font-semibold">{automation.framework}</p>
          </div>
          <div className="bg-gray-50 p-3 rounded-lg">
            <p className="text-sm font-medium text-gray-600">Čas setup</p>
            <p className="font-semibold">{automation.estimated_time}</p>
          </div>
        </div>
        
        <div className="mb-4">
          <p className="text-sm font-medium mb-2">Klíčové funkce:</p>
          <div className="flex flex-wrap gap-2">
            {automation.features?.map((feature) => (
              <Badge key={feature} variant="outline" className="text-xs">
                ✓ {feature}
              </Badge>
            ))}
          </div>
        </div>
        
        <div className="flex flex-wrap gap-2 mb-4">
          {automation.tags?.map((tag) => (
            <Badge key={tag} variant="secondary">#{tag}</Badge>
          ))}
        </div>
        
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-1">
              <Download className="h-4 w-4" />
              <span>{automation.downloads?.toLocaleString()} stažení</span>
            </div>
          </div>
          
          <div className="flex gap-2">
            <Button variant="outline" size="sm">
              <GitBranch className="h-4 w-4 mr-2" />
              Zobrazit kód
            </Button>
            <Button size="sm">
              <Download className="h-4 w-4 mr-2" />
              Stáhnout
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export default AutomationSection;
