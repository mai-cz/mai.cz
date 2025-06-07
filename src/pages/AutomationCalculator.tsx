
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Checkbox } from "@/components/ui/checkbox";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { ArrowRight, Calculator, Clock, DollarSign, TrendingUp, Bot, Zap, Target } from "lucide-react";
import { motion } from "framer-motion";
import { Helmet } from "react-helmet";

const AutomationCalculator = () => {
  const [step, setStep] = useState(1);
  const [companyName, setCompanyName] = useState("");
  const [industry, setIndustry] = useState("");
  const [employeeCount, setEmployeeCount] = useState("");
  const [taskDescription, setTaskDescription] = useState("");
  const [taskFrequency, setTaskFrequency] = useState("");
  const [timeSpent, setTimeSpent] = useState("");
  const [hourlyRate, setHourlyRate] = useState("");
  const [toolPreference, setToolPreference] = useState("");
  const [dataPrivacy, setDataPrivacy] = useState(false);
  const [termsAgreed, setTermsAgreed] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [progress, setProgress] = useState(0);
  const navigate = useNavigate();
  const { toast } = useToast();

  const nextStep = () => {
    setStep(step + 1);
    setProgress(progress + 20);
  };

  const prevStep = () => {
    setStep(step - 1);
    setProgress(progress - 20);
  };

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Validate all fields
    if (!companyName || !industry || !employeeCount || !taskDescription || !taskFrequency || !timeSpent || !hourlyRate || !toolPreference || !dataPrivacy || !termsAgreed) {
      toast({
        title: "Chyba",
        description: "Prosím vyplňte všechna pole.",
        variant: "destructive",
      });
      setIsSubmitting(false);
      return;
    }

    // Prepare data for submission
    const formData = {
      company_name: companyName,
      industry: industry,
      employee_count: employeeCount,
      task_description: taskDescription,
      task_frequency: taskFrequency,
      time_spent: timeSpent,
      hourly_rate: hourlyRate,
      tool_preference: toolPreference,
      data_privacy: dataPrivacy,
      terms_agreed: termsAgreed,
    };

    try {
      // Insert data into Supabase
      const { data, error } = await supabase
        .from("automation_calculator_results")
        .insert([formData])
        .select()
        .single();

      if (error) {
        console.error("Error submitting form:", error);
        toast({
          title: "Chyba",
          description: "Nepodařilo se uložit data. Zkuste to prosím znovu.",
          variant: "destructive",
        });
        setIsSubmitting(false);
        return;
      }

      // Redirect to the result page with the ID
      navigate(`/nahradi-te/vysledek/${data.id}`);
    } catch (err) {
      console.error("Unexpected error:", err);
      toast({
        title: "Chyba",
        description: "Došlo k neočekávané chybě. Zkuste to prosím později.",
        variant: "destructive",
      });
      setIsSubmitting(false);
    } finally {
      setIsSubmitting(false);
    }
  };

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <Helmet>
        <title>AI Kalkulačka – Kolik vám AI ušetří? | MAI.cz</title>
        <meta name="description" content="Zjistěte, kolik času a peněz vám může ušetřit automatizace s AI. Bezplatná kalkulačka ROI pro váš byznys s detailní analýzou úspor." />
        <meta property="og:title" content="AI Kalkulačka – Kolik vám AI ušetří? | MAI.cz" />
        <meta property="og:description" content="Zjistěte, kolik času a peněz vám může ušetřit automatizace s AI. Bezplatná kalkulačka ROI pro váš byznys s detailní analýzou úspor." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://mai.cz/nahradi-te" />
        <meta property="og:image" content="https://mai.cz/meta-img-nahradite.png" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:locale" content="cs_CZ" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="AI Kalkulačka – Kolik vám AI ušetří? | MAI.cz" />
        <meta name="twitter:description" content="Zjistěte, kolik času a peněz vám může ušetřit automatizace s AI. Bezplatná kalkulačka ROI pro váš byznys." />
        <meta name="twitter:image" content="https://mai.cz/meta-img-nahradite.png" />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href="https://mai.cz/nahradi-te" />
      </Helmet>
      <div className="min-h-screen flex flex-col bg-gray-50">
        <Navbar />
        <main className="flex-grow">
          <section className="bg-gradient-to-br from-white via-slate-50 to-gray-100 py-12 sm:py-16" aria-labelledby="agents-hero-title">
            <div className="container px-4 sm:px-6 lg:px-8">
              <div className="max-w-4xl mx-auto text-center">
                <motion.h1
                  id="agents-hero-title"
                  className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 text-slate-900"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                >
                  <Calculator className="inline-block h-8 w-8 mr-2 align-middle" />
                  Zjistěte, kolik vám AI ušetří
                </motion.h1>
                <motion.p
                  className="text-lg text-slate-600 mb-6"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.1 }}
                >
                  Spočítejte si potenciál úspor díky automatizaci s umělou inteligencí.
                </motion.p>
                <div className="max-w-md mx-auto">
                  <Progress value={progress} className="h-2 rounded-full mb-4" />
                  <Badge variant="outline">Krok {step} z 5</Badge>
                </div>
              </div>
            </div>
          </section>

          <div className="container px-4 sm:px-6 lg:px-8 py-12">
            <motion.div
              className="max-w-3xl mx-auto"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
            >
              <Card className="shadow-md border-0">
                <CardHeader className="pb-2">
                  {step === 1 && <CardTitle>Informace o vaší firmě</CardTitle>}
                  {step === 2 && <CardTitle>Popis automatizovaného úkolu</CardTitle>}
                  {step === 3 && <CardTitle>Časová náročnost</CardTitle>}
                  {step === 4 && <CardTitle>Technologické preference</CardTitle>}
                  {step === 5 && <CardTitle>Souhlas s podmínkami</CardTitle>}
                  <CardDescription>
                    {step === 1 && "Zadejte základní údaje o vaší společnosti."}
                    {step === 2 && "Popište úkol, který chcete automatizovat."}
                    {step === 3 && "Kolik času nyní trávíte tímto úkolem?"}
                    {step === 4 && "Máte nějaké preference ohledně použitých nástrojů?"}
                    {step === 5 && "Pro dokončení kalkulace prosím potvrďte následující."}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-4">
                    {step === 1 && (
                      <>
                        <div>
                          <Label htmlFor="companyName">Název společnosti</Label>
                          <Input
                            type="text"
                            id="companyName"
                            value={companyName}
                            onChange={(e) => setCompanyName(e.target.value)}
                            required
                          />
                        </div>
                        <div>
                          <Label htmlFor="industry">Odvětví</Label>
                          <Select value={industry} onValueChange={setIndustry}>
                            <SelectTrigger className="w-full">
                              <SelectValue placeholder="Vyberte odvětví" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="E-commerce">E-commerce</SelectItem>
                              <SelectItem value="Marketing">Marketing</SelectItem>
                              <SelectItem value="Finance">Finance</SelectItem>
                              <SelectItem value="IT">IT</SelectItem>
                              <SelectItem value="HR">HR</SelectItem>
                              <SelectItem value="Jiné">Jiné</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div>
                          <Label htmlFor="employeeCount">Počet zaměstnanců</Label>
                          <Input
                            type="number"
                            id="employeeCount"
                            value={employeeCount}
                            onChange={(e) => setEmployeeCount(e.target.value)}
                            required
                          />
                        </div>
                      </>
                    )}

                    {step === 2 && (
                      <>
                        <div>
                          <Label htmlFor="taskDescription">Popis úkolu</Label>
                          <Textarea
                            id="taskDescription"
                            value={taskDescription}
                            onChange={(e) => setTaskDescription(e.target.value)}
                            rows={4}
                            required
                          />
                        </div>
                      </>
                    )}

                    {step === 3 && (
                      <>
                        <div>
                          <Label htmlFor="taskFrequency">Jak často se úkol opakuje?</Label>
                          <Select value={taskFrequency} onValueChange={setTaskFrequency}>
                            <SelectTrigger className="w-full">
                              <SelectValue placeholder="Vyberte frekvenci" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="Denně">Denně</SelectItem>
                              <SelectItem value="Týdně">Týdně</SelectItem>
                              <SelectItem value="Měsíčně">Měsíčně</SelectItem>
                              <SelectItem value="Kvartálně">Kvartálně</SelectItem>
                              <SelectItem value="Ročně">Ročně</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div>
                          <Label htmlFor="timeSpent">Kolik času vám úkol zabere?</Label>
                          <Input
                            type="number"
                            id="timeSpent"
                            value={timeSpent}
                            onChange={(e) => setTimeSpent(e.target.value)}
                            required
                            placeholder="v hodinách"
                          />
                        </div>
                        <div>
                          <Label htmlFor="hourlyRate">Průměrná hodinová sazba</Label>
                          <Input
                            type="number"
                            id="hourlyRate"
                            value={hourlyRate}
                            onChange={(e) => setHourlyRate(e.target.value)}
                            required
                            placeholder="v Kč"
                          />
                        </div>
                      </>
                    )}

                    {step === 4 && (
                      <>
                        <div>
                          <Label htmlFor="toolPreference">Preferovaný nástroj</Label>
                          <RadioGroup value={toolPreference} onValueChange={setToolPreference}>
                            <div className="flex items-center space-x-2">
                              <RadioGroupItem value="MAI Agent" id="r1" />
                              <Label htmlFor="r1">MAI Agent</Label>
                            </div>
                            <div className="flex items-center space-x-2">
                              <RadioGroupItem value="Jiné" id="r2" />
                              <Label htmlFor="r2">Jiné</Label>
                            </div>
                            <div className="flex items-center space-x-2">
                              <RadioGroupItem value="Nevím" id="r3" />
                              <Label htmlFor="r3">Nevím</Label>
                            </div>
                          </RadioGroup>
                        </div>
                      </>
                    )}

                    {step === 5 && (
                      <>
                        <div className="flex items-center space-x-2">
                          <Checkbox id="dataPrivacy" checked={dataPrivacy} onCheckedChange={() => setDataPrivacy(!dataPrivacy)} />
                          <Label htmlFor="dataPrivacy">
                            Souhlasím se zpracováním osobních údajů
                          </Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Checkbox id="termsAgreed" checked={termsAgreed} onCheckedChange={() => setTermsAgreed(!termsAgreed)} />
                          <Label htmlFor="termsAgreed">
                            Souhlasím s podmínkami používání
                          </Label>
                        </div>
                      </>
                    )}

                    <div className="flex justify-between">
                      {step > 1 && (
                        <Button variant="secondary" onClick={prevStep} type="button">
                          Předchozí
                        </Button>
                      )}
                      {step < 5 && (
                        <Button onClick={nextStep} type="button">
                          Další
                        </Button>
                      )}
                      {step === 5 && (
                        <Button type="submit" disabled={isSubmitting}>
                          {isSubmitting ? "Odesílám..." : "Spočítat úspory"}
                        </Button>
                      )}
                    </div>
                  </form>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </main>
        <Footer />
      </div>
    </>
  );
};

export default AutomationCalculator;
