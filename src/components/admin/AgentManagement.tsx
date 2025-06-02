
import React, { useState } from "react";
import { useAgents } from "@/hooks/useAgents";
import { useUserRoles } from "@/hooks/useUserRoles";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Plus, Pencil, Trash2, Eye, Save, X } from "lucide-react";
import { Agent } from "@/hooks/useAgents";

const AgentManagement = () => {
  const { isAdmin } = useUserRoles();
  const { agents, isLoading, createAgent, updateAgent, deleteAgent } = useAgents();
  const [editingAgent, setEditingAgent] = useState<Agent | null>(null);
  const [isCreating, setIsCreating] = useState(false);
  const [formData, setFormData] = useState<Partial<Agent>>({});

  if (!isAdmin) {
    return (
      <div className="text-center py-8">
        <p className="text-gray-500">Nemáte oprávnění k přístupu k této sekci.</p>
      </div>
    );
  }

  const handleEdit = (agent: Agent) => {
    setEditingAgent(agent);
    setFormData(agent);
    setIsCreating(false);
  };

  const handleCreate = () => {
    setEditingAgent(null);
    setFormData({
      name: '',
      category: '',
      description: '',
      image_url: '',
      video_url: '',
      context: '',
      responses: '',
      speed: '',
      latency: '',
      tokens: 10000,
      max_output_tokens: 4000,
      model_version: '5.2',
      pricing_model: 'Kredit za použití',
      creator: 'AI Lab',
      privacy_level: 'Vysoká',
      data_retention: '30 dní',
    });
    setIsCreating(true);
  };

  const handleSave = async () => {
    if (isCreating) {
      if (formData.name && formData.category) {
        await createAgent(formData as Omit<Agent, 'id' | 'created_at' | 'updated_at'>);
        setIsCreating(false);
        setFormData({});
      }
    } else if (editingAgent) {
      await updateAgent(editingAgent.id, formData);
      setEditingAgent(null);
      setFormData({});
    }
  };

  const handleCancel = () => {
    setEditingAgent(null);
    setIsCreating(false);
    setFormData({});
  };

  const handleDelete = async (agent: Agent) => {
    if (window.confirm(`Opravdu chcete smazat agenta "${agent.name}"?`)) {
      await deleteAgent(agent.id);
    }
  };

  const handleInputChange = (field: keyof Agent, value: string | number) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  if (isLoading) {
    return (
      <div className="text-center py-8">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-t-agent-purple mx-auto mb-4" />
        <p className="text-gray-600">Načítám agenty...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Správa agentů</h2>
        <Button onClick={handleCreate} className="bg-agent-purple hover:bg-agent-purple/90">
          <Plus className="h-4 w-4 mr-2" />
          Přidat agenta
        </Button>
      </div>

      {(isCreating || editingAgent) && (
        <Card className="border-agent-purple/20">
          <CardHeader>
            <CardTitle className="text-agent-purple">
              {isCreating ? 'Nový agent' : `Editace: ${editingAgent?.name}`}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">Název *</label>
                <Input
                  value={formData.name || ''}
                  onChange={(e) => handleInputChange('name', e.target.value)}
                  placeholder="Název agenta"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Kategorie *</label>
                <Input
                  value={formData.category || ''}
                  onChange={(e) => handleInputChange('category', e.target.value)}
                  placeholder="Kategorie"
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium mb-1">Popis</label>
                <Textarea
                  value={formData.description || ''}
                  onChange={(e) => handleInputChange('description', e.target.value)}
                  placeholder="Popis agenta"
                  rows={3}
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">URL obrázku</label>
                <Input
                  value={formData.image_url || ''}
                  onChange={(e) => handleInputChange('image_url', e.target.value)}
                  placeholder="https://..."
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">URL videa</label>
                <Input
                  value={formData.video_url || ''}
                  onChange={(e) => handleInputChange('video_url', e.target.value)}
                  placeholder="https://youtube.com/..."
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Rychlost</label>
                <Input
                  value={formData.speed || ''}
                  onChange={(e) => handleInputChange('speed', e.target.value)}
                  placeholder="Rychlá"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Latence</label>
                <Input
                  value={formData.latency || ''}
                  onChange={(e) => handleInputChange('latency', e.target.value)}
                  placeholder="Nízká (< 200ms)"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Tokeny</label>
                <Input
                  type="number"
                  value={formData.tokens || ''}
                  onChange={(e) => handleInputChange('tokens', parseInt(e.target.value))}
                  placeholder="10000"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Max výstupní tokeny</label>
                <Input
                  type="number"
                  value={formData.max_output_tokens || ''}
                  onChange={(e) => handleInputChange('max_output_tokens', parseInt(e.target.value))}
                  placeholder="4000"
                />
              </div>
            </div>

            <div className="flex gap-2 pt-4">
              <Button onClick={handleSave} className="bg-green-600 hover:bg-green-700">
                <Save className="h-4 w-4 mr-2" />
                Uložit
              </Button>
              <Button onClick={handleCancel} variant="outline">
                <X className="h-4 w-4 mr-2" />
                Zrušit
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      <div className="grid gap-4">
        {agents.map((agent) => (
          <Card key={agent.id} className="hover:shadow-lg transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-lg font-semibold">{agent.name}</h3>
                    <Badge variant="secondary">{agent.category}</Badge>
                  </div>
                  <p className="text-gray-600 mb-2 line-clamp-2">{agent.description}</p>
                  <div className="flex gap-4 text-sm text-gray-500">
                    <span>Rychlost: {agent.speed}</span>
                    <span>Tokeny: {agent.tokens}</span>
                    <span>Vytvořeno: {new Date(agent.created_at).toLocaleDateString('cs-CZ')}</span>
                  </div>
                </div>
                <div className="flex gap-2 ml-4">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => window.open(`/agenti/${agent.id}`, '_blank')}
                  >
                    <Eye className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleEdit(agent)}
                  >
                    <Pencil className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleDelete(agent)}
                    className="text-red-600 hover:text-red-700"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {agents.length === 0 && (
        <Card>
          <CardContent className="text-center py-12">
            <p className="text-gray-500 mb-4">Zatím nejsou vytvořeni žádní agenti.</p>
            <Button onClick={handleCreate} className="bg-agent-purple hover:bg-agent-purple/90">
              <Plus className="h-4 w-4 mr-2" />
              Vytvořit prvního agenta
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default AgentManagement;
