import { useParams, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { ChevronLeft, Pencil } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useUserRoles } from "@/hooks/useUserRoles";
import AgentVideoSection from "@/components/agent/AgentVideoSection";
import AgentDescriptionSection from "@/components/agent/AgentDescriptionSection";
import AgentUseCasesSection from "@/components/agent/AgentUseCasesSection";
import AgentResourcesSection from "@/components/agent/AgentResourcesSection";
import AgentFaqTechSection from "@/components/agent/AgentFaqTechSection";
import { AgentForm } from "@/components/admin/AgentForm";
import { useToast } from "@/hooks/use-toast";
import { Tables } from "@/integrations/supabase/types";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { PlusCircle, MinusCircle, Save } from "lucide-react";

type Agent = Tables<"agents">;

const AgentDetailAdmin = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(true);
  const [agent, setAgent] = useState<Agent | null>(null);
  const { isAdmin, isLoading: rolesLoading } = useUserRoles();
  const [editAgentOpen, setEditAgentOpen] = useState(false);
  
  // Stavy pro modální okna editace jednotlivých sekcí
  const [editVideoOpen, setEditVideoOpen] = useState(false);
  const [editDescriptionOpen, setEditDescriptionOpen] = useState(false);
  const [editUseCasesOpen, setEditUseCasesOpen] = useState(false);
  const [editResourcesOpen, setEditResourcesOpen] = useState(false);
  const [editFaqOpen, setEditFaqOpen] = useState(false);

  // Ukázkový obsah sekcí agenta - v reálné aplikaci by toto bylo načteno z databáze
  const [agentDetails, setAgentDetails] = useState({
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    context: "Až 10,000 tokenů kontextu",
    responses: "Responzivní textové odpovědi s podporou kódu",
    speed: "Rychlá",
    latency: "Nízká (< 200ms)",
    tokens: 10000,
    maxOutputTokens: 4000,
    modelVersion: "5.2",
    lastUpdate: "10. května 2025",
    pricingModel: "Kredit za použití",
    creator: "AI Lab",
    privacyLevel: "Vysoká",
    dataRetention: "30 dní",
    capabilities: [
      "Text a kód", 
      "Multimodální vstupy", 
      "Analýza dat", 
      "Asistence při programování", 
      "Konverzační paměť"
    ],
    useCase: [
      "Programování", 
      "Analýza dat", 
      "Psaní obsahu", 
      "Vzdělávání"
    ],
    languages: ["Čeština", "Angličtina", "Němčina", "Slovenština"],
    faq: [
      {
        question: "Jak agent zpracovává mé osobní údaje?",
        answer: "Agent nezachovává žádné osobní údaje po uzavření konverzace. Veškerá data jsou šifrována a zpracovávána v souladu s GDPR."
      },
      {
        question: "Mohu agenta používat pro komerční účely?",
        answer: "Ano, agent je dostupný i pro komerční využití. Pro větší firmy nabízíme speciální balíčky s rozšířenými funkcemi."
      },
      {
        question: "Jaké jazyky agent podporuje?",
        answer: "Agent primárně podporuje češtinu a angličtinu, ale dokáže pracovat i s několika dalšími evropskými jazyky."
      }
    ],
    examples: [
      {
        input: "Vytvoř mi úvodní text pro e-shop s módou",
        output: "Vítejte v našem světě módy, kde styl potkává kvalitu. Objevte nejnovější trendy a nadčasové kousky, které promění váš šatník. Nakupujte chytře, vypadejte skvěle."
      },
      {
        input: "Analyzuj tato prodejní data a najdi trendy",
        output: "Z vašich dat vyplývá sezónní nárůst prodejů v říjnu (+28%) a pokles v únoru (-15%). Doporučuji posílit marketingové aktivity v únoru a připravit skladové zásoby na říjnovou špičku."
      }
    ],
    resources: [
      {
        title: "E-commerce Workflow Template",
        type: "n8n" as const,
        description: "Kompletní automatizace objednávek a zákaznické komunikace",
        downloadUrl: "#"
      },
      {
        title: "Marketing Automation Guide",
        type: "pdf" as const,
        description: "30-stránkový průvodce nastavením marketingových automatizací",
        downloadUrl: "#"
      },
      {
        title: "ROI Calculator Template",
        type: "excel" as const,
        description: "Šablona pro výpočet návratnosti investice do AI agentů",
        downloadUrl: "#"
      }
    ],
    realUseCases: [
      {
        company: "E-shop Móda Plus",
        useCase: "Automatizace produktových popisů",
        roi: "320% za 6 měsíců",
        timeSaved: "25 hodin týdně",
        description: "Automatické generování SEO optimalizovaných popisů produktů zvýšilo konverze o 45%"
      },
      {
        company: "Tech Startup",
        useCase: "Zákaznická podpora 24/7",
        roi: "280% za 4 měsíce", 
        timeSaved: "40 hodin týdně",
        description: "AI agent vyřešil 78% dotazů bez zásahu lidského operátora"
      },
      {
        company: "Marketing Agency",
        useCase: "Tvorba obsahu pro sociální sítě",
        roi: "250% za 3 měsíce",
        timeSaved: "15 hodin týdně",
        description: "Automatizace tvorby postů zvýšila engagement klientů o 60%"
      }
    ]
  });

  // Kontrola admin role
  useEffect(() => {
    if (!rolesLoading && !isAdmin) {
      toast({
        title: "Přístup odepřen",
        description: "Nemáte oprávnění pro přístup k této stránce.",
        variant: "destructive"
      });
      navigate("/administrace");
    }
  }, [isAdmin, rolesLoading, navigate, toast]);

  // Načtení dat agenta
  useEffect(() => {
    const fetchAgent = async () => {
      if (!id) return;
      
      try {
        setIsLoading(true);
        console.log("Fetching agent with ID:", id);
        
        const { data, error } = await supabase
          .from("agents")
          .select("*")
          .eq("id", id)
          .single();
        
        if (error) {
          throw error;
        }
        
        if (data) {
          console.log("Fetched agent data:", data);
          setAgent(data);
        } else {
          console.log("Agent not found");
          toast({
            title: "Agent nenalezen",
            description: "Požadovaný agent nebyl nalezen v databázi.",
            variant: "destructive"
          });
          navigate("/administrace");
        }
      } catch (error) {
        console.error("Error fetching agent:", error);
        toast({
          title: "Chyba při načítání",
          description: "Nepodařilo se načíst data agenta.",
          variant: "destructive"
        });
      } finally {
        setIsLoading(false);
      }
    };
    
    if (isAdmin && !rolesLoading) {
      fetchAgent();
    }
  }, [id, isAdmin, rolesLoading, navigate, toast]);

  // Aktualizace dat agenta
  const handleUpdateAgent = async (updatedData: Partial<Agent>) => {
    if (!agent) return;
    
    try {
      const { error } = await supabase
        .from("agents")
        .update(updatedData)
        .eq("id", agent.id);
      
      if (error) throw error;
      
      setAgent(prev => prev ? { ...prev, ...updatedData } : prev);
      
      toast({
        title: "Úspěch",
        description: "Agent byl úspěšně aktualizován.",
      });
      
      setEditAgentOpen(false);
    } catch (error) {
      console.error("Error updating agent:", error);
      toast({
        title: "Chyba při aktualizaci",
        description: "Nepodařilo se aktualizovat data agenta.",
        variant: "destructive"
      });
    }
  };

  // Scrollování nahoru při načtení stránky
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Aktualizace video URL
  const handleUpdateVideo = () => {
    // V reálné implementaci by se data ukládala do Supabase
    setAgentDetails(prev => ({
      ...prev,
      videoUrl: tempVideoUrl
    }));
    setEditVideoOpen(false);
    toast({
      title: "Video aktualizováno",
      description: "URL videa bylo úspěšně aktualizováno."
    });
  };

  // Aktualizace sekce Jak to funguje
  const handleUpdateDescription = () => {
    setAgentDetails(prev => ({
      ...prev,
      capabilities: tempCapabilities,
      examples: tempExamples
    }));
    setEditDescriptionOpen(false);
    toast({
      title: "Sekce aktualizována",
      description: "Sekce 'Jak to funguje' byla úspěšně aktualizována."
    });
  };

  // Aktualizace use-cases
  const handleUpdateUseCases = () => {
    setAgentDetails(prev => ({
      ...prev,
      realUseCases: tempUseCases
    }));
    setEditUseCasesOpen(false);
    toast({
      title: "Use-cases aktualizovány",
      description: "Případy použití byly úspěšně aktualizovány."
    });
  };

  // Aktualizace zdrojů
  const handleUpdateResources = () => {
    setAgentDetails(prev => ({
      ...prev,
      resources: tempResources
    }));
    setEditResourcesOpen(false);
    toast({
      title: "Zdroje aktualizovány",
      description: "Zdroje byly úspěšně aktualizovány."
    });
  };

  // Aktualizace FAQ
  const handleUpdateFaq = () => {
    setAgentDetails(prev => ({
      ...prev,
      faq: tempFaq
    }));
    setEditFaqOpen(false);
    toast({
      title: "FAQ aktualizováno",
      description: "FAQ bylo úspěšně aktualizováno."
    });
  };

  // Pomocné stavy pro editaci
  const [tempVideoUrl, setTempVideoUrl] = useState("");
  const [tempCapabilities, setTempCapabilities] = useState<string[]>([]);
  const [tempExamples, setTempExamples] = useState<{input: string, output: string}[]>([]);
  const [tempUseCases, setTempUseCases] = useState<any[]>([]);
  const [tempResources, setTempResources] = useState<any[]>([]);
  const [tempFaq, setTempFaq] = useState<{question: string, answer: string}[]>([]);

  // Funkce pro inicializaci editačních formulářů
  const initVideoEdit = () => {
    setTempVideoUrl(agentDetails.videoUrl);
    setEditVideoOpen(true);
  };

  const initDescriptionEdit = () => {
    setTempCapabilities([...agentDetails.capabilities]);
    setTempExamples([...agentDetails.examples]);
    setEditDescriptionOpen(true);
  };

  const initUseCasesEdit = () => {
    setTempUseCases([...agentDetails.realUseCases]);
    setEditUseCasesOpen(true);
  };

  const initResourcesEdit = () => {
    setTempResources([...agentDetails.resources]);
    setEditResourcesOpen(true);
  };

  const initFaqEdit = () => {
    setTempFaq([...agentDetails.faq]);
    setEditFaqOpen(true);
  };

  // Pomocné funkce pro manipulaci s poli
  const addCapability = () => {
    setTempCapabilities([...tempCapabilities, ""]);
  };

  const removeCapability = (index: number) => {
    setTempCapabilities(tempCapabilities.filter((_, i) => i !== index));
  };

  const updateCapability = (index: number, value: string) => {
    const updated = [...tempCapabilities];
    updated[index] = value;
    setTempCapabilities(updated);
  };

  const addExample = () => {
    setTempExamples([...tempExamples, { input: "", output: "" }]);
  };

  const removeExample = (index: number) => {
    setTempExamples(tempExamples.filter((_, i) => i !== index));
  };

  const updateExample = (index: number, field: 'input' | 'output', value: string) => {
    const updated = [...tempExamples];
    updated[index][field] = value;
    setTempExamples(updated);
  };

  const addUseCase = () => {
    setTempUseCases([...tempUseCases, {
      company: "",
      useCase: "",
      roi: "",
      timeSaved: "",
      description: ""
    }]);
  };

  const removeUseCase = (index: number) => {
    setTempUseCases(tempUseCases.filter((_, i) => i !== index));
  };

  const updateUseCase = (index: number, field: string, value: string) => {
    const updated = [...tempUseCases];
    updated[index] = { ...updated[index], [field]: value };
    setTempUseCases(updated);
  };

  const addResource = () => {
    setTempResources([...tempResources, {
      title: "",
      type: "pdf",
      description: "",
      downloadUrl: "#"
    }]);
  };

  const removeResource = (index: number) => {
    setTempResources(tempResources.filter((_, i) => i !== index));
  };

  const updateResource = (index: number, field: string, value: string) => {
    const updated = [...tempResources];
    updated[index] = { ...updated[index], [field]: value };
    setTempResources(updated);
  };

  const addFaq = () => {
    setTempFaq([...tempFaq, { question: "", answer: "" }]);
  };

  const removeFaq = (index: number) => {
    setTempFaq(tempFaq.filter((_, i) => i !== index));
  };

  const updateFaq = (index: number, field: 'question' | 'answer', value: string) => {
    const updated = [...tempFaq];
    updated[index][field] = value;
    setTempFaq(updated);
  };

  // Zobrazení loading stavu
  if (isLoading || rolesLoading) {
    return (
      <div className="min-h-screen flex flex-col bg-white">
        <Navbar />
        <main className="flex-grow flex items-center justify-center">
          <div className="text-center">
            <div className="w-12 h-12 border-4 border-agent-blue/30 border-t-agent-blue rounded-full animate-spin mb-4 mx-auto"></div>
            <p className="text-gray-500">Načítání detailu agenta...</p>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  // Kontrola existence agenta
  if (!agent) {
    return null;
  }

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />
      <main className="flex-grow">
        <div className="container py-8 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
          <Button 
            variant="outline" 
            onClick={() => navigate("/administrace")} 
            className="mb-8 flex items-center gap-2 hover:bg-gray-50"
          >
            <ChevronLeft className="h-4 w-4" />
            Zpět na admin dashboard
          </Button>

          {/* Hero Section */}
          <div className="text-center mb-16">
            <div className="flex justify-center mb-6">
              <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-blue-50 to-purple-50 flex items-center justify-center border border-gray-100">
                <span className="text-3xl font-bold text-gray-800">{agent.name.charAt(0)}</span>
              </div>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 flex items-center justify-center gap-2">
              {agent.name}
              <Button size="icon" variant="ghost" onClick={() => setEditAgentOpen(true)} className="ml-2">
                <Pencil className="h-5 w-5 text-agent-blue" />
              </Button>
            </h1>
            <p className="text-xl text-gray-600 mb-6 max-w-3xl mx-auto">
              {agent.description}
            </p>
            <div className="flex justify-center items-center gap-4 mb-8">
              <Badge variant="outline" className="px-4 py-2 text-sm font-medium">
                {agent.category}
              </Badge>
              <div className="text-sm text-gray-500">
                Poslední aktualizace: {new Date(agent.updated_at || agent.created_at).toLocaleDateString('cs-CZ')}
              </div>
            </div>
          </div>

          {/* Editable Sections */}
          <div className="mb-16">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-2xl font-bold">Video sekce</h2>
              <Button variant="outline" size="sm" onClick={initVideoEdit}>
                <Pencil className="h-4 w-4 mr-2" /> Upravit
              </Button>
            </div>
            <AgentVideoSection videoUrl={agentDetails.videoUrl} agentName={agent.name} />
          </div>

          <div className="mb-16">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-2xl font-bold">Jak to funguje</h2>
              <Button variant="outline" size="sm" onClick={initDescriptionEdit}>
                <Pencil className="h-4 w-4 mr-2" /> Upravit
              </Button>
            </div>
            <AgentDescriptionSection 
              examples={agentDetails.examples}
              capabilities={agentDetails.capabilities}
            />
          </div>

          <div className="mb-16">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-2xl font-bold">Případy použití</h2>
              <Button variant="outline" size="sm" onClick={initUseCasesEdit}>
                <Pencil className="h-4 w-4 mr-2" /> Upravit
              </Button>
            </div>
            <AgentUseCasesSection useCases={agentDetails.realUseCases} />
          </div>

          <div className="mb-16">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-2xl font-bold">Zdroje</h2>
              <Button variant="outline" size="sm" onClick={initResourcesEdit}>
                <Pencil className="h-4 w-4 mr-2" /> Upravit
              </Button>
            </div>
            <AgentResourcesSection resources={agentDetails.resources} />
          </div>

          <div className="mb-16">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-2xl font-bold">FAQ a technické specifikace</h2>
              <Button variant="outline" size="sm" onClick={initFaqEdit}>
                <Pencil className="h-4 w-4 mr-2" /> Upravit
              </Button>
            </div>
            <AgentFaqTechSection 
              faq={agentDetails.faq}
              technicalSpecs={{
                tokens: agentDetails.tokens,
                maxOutputTokens: agentDetails.maxOutputTokens,
                latency: agentDetails.latency,
                modelVersion: agentDetails.modelVersion,
                responses: agentDetails.responses,
                dataRetention: agentDetails.dataRetention,
                pricingModel: agentDetails.pricingModel,
                creator: agentDetails.creator
              }}
            />
          </div>
        </div>
      </main>
      <Footer />

      {/* Formulář pro úpravu agenta */}
      <AgentForm 
        open={editAgentOpen}
        onOpenChange={setEditAgentOpen}
        agent={agent}
        onSubmit={handleUpdateAgent}
      />

      {/* Modální okna pro editaci jednotlivých sekcí */}
      
      {/* Video Edit Dialog */}
      <Dialog open={editVideoOpen} onOpenChange={setEditVideoOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Upravit video</DialogTitle>
          </DialogHeader>
          
          <div className="space-y-4 py-4">
            <div className="grid w-full gap-1.5">
              <Label htmlFor="videoUrl">URL videa (YouTube embed URL)</Label>
              <Input
                id="videoUrl"
                value={tempVideoUrl}
                onChange={(e) => setTempVideoUrl(e.target.value)}
                placeholder="https://www.youtube.com/embed/..."
              />
            </div>
          </div>
          
          <DialogFooter>
            <Button variant="outline" onClick={() => setEditVideoOpen(false)}>Zrušit</Button>
            <Button onClick={handleUpdateVideo}>Uložit</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Description Edit Dialog */}
      <Dialog open={editDescriptionOpen} onOpenChange={setEditDescriptionOpen}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Upravit sekci "Jak to funguje"</DialogTitle>
          </DialogHeader>
          
          <div className="space-y-6 py-4">
            <Card>
              <CardHeader>
                <CardTitle>Schopnosti agenta</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {tempCapabilities.map((capability, index) => (
                    <div key={index} className="flex gap-2">
                      <Input
                        value={capability}
                        onChange={(e) => updateCapability(index, e.target.value)}
                        placeholder="Schopnost agenta"
                      />
                      <Button
                        variant="outline"
                        size="icon"
                        onClick={() => removeCapability(index)}
                      >
                        <MinusCircle className="h-4 w-4" />
                      </Button>
                    </div>
                  ))}
                  <Button variant="outline" onClick={addCapability}>
                    <PlusCircle className="h-4 w-4 mr-2" /> Přidat schopnost
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Příklady vstupů a výstupů</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {tempExamples.map((example, index) => (
                    <div key={index} className="space-y-4 p-4 border rounded-lg">
                      <div className="flex justify-between items-center">
                        <h4 className="font-medium">Příklad #{index + 1}</h4>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => removeExample(index)}
                        >
                          <MinusCircle className="h-4 w-4 mr-2" /> Odstranit
                        </Button>
                      </div>
                      
                      <div>
                        <Label htmlFor={`example-input-${index}`}>Vstup</Label>
                        <Textarea
                          id={`example-input-${index}`}
                          value={example.input}
                          onChange={(e) => updateExample(index, 'input', e.target.value)}
                          rows={2}
                        />
                      </div>
                      
                      <div>
                        <Label htmlFor={`example-output-${index}`}>Výstup</Label>
                        <Textarea
                          id={`example-output-${index}`}
                          value={example.output}
                          onChange={(e) => updateExample(index, 'output', e.target.value)}
                          rows={3}
                        />
                      </div>
                    </div>
                  ))}
                  <Button variant="outline" onClick={addExample}>
                    <PlusCircle className="h-4 w-4 mr-2" /> Přidat příklad
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
          
          <DialogFooter>
            <Button variant="outline" onClick={() => setEditDescriptionOpen(false)}>Zrušit</Button>
            <Button onClick={handleUpdateDescription}>Uložit</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Use Cases Edit Dialog */}
      <Dialog open={editUseCasesOpen} onOpenChange={setEditUseCasesOpen}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Upravit případy použití</DialogTitle>
          </DialogHeader>
          
          <div className="space-y-6 py-4">
            {tempUseCases.map((useCase, index) => (
              <Card key={index}>
                <CardHeader className="flex flex-row items-center justify-between">
                  <CardTitle>Případ použití #{index + 1}</CardTitle>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => removeUseCase(index)}
                  >
                    <MinusCircle className="h-4 w-4 mr-2" /> Odstranit
                  </Button>
                </CardHeader>
                <CardContent>
                  <div className="grid gap-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor={`usecase-company-${index}`}>Společnost</Label>
                        <Input
                          id={`usecase-company-${index}`}
                          value={useCase.company}
                          onChange={(e) => updateUseCase(index, 'company', e.target.value)}
                        />
                      </div>
                      <div>
                        <Label htmlFor={`usecase-case-${index}`}>Použití</Label>
                        <Input
                          id={`usecase-case-${index}`}
                          value={useCase.useCase}
                          onChange={(e) => updateUseCase(index, 'useCase', e.target.value)}
                        />
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor={`usecase-roi-${index}`}>ROI</Label>
                        <Input
                          id={`usecase-roi-${index}`}
                          value={useCase.roi}
                          onChange={(e) => updateUseCase(index, 'roi', e.target.value)}
                        />
                      </div>
                      <div>
                        <Label htmlFor={`usecase-time-${index}`}>Ušetřený čas</Label>
                        <Input
                          id={`usecase-time-${index}`}
                          value={useCase.timeSaved}
                          onChange={(e) => updateUseCase(index, 'timeSaved', e.target.value)}
                        />
                      </div>
                    </div>
                    
                    <div>
                      <Label htmlFor={`usecase-desc-${index}`}>Popis</Label>
                      <Textarea
                        id={`usecase-desc-${index}`}
                        value={useCase.description}
                        onChange={(e) => updateUseCase(index, 'description', e.target.value)}
                        rows={2}
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
            
            <Button variant="outline" onClick={addUseCase}>
              <PlusCircle className="h-4 w-4 mr-2" /> Přidat případ použití
            </Button>
          </div>
          
          <DialogFooter>
            <Button variant="outline" onClick={() => setEditUseCasesOpen(false)}>Zrušit</Button>
            <Button onClick={handleUpdateUseCases}>Uložit</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Resources Edit Dialog */}
      <Dialog open={editResourcesOpen} onOpenChange={setEditResourcesOpen}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Upravit zdroje</DialogTitle>
          </DialogHeader>
          
          <div className="space-y-6 py-4">
            {tempResources.map((resource, index) => (
              <Card key={index}>
                <CardHeader className="flex flex-row items-center justify-between">
                  <CardTitle>Zdroj #{index + 1}</CardTitle>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => removeResource(index)}
                  >
                    <MinusCircle className="h-4 w-4 mr-2" /> Odstranit
                  </Button>
                </CardHeader>
                <CardContent>
                  <div className="grid gap-4">
                    <div>
                      <Label htmlFor={`resource-title-${index}`}>Název</Label>
                      <Input
                        id={`resource-title-${index}`}
                        value={resource.title}
                        onChange={(e) => updateResource(index, 'title', e.target.value)}
                      />
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor={`resource-type-${index}`}>Typ</Label>
                        <select
                          id={`resource-type-${index}`}
                          value={resource.type}
                          onChange={(e) => updateResource(index, 'type', e.target.value)}
                          className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                        >
                          <option value="n8n">n8n</option>
                          <option value="pdf">PDF</option>
                          <option value="excel">Excel</option>
                        </select>
                      </div>
                      <div>
                        <Label htmlFor={`resource-url-${index}`}>URL ke stažení</Label>
                        <Input
                          id={`resource-url-${index}`}
                          value={resource.downloadUrl}
                          onChange={(e) => updateResource(index, 'downloadUrl', e.target.value)}
                        />
                      </div>
                    </div>
                    
                    <div>
                      <Label htmlFor={`resource-desc-${index}`}>Popis</Label>
                      <Textarea
                        id={`resource-desc-${index}`}
                        value={resource.description}
                        onChange={(e) => updateResource(index, 'description', e.target.value)}
                        rows={2}
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
            
            <Button variant="outline" onClick={addResource}>
              <PlusCircle className="h-4 w-4 mr-2" /> Přidat zdroj
            </Button>
          </div>
          
          <DialogFooter>
            <Button variant="outline" onClick={() => setEditResourcesOpen(false)}>Zrušit</Button>
            <Button onClick={handleUpdateResources}>Uložit</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* FAQ Edit Dialog */}
      <Dialog open={editFaqOpen} onOpenChange={setEditFaqOpen}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Upravit FAQ</DialogTitle>
          </DialogHeader>
          
          <div className="space-y-6 py-4">
            {tempFaq.map((faq, index) => (
              <Card key={index}>
                <CardHeader className="flex flex-row items-center justify-between">
                  <CardTitle>Otázka #{index + 1}</CardTitle>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => removeFaq(index)}
                  >
                    <MinusCircle className="h-4 w-4 mr-2" /> Odstranit
                  </Button>
                </CardHeader>
                <CardContent>
                  <div className="grid gap-4">
                    <div>
                      <Label htmlFor={`faq-question-${index}`}>Otázka</Label>
                      <Input
                        id={`faq-question-${index}`}
                        value={faq.question}
                        onChange={(e) => updateFaq(index, 'question', e.target.value)}
                      />
                    </div>
                    
                    <div>
                      <Label htmlFor={`faq-answer-${index}`}>Odpověď</Label>
                      <Textarea
                        id={`faq-answer-${index}`}
                        value={faq.answer}
                        onChange={(e) => updateFaq(index, 'answer', e.target.value)}
                        rows={3}
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
            
            <Button variant="outline" onClick={addFaq}>
              <PlusCircle className="h-4 w-4 mr-2" /> Přidat otázku
            </Button>
          </div>
          
          <DialogFooter>
            <Button variant="outline" onClick={() => setEditFaqOpen(false)}>Zrušit</Button>
            <Button onClick={handleUpdateFaq}>Uložit</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default AgentDetailAdmin; 