import { useParams, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { ChevronLeft, Save, Edit, Eye, Trash2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useUserRoles } from "@/hooks/useUserRoles";
import { useToast } from "@/hooks/use-toast";
import { Tables } from "@/integrations/supabase/types";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";

type Agent = Tables<"agents">;

const AgentDetailAdmin = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [agent, setAgent] = useState<Agent | null>(null);
  const { isAdmin, isLoading: rolesLoading } = useUserRoles();
  const [isEditing, setIsEditing] = useState(false);
  
  // Editovací stav pro všechny pole
  const [editData, setEditData] = useState<Partial<Agent>>({});

  // Kontrola admin role
  useEffect(() => {
    if (!rolesLoading && !isAdmin) {
      toast({
        title: "Přístup odepřen",
        description: "Nemáte oprávnění pro přístup k této stránce.",
        variant: "destructive"
      });
      navigate("/administrace");
    }
  }, [isAdmin, rolesLoading, navigate, toast]);

  // Načtení dat agenta
  useEffect(() => {
    const fetchAgent = async () => {
      if (!slug) return;
      try {
        setIsLoading(true);
        const { data, error } = await supabase
          .from("agents")
          .select("*")
          .eq("slug", slug)
          .single();
        
        if (error) {
          throw error;
        }
        
        if (data) {
          setAgent(data);
          setEditData(data);
        } else {
          toast({
            title: "Agent nenalezen",
            description: "Požadovaný agent nebyl nalezen v databázi.",
            variant: "destructive"
          });
          navigate("/administrace");
        }
      } catch (error) {
        console.error("Error fetching agent:", error);
        toast({
          title: "Chyba při načítání",
          description: "Nepodařilo se načíst data agenta.",
          variant: "destructive"
        });
        navigate("/administrace");
      } finally {
        setIsLoading(false);
      }
    };

    if (isAdmin && !rolesLoading) {
      fetchAgent();
    }
  }, [slug, isAdmin, rolesLoading, navigate, toast]);

  // Uložení změn
  const handleSave = async () => {
    if (!agent || !editData) return;
    
    try {
      setIsSaving(true);
      
      const { error } = await supabase
        .from("agents")
        .update({
          ...editData,
          updated_at: new Date().toISOString()
        })
        .eq("id", agent.id);

      if (error) {
        throw error;
      }

      setAgent({ ...agent, ...editData });
      setIsEditing(false);
      
      toast({
        title: "Úspěšně uloženo",
        description: "Změny agenta byly úspěšně uloženy.",
      });
    } catch (error) {
      console.error("Error saving agent:", error);
      toast({
        title: "Chyba při ukládání",
        description: "Nepodařilo se uložit změny.",
        variant: "destructive"
      });
    } finally {
      setIsSaving(false);
    }
  };

  // Zrušení úprav
  const handleCancel = () => {
    setEditData(agent || {});
    setIsEditing(false);
  };

  // Smazání agenta
  const handleDelete = async () => {
    if (!agent) return;
    
    const confirmDelete = window.confirm(
      `Opravdu chcete smazat agenta "${agent.name}"? Tato akce nelze vrátit zpět.`
    );
    
    if (!confirmDelete) return;

    try {
      const { error } = await supabase
        .from("agents")
        .delete()
        .eq("id", agent.id);

      if (error) {
        throw error;
      }

      toast({
        title: "Agent smazán",
        description: "Agent byl úspěšně smazán.",
      });
      
      navigate("/administrace");
    } catch (error) {
      console.error("Error deleting agent:", error);
      toast({
        title: "Chyba při mazání",
        description: "Nepodařilo se smazat agenta.",
        variant: "destructive"
      });
    }
  };

  const updateEditData = (field: keyof Agent, value: any) => {
    setEditData(prev => ({ ...prev, [field]: value }));
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-grow flex items-center justify-center">
          <div className="text-center">
            <div className="h-8 w-8 animate-spin rounded-full border-4 border-t-agent-purple mx-auto mb-4" />
            <p className="text-gray-600">Načítám data agenta...</p>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  if (!agent) {
    return null;
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow bg-gray-50/60">
        <div className="container py-8 px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center gap-4 mb-4">
              <Button 
                variant="outline" 
                onClick={() => navigate("/administrace")}
                className="flex items-center gap-2"
              >
                <ChevronLeft className="h-4 w-4" />
                Zpět na administraci
              </Button>
              
              <div className="flex-1" />
              
              {!isEditing ? (
                <div className="flex gap-2">
                  <Button
                    onClick={() => setIsEditing(true)}
                    className="flex items-center gap-2"
                  >
                    <Edit className="h-4 w-4" />
                    Upravit
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => window.open(`/agent/${agent.slug}`, '_blank')}
                    className="flex items-center gap-2"
                  >
                    <Eye className="h-4 w-4" />
                    Zobrazit
                  </Button>
                  <Button
                    variant="destructive"
                    onClick={handleDelete}
                    className="flex items-center gap-2"
                  >
                    <Trash2 className="h-4 w-4" />
                    Smazat
                  </Button>
                </div>
              ) : (
                <div className="flex gap-2">
                  <Button
                    onClick={handleSave}
                    disabled={isSaving}
                    className="flex items-center gap-2"
                  >
                    <Save className="h-4 w-4" />
                    {isSaving ? "Ukládám..." : "Uložit"}
                  </Button>
                  <Button
                    variant="outline"
                    onClick={handleCancel}
                    disabled={isSaving}
                  >
                    Zrušit
                  </Button>
                </div>
              )}
            </div>
            
            <div className="flex items-center gap-4">
              <h1 className="text-3xl font-bold">{agent.name}</h1>
              <Badge 
                variant="secondary" 
                style={{ backgroundColor: agent.color, color: 'white' }}
              >
                {agent.category}
              </Badge>
            </div>
          </div>

          {/* Obsah */}
          <Tabs defaultValue="basic" className="space-y-6">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="basic">Základní údaje</TabsTrigger>
              <TabsTrigger value="details">Detaily</TabsTrigger>
              <TabsTrigger value="metrics">Metriky</TabsTrigger>
              <TabsTrigger value="metadata">Metadata</TabsTrigger>
            </TabsList>

            {/* Základní údaje */}
            <TabsContent value="basic">
              <Card>
                <CardHeader>
                  <CardTitle>Základní informace</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="name">Název</Label>
                      {isEditing ? (
                        <Input
                          id="name"
                          value={editData.name || ''}
                          onChange={(e) => updateEditData('name', e.target.value)}
                          placeholder="Název agenta"
                        />
                      ) : (
                        <p className="text-sm font-medium">{agent.name}</p>
                      )}
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="slug">Slug</Label>
                      {isEditing ? (
                        <Input
                          id="slug"
                          value={editData.slug || ''}
                          onChange={(e) => updateEditData('slug', e.target.value)}
                          placeholder="agent-slug"
                        />
                      ) : (
                        <p className="text-sm font-medium">{agent.slug}</p>
                      )}
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="category">Kategorie</Label>
                      {isEditing ? (
                        <Input
                          id="category"
                          value={editData.category || ''}
                          onChange={(e) => updateEditData('category', e.target.value)}
                          placeholder="Kategorie"
                        />
                      ) : (
                        <p className="text-sm font-medium">{agent.category}</p>
                      )}
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="color">Barva</Label>
                      {isEditing ? (
                        <div className="flex gap-2">
                          <Input
                            id="color"
                            type="color"
                            value={editData.color || '#000000'}
                            onChange={(e) => updateEditData('color', e.target.value)}
                            className="w-16 h-10 p-1"
                          />
                          <Input
                            value={editData.color || ''}
                            onChange={(e) => updateEditData('color', e.target.value)}
                            placeholder="#000000"
                          />
                        </div>
                      ) : (
                        <div className="flex items-center gap-2">
                          <div 
                            className="w-6 h-6 rounded border"
                            style={{ backgroundColor: agent.color }}
                          />
                          <p className="text-sm font-medium">{agent.color}</p>
                        </div>
                      )}
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="image_url">URL obrázku</Label>
                      {isEditing ? (
                        <Input
                          id="image_url"
                          value={editData.image_url || ''}
                          onChange={(e) => updateEditData('image_url', e.target.value)}
                          placeholder="https://..."
                        />
                      ) : (
                        <p className="text-sm font-medium">{agent.image_url}</p>
                      )}
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="target_audience">Cílová skupina</Label>
                      {isEditing ? (
                        <Input
                          id="target_audience"
                          value={editData.target_audience || ''}
                          onChange={(e) => updateEditData('target_audience', e.target.value)}
                          placeholder="Cílová skupina"
                        />
                      ) : (
                        <p className="text-sm font-medium">{agent.target_audience}</p>
                      )}
                    </div>
                  </div>

                  <Separator />

                  <div className="space-y-2">
                    <Label htmlFor="description">Popis</Label>
                    {isEditing ? (
                      <Textarea
                        id="description"
                        value={editData.description || ''}
                        onChange={(e) => updateEditData('description', e.target.value)}
                        placeholder="Popis agenta"
                        rows={4}
                      />
                    ) : (
                      <p className="text-sm">{agent.description}</p>
                    )}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Detaily */}
            <TabsContent value="details">
              <Card>
                <CardHeader>
                  <CardTitle>Detailní informace</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="features">Funkce</Label>
                    {isEditing ? (
                      <Textarea
                        id="features"
                        value={editData.features || ''}
                        onChange={(e) => updateEditData('features', e.target.value)}
                        placeholder="Seznam funkcí agenta"
                        rows={4}
                      />
                    ) : (
                      <p className="text-sm">{agent.features}</p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="inputs">Vstupy</Label>
                    {isEditing ? (
                      <Textarea
                        id="inputs"
                        value={editData.inputs || ''}
                        onChange={(e) => updateEditData('inputs', e.target.value)}
                        placeholder="Typy vstupů"
                        rows={3}
                      />
                    ) : (
                      <p className="text-sm">{agent.inputs}</p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="outputs">Výstupy</Label>
                    {isEditing ? (
                      <Textarea
                        id="outputs"
                        value={editData.outputs || ''}
                        onChange={(e) => updateEditData('outputs', e.target.value)}
                        placeholder="Typy výstupů"
                        rows={3}
                      />
                    ) : (
                      <p className="text-sm">{agent.outputs}</p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="use_cases">Případy použití</Label>
                    {isEditing ? (
                      <Textarea
                        id="use_cases"
                        value={editData.use_cases || ''}
                        onChange={(e) => updateEditData('use_cases', e.target.value)}
                        placeholder="Případy použití"
                        rows={4}
                      />
                    ) : (
                      <p className="text-sm">{agent.use_cases}</p>
                    )}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Metriky */}
            <TabsContent value="metrics">
              <Card>
                <CardHeader>
                  <CardTitle>Metriky a výkonnost</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="roi">ROI (%)</Label>
                      {isEditing ? (
                        <Input
                          id="roi"
                          type="number"
                          step="0.1"
                          value={editData.roi || ''}
                          onChange={(e) => updateEditData('roi', parseFloat(e.target.value))}
                          placeholder="0.0"
                        />
                      ) : (
                        <p className="text-sm font-medium">{agent.roi}%</p>
                      )}
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="time_savings_per_month">Úspora času (hod/měsíc)</Label>
                      {isEditing ? (
                        <Input
                          id="time_savings_per_month"
                          type="number"
                          value={editData.time_savings_per_month || ''}
                          onChange={(e) => updateEditData('time_savings_per_month', parseInt(e.target.value))}
                          placeholder="0"
                        />
                      ) : (
                        <p className="text-sm font-medium">{agent.time_savings_per_month} hodin</p>
                      )}
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="money_savings_per_month">Úspora peněz (Kč/měsíc)</Label>
                      {isEditing ? (
                        <Input
                          id="money_savings_per_month"
                          type="number"
                          value={editData.money_savings_per_month || ''}
                          onChange={(e) => updateEditData('money_savings_per_month', parseInt(e.target.value))}
                          placeholder="0"
                        />
                      ) : (
                        <p className="text-sm font-medium">{agent.money_savings_per_month} Kč</p>
                      )}
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="rating">Hodnocení</Label>
                      {isEditing ? (
                        <Input
                          id="rating"
                          type="number"
                          step="0.1"
                          min="0"
                          max="5"
                          value={editData.rating || ''}
                          onChange={(e) => updateEditData('rating', parseFloat(e.target.value))}
                          placeholder="0.0"
                        />
                      ) : (
                        <p className="text-sm font-medium">{agent.rating || 'N/A'}/5</p>
                      )}
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="usage_count">Počet použití</Label>
                      {isEditing ? (
                        <Input
                          id="usage_count"
                          type="number"
                          value={editData.usage_count || ''}
                          onChange={(e) => updateEditData('usage_count', parseInt(e.target.value))}
                          placeholder="0"
                        />
                      ) : (
                        <p className="text-sm font-medium">{agent.usage_count || 0}</p>
                      )}
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="views">Zobrazení</Label>
                      {isEditing ? (
                        <Input
                          id="views"
                          type="number"
                          value={editData.views || ''}
                          onChange={(e) => updateEditData('views', parseInt(e.target.value))}
                          placeholder="0"
                        />
                      ) : (
                        <p className="text-sm font-medium">{agent.views}</p>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Metadata */}
            <TabsContent value="metadata">
              <Card>
                <CardHeader>
                  <CardTitle>Metadata a systémové informace</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label>ID</Label>
                      <p className="text-sm font-mono bg-gray-100 p-2 rounded">{agent.id}</p>
                    </div>

                    <div className="space-y-2">
                      <Label>Slug</Label>
                      <p className="text-sm font-mono bg-gray-100 p-2 rounded">{agent.slug}</p>
                    </div>

                    <div className="space-y-2">
                      <Label>Vytvořeno</Label>
                      <p className="text-sm">{new Date(agent.created_at || '').toLocaleString('cs-CZ')}</p>
                    </div>

                    <div className="space-y-2">
                      <Label>Aktualizováno</Label>
                      <p className="text-sm">{new Date(agent.updated_at || '').toLocaleString('cs-CZ')}</p>
                    </div>
                  </div>

                  <Separator />

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="p-4 bg-blue-50 rounded-lg">
                      <h4 className="font-medium text-blue-900 mb-2">Celkové zobrazení</h4>
                      <p className="text-2xl font-bold text-blue-600">{agent.views}</p>
                    </div>
                    <div className="p-4 bg-green-50 rounded-lg">
                      <h4 className="font-medium text-green-900 mb-2">Hodnocení</h4>
                      <p className="text-2xl font-bold text-green-600">{agent.rating || 'N/A'}/5</p>
                    </div>
                    <div className="p-4 bg-purple-50 rounded-lg">
                      <h4 className="font-medium text-purple-900 mb-2">Využití</h4>
                      <p className="text-2xl font-bold text-purple-600">{agent.usage_count || 0}×</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default AgentDetailAdmin; 