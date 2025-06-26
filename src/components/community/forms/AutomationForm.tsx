
import { useState } from "react";
import { useForm } from "react-hook-form";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Badge } from "@/components/ui/badge";
import { X } from "lucide-react";
import { Automation } from "@/hooks/useCommunityData";
import { supabase } from "@/integrations/supabase/client";

interface AutomationFormProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  automation?: Automation;
  onSubmit: (data: any) => Promise<void>;
}

const categories = [
  { id: "marketing", name: "Marketing" },
  { id: "document-processing", name: "Zpracování dokumentů" },
  { id: "customer-support", name: "Zákaznická podpora" },
  { id: "data-analysis", name: "Analýza dat" },
  { id: "workflow", name: "Workflow" },
];

const complexities = [
  { id: "Začátečník", name: "Začátečník" },
  { id: "Středně pokročilý", name: "Středně pokročilý" },
  { id: "Pokročilý", name: "Pokročilý" },
];

const languages = [
  { id: "Python", name: "Python" },
  { id: "JavaScript", name: "JavaScript" },
  { id: "TypeScript", name: "TypeScript" },
  { id: "Java", name: "Java" },
  { id: "C#", name: "C#" },
  { id: "PHP", name: "PHP" },
];

const frameworks = [
  { id: "LangChain", name: "LangChain" },
  { id: "OpenAI API", name: "OpenAI API" },
  { id: "Botpress", name: "Botpress" },
  { id: "AutoGen", name: "AutoGen" },
  { id: "CrewAI", name: "CrewAI" },
  { id: "Vlastní", name: "Vlastní řešení" },
];

export function AutomationForm({ open, onOpenChange, automation, onSubmit }: AutomationFormProps) {
  const [tags, setTags] = useState<string[]>(automation?.tags || []);
  const [features, setFeatures] = useState<string[]>(automation?.features || []);
  const [newTag, setNewTag] = useState("");
  const [newFeature, setNewFeature] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm({
    defaultValues: {
      title: automation?.title || "",
      description: automation?.description || "",
      category: automation?.category || "",
      complexity: automation?.complexity || "",
      language: automation?.language || "",
      framework: automation?.framework || "",
      estimated_time: automation?.estimated_time || "",
    },
  });

  const handleSubmit = async (data: any) => {
    setIsSubmitting(true);
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error("Uživatel není přihlášen");

      await onSubmit({
        ...data,
        tags,
        features,
        user_id: user.id,
      });
      
      onOpenChange(false);
      form.reset();
      setTags([]);
      setFeatures([]);
    } catch (error) {
      console.error("Error submitting automation:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const addTag = () => {
    if (newTag.trim() && !tags.includes(newTag.trim())) {
      setTags([...tags, newTag.trim()]);
      setNewTag("");
    }
  };

  const removeTag = (tagToRemove: string) => {
    setTags(tags.filter(tag => tag !== tagToRemove));
  };

  const addFeature = () => {
    if (newFeature.trim() && !features.includes(newFeature.trim())) {
      setFeatures([...features, newFeature.trim()]);
      setNewFeature("");
    }
  };

  const removeFeature = (featureToRemove: string) => {
    setFeatures(features.filter(feature => feature !== featureToRemove));
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="w-[90vw] max-w-2xl h-auto max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{automation ? "Upravit automatizaci" : "Přidat automatizaci"}</DialogTitle>
        </DialogHeader>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="title"
              rules={{ required: "Název je povinný" }}
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Název</FormLabel>
                  <FormControl>
                    <Input placeholder="Název automatizace" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="description"
              rules={{ required: "Popis je povinný" }}
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Popis</FormLabel>
                  <FormControl>
                    <Textarea placeholder="Detailní popis automatizace..." rows={4} {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="grid grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="category"
                rules={{ required: "Kategorie je povinná" }}
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Kategorie</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Vyberte kategorii" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {categories.map((category) => (
                          <SelectItem key={category.id} value={category.id}>
                            {category.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="complexity"
                rules={{ required: "Složitost je povinná" }}
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Složitost</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Vyberte složitost" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {complexities.map((complexity) => (
                          <SelectItem key={complexity.id} value={complexity.id}>
                            {complexity.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="language"
                rules={{ required: "Programovací jazyk je povinný" }}
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Programovací jazyk</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Vyberte jazyk" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {languages.map((language) => (
                          <SelectItem key={language.id} value={language.id}>
                            {language.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="framework"
                rules={{ required: "Framework je povinný" }}
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Framework</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Vyberte framework" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {frameworks.map((framework) => (
                          <SelectItem key={framework.id} value={framework.id}>
                            {framework.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <FormField
              control={form.control}
              name="estimated_time"
              rules={{ required: "Doba implementace je povinná" }}
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Doba implementace</FormLabel>
                  <FormControl>
                    <Input placeholder="např. 2-3 hodiny" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div>
              <FormLabel>Klíčové funkce</FormLabel>
              <div className="flex gap-2 mb-2">
                <Input
                  placeholder="Přidat funkci"
                  value={newFeature}
                  onChange={(e) => setNewFeature(e.target.value)}
                  onKeyPress={(e) => e.key === "Enter" && (e.preventDefault(), addFeature())}
                />
                <Button type="button" onClick={addFeature} variant="outline">
                  Přidat
                </Button>
              </div>
              <div className="flex flex-wrap gap-2 mb-4">
                {features.map((feature) => (
                  <Badge key={feature} variant="outline" className="flex items-center gap-1">
                    ✓ {feature}
                    <X className="h-3 w-3 cursor-pointer" onClick={() => removeFeature(feature)} />
                  </Badge>
                ))}
              </div>
            </div>

            <div>
              <FormLabel>Tagy</FormLabel>
              <div className="flex gap-2 mb-2">
                <Input
                  placeholder="Přidat tag"
                  value={newTag}
                  onChange={(e) => setNewTag(e.target.value)}
                  onKeyPress={(e) => e.key === "Enter" && (e.preventDefault(), addTag())}
                />
                <Button type="button" onClick={addTag} variant="outline">
                  Přidat
                </Button>
              </div>
              <div className="flex flex-wrap gap-2">
                {tags.map((tag) => (
                  <Badge key={tag} variant="secondary" className="flex items-center gap-1">
                    {tag}
                    <X className="h-3 w-3 cursor-pointer" onClick={() => removeTag(tag)} />
                  </Badge>
                ))}
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-4">
              <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
                Zrušit
              </Button>
              <Button type="submit" disabled={isSubmitting}>
                {isSubmitting ? "Ukládám..." : (automation ? "Upravit" : "Vytvořit")}
              </Button>
            </div>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
