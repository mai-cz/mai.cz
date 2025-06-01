import { useState } from "react";
import { useForm } from "react-hook-form";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Course } from "@/types/academy";

interface CourseFormProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  course?: Course;
  onSubmit: (data: any) => Promise<void>;
}

const levels = ["Začátečník", "Středně pokročilý", "Pokročilý", "Expert"];

export function CourseForm({ open, onOpenChange, course, onSubmit }: CourseFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm({
    defaultValues: {
      title: course?.title || "",
      description: course?.description || "",
      level: course?.level || levels[0],
      duration: course?.duration || "",
      lessons: course?.lessons?.toString() || "",
      instructor: course?.instructor || "",
      image_url: course?.image_url || "",
      rating: course?.rating?.toString() || "0",
      students: course?.students?.toString() || "0",
    },
  });

  const handleSubmit = async (data: any) => {
    setIsSubmitting(true);
    try {
      await onSubmit({
        ...data,
        lessons: parseInt(data.lessons, 10) || 0,
        rating: parseFloat(data.rating) || 0,
        students: parseInt(data.students, 10) || 0,
      });
      onOpenChange(false);
      form.reset();
    } catch (error) {
      // error toast případně
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{course ? "Upravit kurz" : "Přidat kurz"}</DialogTitle>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="title"
              rules={{ required: "Název kurzu je povinný" }}
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Název kurzu</FormLabel>
                  <FormControl>
                    <Input placeholder="Název kurzu" {...field} />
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
                    <Textarea placeholder="Popis kurzu" rows={4} {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <div className="grid grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="level"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Úroveň</FormLabel>
                    <FormControl>
                      <select {...field} className="w-full border rounded px-2 py-2">
                        {levels.map((lvl) => (
                          <option key={lvl} value={lvl}>{lvl}</option>
                        ))}
                      </select>
                    </FormControl>
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="duration"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Délka kurzu</FormLabel>
                    <FormControl>
                      <Input placeholder="např. 3 hodiny" {...field} />
                    </FormControl>
                  </FormItem>
                )}
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="lessons"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Počet lekcí</FormLabel>
                    <FormControl>
                      <Input type="number" min={1} placeholder="např. 12" {...field} />
                    </FormControl>
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="instructor"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Lektor</FormLabel>
                    <FormControl>
                      <Input placeholder="Jméno lektora" {...field} />
                    </FormControl>
                  </FormItem>
                )}
              />
            </div>
            <FormField
              control={form.control}
              name="image_url"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Obrázek (URL)</FormLabel>
                  <FormControl>
                    <Input placeholder="https://..." {...field} />
                  </FormControl>
                </FormItem>
              )}
            />
            <div className="grid grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="rating"
                rules={{ required: "Hodnocení je povinné" }}
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Hodnocení</FormLabel>
                    <FormControl>
                      <Input type="number" min={0} max={10} step={0.1} placeholder="např. 4.5" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="students"
                rules={{ required: "Počet studentů je povinný" }}
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Počet studentů</FormLabel>
                    <FormControl>
                      <Input type="number" min={0} placeholder="např. 100" {...field} />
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
                {isSubmitting ? "Ukládám..." : (course ? "Upravit" : "Vytvořit")}
              </Button>
            </div>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
} 