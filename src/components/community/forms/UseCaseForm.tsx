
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
import { UseCase } from "@/hooks/useCommunityData";
import { supabase } from "@/integrations/supabase/client";

interface UseCaseFormProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  useCase?: UseCase;
  onSubmit: (data: any) => Promise<void>;
}

const categories = [
  { id: "customer-service", name: "Zákaznický servis" },
  { id: "finance", name: "Finance" },
  { id: "sales", name: "Prodej" },
  { id: "hr", name: "HR" },
  { id: "marketing", name: "Marketing" },
  { id: "operations", name: "Operace" },
];

export function UseCaseForm({ open, onOpenChange, useCase, onSubmit }: UseCaseFormProps) {
  const [tags, setTags] = useState<string[]>(useCase?.tags || []);
  const [newTag, setNewTag] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm({
    defaultValues: {
      title: useCase?.title || "",
      description: useCase?.description || "",
      category: useCase?.category || "",
      company: useCase?.company || "",
      roi: useCase?.roi || "",
      time_to_implement: useCase?.time_to_implement || "",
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
        user_id: user.id,
      });
      
      onOpenChange(false);
      form.reset();
      setTags([]);
    } catch (error) {
      console.error("Error submitting use case:", error);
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

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="w-[90vw] max-w-2xl h-auto max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{useCase ? "Upravit Use-case" : "Přidat Use-case"}</DialogTitle>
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
                    <Input placeholder="Název use-case" {...field} />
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
                    <Textarea placeholder="Detailní popis implementace..." rows={4} {...field} />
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
                name="company"
                rules={{ required: "Společnost je povinná" }}
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Společnost</FormLabel>
                    <FormControl>
                      <Input placeholder="Název společnosti" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="roi"
                rules={{ required: "ROI je povinné" }}
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>ROI</FormLabel>
                    <FormControl>
                      <Input placeholder="např. 45% snížení nákladů" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="time_to_implement"
                rules={{ required: "Doba implementace je povinná" }}
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Doba implementace</FormLabel>
                    <FormControl>
                      <Input placeholder="např. 3 měsíce" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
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
                {isSubmitting ? "Ukládám..." : (useCase ? "Upravit" : "Vytvořit")}
              </Button>
            </div>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
