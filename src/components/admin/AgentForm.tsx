import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Tables, TablesInsert } from "@/integrations/supabase/types";
import { Check, X } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

type Agent = Tables<"agents"> & { slug: string };
type AgentInsert = TablesInsert<"agents">;

interface AgentFormProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  agent: Agent | null;
  onSubmit: (data: AgentInsert) => Promise<void>;
}

// Define valid colors for the form
const colors = ["primary", "secondary", "neutral"] as const;
type AgentColor = typeof colors[number];

// Define available categories
const categories = ["Marketing", "E-commerce", "Podpora", "Analytika"];

export function AgentForm({ open, onOpenChange, agent, onSubmit }: AgentFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm({
    defaultValues: {
      name: "",
      description: "",
      category: "",
      roi: "",
      time_savings_per_month: "",
      money_savings_per_month: "",
      image_url: "",
      color: "primary" as AgentColor,
      rating: "",
      usage_count: "",
    },
  });

  // Reset form when dialog opens/closes or when agent changes
  useEffect(() => {
    if (open && agent) {
      // Naplníme formulář daty z agenta při editaci
      form.reset({
        name: agent.name || "",
        description: agent.description || "",
        category: agent.category || "",
        roi: agent.roi?.toString() || "",
        time_savings_per_month: agent.time_savings_per_month?.toString() || "",
        money_savings_per_month: agent.money_savings_per_month?.toString() || "",
        image_url: agent.image_url || "",
        color: (agent.color as AgentColor) || "primary",
        rating: agent.rating?.toString() || "",
        usage_count: agent.usage_count?.toString() || "",
      });
    } else if (open) {
      // Reset formuláře při vytváření nového agenta
      form.reset({
        name: "",
        description: "",
        category: categories[0],
        roi: "",
        time_savings_per_month: "",
        money_savings_per_month: "",
        image_url: "",
        color: "primary",
        rating: "",
        usage_count: "",
      });
    }
  }, [open, agent, form]);

  const handleSubmit = async (data: any) => {
    setIsSubmitting(true);
    try {
      // Prepare the data for submission
      const formattedData: AgentInsert = {
        name: data.name,
        description: data.description,
        category: data.category,
        roi: parseFloat(data.roi) || 0,
        time_savings_per_month: parseInt(data.time_savings_per_month, 10) || 0,
        money_savings_per_month: parseInt(data.money_savings_per_month, 10) || 0,
        image_url: data.image_url,
        color: data.color,
        rating: data.rating ? parseFloat(data.rating) : null,
        usage_count: data.usage_count ? parseInt(data.usage_count, 10) : null,
      };
      
      await onSubmit(formattedData);
      onOpenChange(false);
      form.reset();
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto bg-card sm:rounded-xl p-0">
        <DialogHeader className="p-6 pb-2 bg-primary/5 rounded-t-xl">
          <DialogTitle className="text-xl font-semibold text-primary">
            {agent ? "Upravit agenta" : "Přidat nového agenta"}
          </DialogTitle>
          <DialogDescription className="text-muted-foreground">
            Vyplňte informace o AI agentovi níže
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-5 p-6">
            <div className="space-y-5">
                              <FormField
                  control={form.control}
                  name="name"
                  rules={{ required: "Název agenta je povinný" }}
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-foreground">Název agenta</FormLabel>
                      <FormControl>
                        <Input 
                          placeholder="Např. Marketingový agent" 
                          className="border-border focus:border-primary focus:ring-primary/10"
                          {...field} 
                        />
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
                      <FormLabel className="text-foreground">Popis</FormLabel>
                      <FormControl>
                        <Textarea 
                          placeholder="Krátký popis funkcionality agenta" 
                          rows={3} 
                          className="border-border focus:border-primary focus:ring-primary/10 resize-none"
                          {...field} 
                        />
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
                        <FormLabel className="text-foreground">Kategorie</FormLabel>
                        <Select 
                          onValueChange={field.onChange} 
                          defaultValue={field.value}
                          value={field.value}
                        >
                          <FormControl>
                            <SelectTrigger className="border-border focus:ring-primary/10">
                              <SelectValue placeholder="Vyberte kategorii" />
                            </SelectTrigger>
                          </FormControl>
                        <SelectContent>
                          {categories.map((category) => (
                            <SelectItem key={category} value={category}>
                              {category}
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
                    name="color"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-foreground">Barva</FormLabel>
                        <Select 
                          onValueChange={field.onChange} 
                          defaultValue={field.value}
                          value={field.value}
                        >
                          <FormControl>
                            <SelectTrigger className="border-border focus:ring-primary/10">
                              <SelectValue placeholder="Vyberte barvu" />
                            </SelectTrigger>
                          </FormControl>
                        <SelectContent>
                          {colors.map((color) => (
                            <SelectItem key={color} value={color}>
                              {color === 'primary' ? 'Modrá' : 
                               color === 'secondary' ? 'Fialová' : 'Neutrální'}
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
                  name="roi"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-foreground">ROI</FormLabel>
                      <FormControl>
                        <Input 
                          type="number" 
                          step="0.1" 
                          min={0} 
                          placeholder="např. 4.5" 
                          className="border-border focus:border-primary focus:ring-primary/10"
                          {...field} 
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <FormField
                  control={form.control}
                  name="image_url"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-foreground">Obrázek (URL)</FormLabel>
                      <FormControl>
                        <Input 
                          placeholder="https://..." 
                          className="border-border focus:border-primary focus:ring-primary/10"
                          {...field} 
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="time_savings_per_month"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-foreground">Úspora času (h/měsíc)</FormLabel>
                      <FormControl>
                        <Input 
                          type="number" 
                          min={0} 
                          placeholder="např. 32" 
                          className="border-border focus:border-primary focus:ring-primary/10"
                          {...field} 
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <FormField
                  control={form.control}
                  name="money_savings_per_month"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-foreground">Úspora peněz (Kč/měsíc)</FormLabel>
                      <FormControl>
                        <Input 
                          type="number" 
                          min={0} 
                          placeholder="např. 15000" 
                          className="border-border focus:border-primary focus:ring-primary/10"
                          {...field} 
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="rating"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-foreground">Hodnocení</FormLabel>
                      <FormControl>
                        <Input 
                          type="number" 
                          min={0} 
                          max={10} 
                          step={0.1} 
                          placeholder="např. 4.5" 
                          className="border-border focus:border-primary focus:ring-primary/10"
                          {...field} 
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <FormField
                  control={form.control}
                  name="usage_count"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-foreground">Počet použití</FormLabel>
                      <FormControl>
                        <Input 
                          type="number" 
                          min={0} 
                          placeholder="např. 1000" 
                          className="border-border focus:border-primary focus:ring-primary/10"
                          {...field} 
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            </div>
            
            <div className="flex justify-end gap-2 pt-2 border-t border-border">
              <Button 
                type="button" 
                variant="outline" 
                onClick={() => onOpenChange(false)} 
                disabled={isSubmitting}
                className="flex items-center gap-1"
              >
                <X className="w-4 h-4" /> Zrušit
              </Button>
              <Button 
                type="submit" 
                disabled={isSubmitting}
                className="bg-primary hover:bg-primary/90 text-primary-foreground flex items-center gap-1"
              >
                <Check className="w-4 h-4" /> {isSubmitting ? "Ukládám..." : (agent ? "Uložit změny" : "Vytvořit agenta")}
              </Button>
            </div>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
