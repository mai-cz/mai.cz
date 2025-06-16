import { useState, useEffect } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { Bookmark, Brain } from "lucide-react";
import Navbar from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import Footer from "@/components/Footer";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Form, FormField, FormItem, FormLabel, FormControl, FormMessage } from "@/components/ui/form";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { useForm } from "react-hook-form";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { useCredits } from "@/hooks/useCredits";
import CreditsPurchase from "@/components/credits/CreditsPurchase";
import CreditsBalance from "@/components/credits/CreditsBalance";

interface SavedResource {
  id: string;
  title: string;
  type: string;
  path: string;
}

const ProfilePage = () => {
  const [savedResources, setSavedResources] = useState<SavedResource[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();
  const [user, setUser] = useState<any>(null);
  const { toast } = useToast();
  const [searchParams] = useSearchParams();
  const { verifyPayment } = useCredits();

  // Scroll to top on mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Zpracuj návrat z platby
  useEffect(() => {
    const payment = searchParams.get("payment");
    const sessionId = searchParams.get("session_id");
    
    if (payment === "success") {
      if (sessionId) {
        console.log("Verifying payment with session_id:", sessionId);
        verifyPayment(sessionId);
      } else {
        console.warn("Payment success but no session_id found");
        toast({
          title: "Ověřování platby",
          description: "Ověřujeme vaši platbu...",
        });
      }
      // Vyčisti URL parametry po krátké chvíli
      setTimeout(() => {
        navigate("/mujprofil", { replace: true });
      }, 3000);
    } else if (payment === "cancelled") {
      toast({
        title: "Platba zrušena",
        description: "Platba byla zrušena uživatelem",
        variant: "destructive",
      });
      navigate("/mujprofil", { replace: true });
    }
  }, [searchParams, navigate, verifyPayment, toast]);

  useEffect(() => {
    const fetchSavedResources = () => {
      setIsLoading(true);
      try {
        const savedItems = localStorage.getItem("savedResources");
        if (savedItems) {
          setSavedResources(JSON.parse(savedItems));
        }
      } catch (error) {
        console.error("Chyba při načítání uložených zdrojů:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchSavedResources();
  }, []);

  useEffect(() => {
    const fetchUser = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      setUser(user);
    };
    fetchUser();
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      setUser(session?.user ?? null);
    });
    return () => subscription.unsubscribe();
  }, []);

  const form = useForm({
    defaultValues: {
      first_name: user?.user_metadata?.first_name || "",
      last_name: user?.user_metadata?.last_name || "",
      website: user?.user_metadata?.website || "",
      company: user?.user_metadata?.company || "",
      phone: user?.user_metadata?.phone || "",
      avatar_url: user?.user_metadata?.avatar_url || "",
    },
    values: {
      first_name: user?.user_metadata?.first_name || "",
      last_name: user?.user_metadata?.last_name || "",
      website: user?.user_metadata?.website || "",
      company: user?.user_metadata?.company || "",
      phone: user?.user_metadata?.phone || "",
      avatar_url: user?.user_metadata?.avatar_url || "",
    },
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleProfileUpdate = async (data: any) => {
    setIsSubmitting(true);
    const { first_name, last_name, website, company, phone, avatar_url } = data;
    const { error } = await supabase.auth.updateUser({
      data: {
        first_name,
        last_name,
        website,
        company,
        phone,
        avatar_url,
      },
    });
    setIsSubmitting(false);
    if (error) {
      toast({ title: "Chyba", description: "Nepodařilo se uložit profil.", variant: "destructive" });
    } else {
      toast({ title: "Profil uložen", description: "Vaše údaje byly úspěšně aktualizovány." });
    }
  };

  const handleRemove = (id: string) => {
    const updatedResources = savedResources.filter(resource => resource.id !== id);
    setSavedResources(updatedResources);
    localStorage.setItem("savedResources", JSON.stringify(updatedResources));
    toast({ title: "Odstraněno", description: "Zdroj byl odstraněn z uložených." });
  };
  
  const handleOpen = (path: string) => {
    navigate(path);
  };
  
  const getResourceTypeLabel = (type: string) => {
    switch (type) {
      case 'article': return 'Článek';
      case 'resource': return 'Zdroj';
      case 'course': return 'Kurz';
      default: return 'Obsah';
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <div className="flex-grow container py-8 px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Aktivní Agenti */}
          <Card className="shadow-xl border border-gray-100 rounded-2xl bg-white/90">
            <CardHeader>
              <CardTitle>🤖 Aktivní Agenti</CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="flex flex-col items-center justify-center py-6">
                <span className="text-gray-400 text-3xl mb-2">🧠</span>
                <p className="text-center text-gray-500 mb-4 text-base">Nemáte žádné aktivní AI agenty</p>
                <Button asChild className="bg-black hover:bg-neutral-900 text-white px-6 py-2 rounded-md text-sm font-medium shadow-none">
                  <Link to="/platforma">Prozkoumat agenty</Link>
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Přihlášené Kurzy */}
          <Card className="shadow-xl border border-gray-100 rounded-2xl bg-white/90">
            <CardHeader>
              <CardTitle>🎓 Přihlášené Kurzy</CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="flex flex-col items-center justify-center py-6">
                <span className="text-gray-400 text-3xl mb-2">📚</span>
                <p className="text-center text-gray-500 mb-4 text-base">Nemáte žádné přihlášené kurzy</p>
                <Button asChild className="bg-black hover:bg-neutral-900 text-white px-6 py-2 rounded-md text-sm font-medium shadow-none">
                  <Link to="/akademie">Prozkoumat akademii</Link>
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Můj profil (editace) */}
          <Card className="shadow-xl border border-gray-100 rounded-2xl bg-white/90">
            <CardHeader>
              <CardTitle>👤 Můj profil</CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <Form {...form}>
                <form onSubmit={form.handleSubmit(handleProfileUpdate)} className="space-y-6">
                  <div className="flex items-center gap-4 mb-4">
                    <Avatar className="h-16 w-16">
                      <AvatarImage src={form.watch("avatar_url") || user?.user_metadata?.avatar_url} />
                      <AvatarFallback>
                        {user?.user_metadata?.first_name?.[0]?.toUpperCase() || user?.email?.[0]?.toUpperCase() || "U"}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <FormField
                        control={form.control}
                        name="avatar_url"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Avatar (URL)</FormLabel>
                            <FormControl>
                              <Input placeholder="https://..." {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FormField
                      control={form.control}
                      name="first_name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Jméno</FormLabel>
                          <FormControl>
                            <Input placeholder="Jméno" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="last_name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Příjmení</FormLabel>
                          <FormControl>
                            <Input placeholder="Příjmení" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FormField
                      control={form.control}
                      name="company"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Firma</FormLabel>
                          <FormControl>
                            <Input placeholder="Firma" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="website"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Web</FormLabel>
                          <FormControl>
                            <Input placeholder="https://..." {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                  <FormField
                    control={form.control}
                    name="phone"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Telefon</FormLabel>
                        <FormControl>
                          <Input placeholder="+420..." {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <div className="flex justify-end">
                    <Button type="submit" disabled={isSubmitting} className="bg-black hover:bg-neutral-900 text-white min-w-[120px]">
                      {isSubmitting ? "Ukládám..." : "Uložit změny"}
                    </Button>
                  </div>
                </form>
              </Form>
            </CardContent>
          </Card>

          {/* Kreditový systém */}
          <Card className="shadow-xl border border-gray-100 rounded-2xl bg-white/90">
            <CardHeader>
              <CardTitle>💳 Kreditový systém</CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="space-y-6">
                <CreditsBalance />
                <CreditsPurchase />
              </div>
            </CardContent>
          </Card>
        </div>

        {!isLoading && savedResources.length > 0 && (
          <div className="mt-8">
            <h2 className="text-2xl font-bold mb-6">Uložené zdroje</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {savedResources.map((resource) => (
                <div key={resource.id} className="border rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                  <div className="p-4">
                    <h3 className="font-semibold text-lg mb-1 line-clamp-2">{resource.title}</h3>
                    <p className="text-sm text-gray-500 mb-4">
                      {getResourceTypeLabel(resource.type)}
                    </p>
                    <div className="flex justify-between items-center">
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => handleOpen(resource.path)}
                      >
                        Otevřít
                      </Button>
                      <Button 
                        variant="ghost" 
                        size="sm" 
                        onClick={() => handleRemove(resource.id)}
                        className="text-red-600 hover:text-red-700 hover:bg-red-50"
                      >
                        Odstranit
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
};

export default ProfilePage;
