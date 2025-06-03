import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Globe, Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";

interface UrlScrapingDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onScrapingComplete?: () => void;
}

export const UrlScrapingDialog = ({ open, onOpenChange, onScrapingComplete }: UrlScrapingDialogProps) => {
  const [url, setUrl] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!url.trim()) {
      toast({
        title: "Chyba",
        description: "Prosím zadejte URL adresu",
        variant: "destructive",
      });
      return;
    }

    // Kontrola, zda je URL validní
    try {
      new URL(url);
    } catch (error) {
      toast({
        title: "Neplatná URL",
        description: "Prosím zadejte platnou URL adresu (např. https://example.com)",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);

    try {
      console.log('Volám Supabase edge funkci s URL:', url.trim());
      
      // Volání Supabase edge funkce
      const { data, error } = await supabase.functions.invoke('scrape-article', {
        body: {
          url: url.trim()
        }
      });

      if (error) {
        console.error('Supabase edge funkce chyba:', error);
        throw new Error(error.message || 'Chyba při volání edge funkce');
      }

      console.log('Edge funkce odpověď:', data);
      
      if (data.success) {
        toast({
          title: "Úspěch!",
          description: data.message || "Článek je zpracováván z poskytnuté URL. Výsledek bude brzy k dispozici.",
        });
        
        setUrl("");
        onOpenChange(false);
        onScrapingComplete?.();
      } else {
        throw new Error(data.error || 'Neznámá chyba při zpracování');
      }
      
    } catch (error) {
      console.error('Detailní chyba při volání edge funkce:', error);
      
      let errorMessage = "Nepodařilo se vytvořit článek z poskytnuté URL";
      
      if (error instanceof Error) {
        errorMessage = error.message;
      }
      
      toast({
        title: "Chyba při vytváření článku",
        description: errorMessage,
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Globe className="h-5 w-5 text-agent-blue" />
            Vysrapuj článek z URL
          </DialogTitle>
        </DialogHeader>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="url">URL adresa článku</Label>
            <Input
              id="url"
              type="url"
              placeholder="https://example.com/clanek"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              disabled={isSubmitting}
            />
            <p className="text-sm text-gray-500">
              Zadejte URL adresu článku, který chcete automaticky zpracovat
            </p>
          </div>

          <div className="flex justify-end gap-3 pt-4">
            <Button 
              type="button" 
              variant="outline" 
              onClick={() => onOpenChange(false)}
              disabled={isSubmitting}
            >
              Zrušit
            </Button>
            <Button 
              type="submit" 
              disabled={isSubmitting}
              className="bg-agent-blue hover:bg-agent-blue/90"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                  Zpracovávám...
                </>
              ) : (
                "Vytvoř článek"
              )}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}; 