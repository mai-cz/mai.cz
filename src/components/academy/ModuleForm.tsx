import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { CourseModule } from "@/hooks/useAcademyData";

interface ModuleFormProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  module?: CourseModule;
  onSubmit: (data: any) => Promise<void>;
}

export function ModuleForm({ open, onOpenChange, module, onSubmit }: ModuleFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm({
    defaultValues: {
      title: module?.title || "",
      description: module?.description || "",
      order_index: module?.order_index?.toString() || "0",
    },
  });

  useEffect(() => {
    form.reset({
      title: module?.title || "",
      description: module?.description || "",
      order_index: module?.order_index?.toString() || "0",
    });
  }, [module, form]);

  const handleSubmit = async (data: any) => {
    setIsSubmitting(true);
    try {
      await onSubmit({
        ...data,
        order_index: parseInt(data.order_index, 10) || 0,
      });
      
      onOpenChange(false);
      form.reset();
    } catch (error) {
      console.error("Error submitting module:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{module ? "Upravit sekci" : "Přidat sekci"}</DialogTitle>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="title"
              rules={{ required: "Název sekce je povinný" }}
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Název sekce</FormLabel>
                  <FormControl>
                    <Input placeholder="Název sekce" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="description"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Popis (volitelný)</FormLabel>
                  <FormControl>
                    <Textarea placeholder="Popis sekce" rows={3} {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="order_index"
              rules={{ required: "Pořadí je povinné" }}
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Pořadí</FormLabel>
                  <FormControl>
                    <Input type="number" min={0} placeholder="např. 1" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <div className="flex justify-end gap-2 pt-4">
              <Button type="button" variant="outline" onClick={() => onOpenChange(false)} disabled={isSubmitting}>
                Zrušit
              </Button>
              <Button type="submit" disabled={isSubmitting}>
                {isSubmitting ? "Ukládám..." : (module ? "Upravit" : "Vytvořit")}
              </Button>
            </div>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
} 