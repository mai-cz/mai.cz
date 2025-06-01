import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { CourseLesson } from "@/hooks/useAcademyData";

interface LessonFormProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  lesson?: CourseLesson;
  onSubmit: (data: any) => Promise<void>;
}

export function LessonForm({ open, onOpenChange, lesson, onSubmit }: LessonFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm({
    defaultValues: {
      title: lesson?.title || "",
      content: lesson?.content || "",
      video_url: lesson?.video_url || "",
      duration_minutes: lesson?.duration_minutes?.toString() || "0",
      order_index: lesson?.order_index?.toString() || "0",
    },
  });

  useEffect(() => {
    form.reset({
      title: lesson?.title || "",
      content: lesson?.content || "",
      video_url: lesson?.video_url || "",
      duration_minutes: lesson?.duration_minutes?.toString() || "0",
      order_index: lesson?.order_index?.toString() || "0",
    });
  }, [lesson, form]);

  const handleSubmit = async (data: any) => {
    setIsSubmitting(true);
    try {
      await onSubmit({
        ...data,
        duration_minutes: parseInt(data.duration_minutes, 10) || 0,
        order_index: parseInt(data.order_index, 10) || 0,
        video_url: data.video_url || null,
      });
      
      onOpenChange(false);
      form.reset();
    } catch (error) {
      console.error("Error submitting lesson:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{lesson ? "Upravit lekci" : "Přidat lekci"}</DialogTitle>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="title"
              rules={{ required: "Název lekce je povinný" }}
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Název lekce</FormLabel>
                  <FormControl>
                    <Input placeholder="Název lekce" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="content"
              rules={{ required: "Obsah lekce je povinný" }}
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Obsah lekce</FormLabel>
                  <FormControl>
                    <Textarea placeholder="Obsah lekce" rows={4} {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="video_url"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Video URL (volitelné)</FormLabel>
                  <FormControl>
                    <Input placeholder="https://..." {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <div className="grid grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="duration_minutes"
                rules={{ required: "Délka v minutách je povinná" }}
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Délka (minuty)</FormLabel>
                    <FormControl>
                      <Input type="number" min={0} placeholder="např. 15" {...field} />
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
            </div>
            <div className="flex justify-end gap-2 pt-4">
              <Button type="button" variant="outline" onClick={() => onOpenChange(false)} disabled={isSubmitting}>
                Zrušit
              </Button>
              <Button type="submit" disabled={isSubmitting}>
                {isSubmitting ? "Ukládám..." : (lesson ? "Upravit" : "Vytvořit")}
              </Button>
            </div>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
} 