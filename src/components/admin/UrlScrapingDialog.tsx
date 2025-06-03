import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Globe, Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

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
      // Odeslání POST requestu na webhook
      const response = await fetch('https://agenti.mai.cz/webhook/novy-clanek-z-webu', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          url: url.trim()
        })
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const result = await response.json();
      
      toast({
        title: "Úspěch!",
        description: "Článek je zpracováván z poskytnuté URL. Výsledek bude brzy k dispozici.",
      });
      
      setUrl("");
      onOpenChange(false);
      onScrapingComplete?.();
    } catch (error) {
      console.error('Chyba při odesílání na webhook:', error);
      toast({
        title: "Chyba při vytváření článku",
        description: error instanceof Error ? error.message : "Nepodařilo se vytvořit článek z poskytnuté URL",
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