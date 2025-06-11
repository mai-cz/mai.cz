import React, { useState, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Trash2, Upload, FileText, AlertCircle, CheckCircle } from 'lucide-react';
import { supabase } from '@/lib/supabase';

interface KnowledgeItem {
  id: string;
  title: string;
  content: string;
  file_url?: string;
  tags: string[];
  created_at: string;
}

interface ChatbotConfigType {
  id: string;
  name: string;
  description: string;
  system_prompt: string;
  temperature: number;
  max_tokens: number;
  is_active: boolean;
}

export default function ChatbotConfig() {
  const [config, setConfig] = useState<ChatbotConfigType | null>(null);
  const [knowledgeBase, setKnowledgeBase] = useState<KnowledgeItem[]>([]);
  const [uploading, setUploading] = useState(false);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState<{ text: string; type: 'success' | 'error' } | null>(null);

  useEffect(() => {
    loadConfig();
    loadKnowledgeBase();
  }, []);

  const loadConfig = async () => {
    try {
      const { data, error } = await supabase
        .from('chatbot_config')
        .select('*')
        .eq('is_active', true)
        .single();

      if (error && error.code !== 'PGRST116') {
        console.log('Config load error:', error);
        setConfig(null);
        return;
      }
      
      if (data) {
        setConfig(data);
      } else {
        // Create default config if none exists
        const defaultConfig = {
          name: 'MAI Assistant',
          description: 'AI asistent pro platformu MAI',
          system_prompt: 'Jsi AI asistent pro platformu MAI. Pomáháš uživatelům s navigací, odpovídáš na otázky a poskytuje podporu.',
          temperature: 0.7,
          max_tokens: 500,
          is_active: true
        };
        
        const { data: newConfig, error: createError } = await supabase
          .from('chatbot_config')
          .insert(defaultConfig)
          .select()
          .single();
          
        if (createError) {
          console.error('Error creating config:', createError);
          setConfig(null);
        } else {
          setConfig(newConfig);
        }
      }
    } catch (error) {
      console.error('Error loading config:', error);
      setConfig(null);
    }
    setLoading(false);
  };

  const loadKnowledgeBase = async () => {
    try {
      const { data, error } = await supabase
        .from('chatbot_knowledge_base')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) {
        console.error('Error loading knowledge base:', error);
        return;
      }

      setKnowledgeBase(data || []);
    } catch (error) {
      console.error('Error loading knowledge base:', error);
    }
  };

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    // Only allow text files and PDFs
    const allowedTypes = ['text/plain', 'application/pdf', 'text/markdown', 'text/csv'];
    if (!allowedTypes.includes(file.type)) {
      showMessage('Podporované jsou pouze textové soubory (.txt, .md, .csv) a PDF', 'error');
      return;
    }

    setUploading(true);

    try {
      // Upload file to Supabase Storage
      const fileExt = file.name.split('.').pop();
      const fileName = `${Date.now()}.${fileExt}`;
      const filePath = `chatbot-knowledge/${fileName}`;

      const { error: uploadError } = await supabase.storage
        .from('uploads')
        .upload(filePath, file);

      if (uploadError) {
        throw uploadError;
      }

      // Get public URL
      const { data: { publicUrl } } = supabase.storage
        .from('uploads')
        .getPublicUrl(filePath);

      // Extract text content from file
      let content = '';
      if (file.type === 'text/plain' || file.type === 'text/markdown' || file.type === 'text/csv') {
        content = await file.text();
      } else if (file.type === 'application/pdf') {
        content = 'PDF soubor - obsah bude extrahován automaticky';
      }

      // Save to knowledge base
      const { error: dbError } = await supabase
        .from('chatbot_knowledge_base')
        .insert({
          title: file.name,
          content: content,
          file_url: publicUrl,
          tags: [fileExt || 'unknown']
        });

      if (dbError) {
        throw dbError;
      }

      showMessage('Soubor byl úspěšně nahrán a přidán do znalostní báze', 'success');
      loadKnowledgeBase();
      
      // Reset file input
      event.target.value = '';
    } catch (error) {
      console.error('Upload error:', error);
      showMessage('Chyba při nahrávání souboru', 'error');
    } finally {
      setUploading(false);
    }
  };

  const deleteKnowledgeItem = async (item: KnowledgeItem) => {
    try {
      // Delete from database
      const { error } = await supabase
        .from('chatbot_knowledge_base')
        .delete()
        .eq('id', item.id);

      if (error) {
        throw error;
      }

      // Delete file from storage if exists
      if (item.file_url) {
        const filePath = item.file_url.split('/').pop();
        if (filePath) {
          await supabase.storage
            .from('uploads')
            .remove([`chatbot-knowledge/${filePath}`]);
        }
      }

      showMessage('Položka byla úspěšně smazána', 'success');
      loadKnowledgeBase();
    } catch (error) {
      console.error('Delete error:', error);
      showMessage('Chyba při mazání položky', 'error');
    }
  };

  const showMessage = (text: string, type: 'success' | 'error') => {
    setMessage({ text, type });
    setTimeout(() => setMessage(null), 5000);
  };

  const updateConfig = async (updates: Partial<ChatbotConfigType>) => {
    if (!config) return;

    try {
      const { error } = await supabase
        .from('chatbot_config')
        .update(updates)
        .eq('id', config.id);

      if (error) {
        throw error;
      }

      setConfig({ ...config, ...updates });
      showMessage('Konfigurace byla uložena', 'success');
    } catch (error) {
      console.error('Config update error:', error);
      showMessage('Chyba při ukládání konfigurace', 'error');
    }
  };

  if (loading) {
    return <div className="p-6">Načítání...</div>;
  }

  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">Konfigurace Chatbota</h1>
      </div>

      {message && (
        <div className={`p-4 rounded-lg flex items-center space-x-2 ${
          message.type === 'success' ? 'bg-green-50 text-green-800' : 'bg-red-50 text-red-800'
        }`}>
          {message.type === 'success' ? <CheckCircle size={16} /> : <AlertCircle size={16} />}
          <span>{message.text}</span>
        </div>
      )}

      {/* Základní konfigurace */}
      <Card>
        <CardHeader>
          <CardTitle>Základní nastavení</CardTitle>
          <CardDescription>
            Konfigurace chování AI asistenta
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="name">Název chatbota</Label>
            <Input
              id="name"
              value={config?.name || ''}
              onChange={(e) => updateConfig({ name: e.target.value })}
              placeholder="Název chatbota"
            />
          </div>

          <div>
            <Label htmlFor="description">Popis</Label>
            <Input
              id="description"
              value={config?.description || ''}
              onChange={(e) => updateConfig({ description: e.target.value })}
              placeholder="Stručný popis chatbota"
            />
          </div>

          <div>
            <Label htmlFor="system_prompt">Systémová zpráva</Label>
            <Textarea
              id="system_prompt"
              value={config?.system_prompt || ''}
              onChange={(e) => updateConfig({ system_prompt: e.target.value })}
              placeholder="Instrukce pro chování AI asistenta"
              rows={4}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="temperature">Kreativita (0-1)</Label>
              <Input
                id="temperature"
                type="number"
                min="0"
                max="1"
                step="0.1"
                value={config?.temperature || 0.7}
                onChange={(e) => updateConfig({ temperature: parseFloat(e.target.value) })}
              />
            </div>

            <div>
              <Label htmlFor="max_tokens">Max. délka odpovědi</Label>
              <Input
                id="max_tokens"
                type="number"
                min="100"
                max="2000"
                value={config?.max_tokens || 500}
                onChange={(e) => updateConfig({ max_tokens: parseInt(e.target.value) })}
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Nahrávání souborů */}
      <Card>
        <CardHeader>
          <CardTitle>Znalostní báze</CardTitle>
          <CardDescription>
            Nahrávejte soubory pro rozšíření znalostí chatbota
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div>
              <Label htmlFor="file-upload">Nahrát soubor</Label>
              <div className="mt-2">
                <input
                  id="file-upload"
                  type="file"
                  accept=".txt,.md,.csv,.pdf"
                  onChange={handleFileUpload}
                  disabled={uploading}
                  className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
                />
              </div>
              <p className="text-sm text-gray-600 mt-1">
                Podporované formáty: .txt, .md, .csv, .pdf
              </p>
            </div>

            {uploading && (
              <div className="flex items-center space-x-2 text-blue-600">
                <Upload size={16} className="animate-spin" />
                <span>Nahrávání...</span>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Seznam souborů ve znalostní bázi */}
      <Card>
        <CardHeader>
          <CardTitle>Nahrané soubory ({knowledgeBase.length})</CardTitle>
        </CardHeader>
        <CardContent>
          {knowledgeBase.length === 0 ? (
            <p className="text-gray-500">Zatím nejsou nahrané žádné soubory.</p>
          ) : (
            <div className="space-y-3">
              {knowledgeBase.map((item) => (
                <div key={item.id} className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex items-center space-x-3">
                    <FileText size={20} className="text-blue-600" />
                    <div>
                      <p className="font-medium">{item.title}</p>
                      <p className="text-sm text-gray-600">
                        Přidáno: {new Date(item.created_at).toLocaleDateString('cs-CZ')}
                      </p>
                      <div className="flex space-x-1 mt-1">
                        {item.tags.map((tag) => (
                          <Badge key={tag} variant="secondary" className="text-xs">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => deleteKnowledgeItem(item)}
                    className="text-red-600 hover:text-red-800"
                  >
                    <Trash2 size={16} />
                  </Button>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
} 