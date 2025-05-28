
import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Mail, Send } from "lucide-react";
import { useToast } from "@/components/ui/use-toast";

export const Newsletter: React.FC = () => {
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email.trim()) {
      toast({
        title: "Chyba",
        description: "Zadejte prosím e-mailovou adresu",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);

    // Simulate API call
    setTimeout(() => {
      toast({
        title: "Úspěch!",
        description: "Děkujeme za přihlášení k odběru novinek",
      });
      setEmail("");
      setIsSubmitting(false);
    }, 1000);
  };

  return (
    <Card className="bg-gradient-to-r from-agent-purple/10 to-agent-blue/10 border-0 shadow-lg">
      <CardContent className="p-8 text-center">
        <div className="flex items-center justify-center mb-4">
          <Mail className="h-8 w-8 text-agent-purple" />
        </div>
        <h3 className="text-2xl font-bold text-gray-900 mb-2">
          Zůstaňte v obraze
        </h3>
        <p className="text-gray-600 mb-6">
          Přihlaste se k odběru našeho newsletteru a nezmeškejte žádné důležité novinky ze světa technologií.
        </p>
        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
          <Input
            type="email"
            placeholder="váš@email.cz"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="flex-1 bg-white"
            disabled={isSubmitting}
          />
          <Button 
            type="submit" 
            disabled={isSubmitting}
            className="bg-agent-purple hover:bg-agent-purple/90"
          >
            {isSubmitting ? (
              <>
                <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent mr-2" />
                Odesílám...
              </>
            ) : (
              <>
                <Send className="h-4 w-4 mr-2" />
                Přihlásit se
              </>
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
};
