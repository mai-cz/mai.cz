
import { useParams, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { 
  Book, 
  Download, 
  Share2, 
  Bookmark, 
  ChevronLeft, 
  ExternalLink,
  Search,
  Database,
  BookOpen,
  FileText,
  ShieldCheck
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

// Tento typ představuje detailní informace o zdroji
interface ResourceDetailType {
  id: number;
  title: string;
  fullTitle: string;
  description: string;
  longDescription: string;
  type: string;
  icon: "Book" | "Database" | "FileText" | "ShieldCheck";
  sections: {
    title: string;
    content: string;
  }[];
  relatedItems?: {
    id: number;
    title: string;
    type: string;
  }[];
  downloadLink?: string;
  externalLink?: string;
}

const ResourceDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [resource, setResource] = useState<ResourceDetailType | null>(null);
  const [loading, setLoading] = useState(true);

  // Mock data pro detailní stránky zdrojů
  const resourcesData: ResourceDetailType[] = [
    {
      id: 1,
      title: "Knihovna AI modelů",
      fullTitle: "Knihovna předtrénovaných AI modelů pro různá odvětví",
      description: "Katalog předtrénovaných modelů pro různé úlohy a aplikace.",
      longDescription: "Naše rozsáhlá knihovna AI modelů vám poskytuje přístup k široké škále předtrénovaných modelů, které můžete využít pro různé úkoly od zpracování přirozeného jazyka přes počítačové vidění až po zpracování zvuku. Všechny modely jsou kategorizovány podle odvětví, úlohy a výkonnostních metrik.",
      type: "Databáze",
      icon: "Database",
      sections: [
        {
          title: "Jazykové modely",
          content: "Tato sekce obsahuje modely zaměřené na zpracování přirozeného jazyka (NLP). Najdete zde modely pro překlad, sumarizaci, klasifikaci textu, generování obsahu a mnoho dalších úloh. Mezi nejvýznamnější patří různé verze GPT, BERT, T5 a další špičkové architektury. Každý model je doplněn o detailní popis jeho parametrů, vstupně-výstupních formátů a typických případů použití. Pro lepší orientaci jsou modely rozděleny podle velikosti (malé, střední, velké) a podle speciálního zaměření (např. modely optimalizované pro český jazyk, právní texty, medicínské dokumenty apod.)."
        },
        {
          title: "Modely pro počítačové vidění",
          content: "Sekce počítačového vidění nabízí širokou škálu modelů pro analýzu a zpracování obrazů a videí. Najdete zde modely pro detekci objektů, segmentaci obrazu, rozpoznávání tváří, generování obrázků, popis scén a mnoho dalších úloh. Významné architektury zahrnují YOLO, ResNet, EfficientNet, DALL-E a další. Modely jsou kategorizovány podle přesnosti, rychlosti inferencí a konkrétních případů použití. Pro praktické nasazení jsou u každého modelu uvedeny ukázky implementace a doporučené konfigurace pro různé hardwarové platformy."
        },
        {
          title: "Multimodální modely",
          content: "Multimodální modely představují nejmodernější přístup, který kombinuje zpracování různých typů vstupů - textu, obrazu, zvuku a dalších modalit. Tato sekce obsahuje modely jako CLIP, který propojuje textové a obrazové porozumění, GPT-4, který kombinuje textové a vizuální schopnosti, a další pokročilé architektury. U každého modelu najdete detailní vysvětlení způsobu, jakým zpracovává různé typy vstupů, příklady použití a postupy pro fine-tuning na specifické úlohy."
        },
        {
          title: "Doporučené postupy",
          content: "Kromě samotných modelů nabízíme také komplexní průvodce a doporučené postupy pro efektivní využívání AI modelů v praxi. Najdete zde informace o výběru správného modelu pro konkrétní úlohu, optimalizaci výkonu, etických aspektech používání AI a metodách validace výsledků. Věnujeme se také postupům pro fine-tuning modelů na vlastních datech a integraci AI modelů do existujících systémů a aplikací."
        },
        {
          title: "Hodnocení a porovnání",
          content: "Pro snadnější výběr vhodného modelu poskytujeme porovnávací tabulky a benchmark testy všech uvedených modelů. Hodnocení zahrnuje metriky jako přesnost, rychlost, paměťové nároky, flexibilitu a další relevantní parametry. Tato sekce vám pomůže rychle identifikovat nejlepší model pro vaše specifické požadavky a omezení, ať už se jedná o nasazení na mobilních zařízeních s omezenými zdroji nebo vysoce výkonné serverové aplikace."
        }
      ],
      relatedItems: [
        { id: 2, title: "AI terminologie", type: "Slovník" },
        { id: 3, title: "Etický kodex pro AI", type: "Dokument" }
      ],
      externalLink: "https://huggingface.co/models"
    },
    {
      id: 2,
      title: "AI terminologie",
      fullTitle: "Kompletní slovník pojmů z oblasti umělé inteligence",
      description: "Slovník pojmů z oblasti umělé inteligence a strojového učení.",
      longDescription: "Náš ucelený slovník AI terminologie vám pomůže zorientovat se ve složitém světě umělé inteligence. Obsahuje detailní vysvětlení klíčových pojmů, konceptů a zkratek používaných v oblasti AI, strojového učení a datové vědy. Slovník je pravidelně aktualizován tak, aby reflektoval nejnovější trendy a vývoj v oblasti.",
      type: "Slovník",
      icon: "Book",
      sections: [
        {
          title: "Základní pojmy AI",
          content: "Tato sekce pokrývá základní terminologii, se kterou se setkáte při studiu umělé inteligence. Najdete zde vysvětlení pojmů jako algoritmus, umělá inteligence, strojové učení, hluboké učení, neuronová síť, umělý neuron, perceptron, aktivační funkce, váhy a bias, zpětná propagace, gradient, epoch, batch, trénovací a testovací data, přeučení (overfitting), nedostatečné učení (underfitting), regularizace, validace, inference, symbolická AI, subsymbolická AI, generativní AI, rekurentní neuronové sítě, konvoluční neuronové sítě, transformerové architektury a mnoho dalších."
        },
        {
          title: "Pokročilé koncepty",
          content: "V této části se zaměřujeme na pokročilé koncepty a techniky používané v moderním výzkumu a vývoji AI. Vysvětlujeme pojmy jako transfer learning, meta-learning, reinforcement learning (zpětnovazební učení), unsupervised learning (učení bez učitele), semi-supervised learning (částečně řízené učení), self-supervised learning (samořízeníé učení), few-shot learning, one-shot learning, zero-shot learning, federated learning, quantum machine learning, neuroevoluční algoritmy, genetické algoritmy, bayesovské sítě, Markovovy procesy, attention mechanisms, transformers, embeddings, autoencodery, GANs (generativní adversariální sítě), difuzní modely a další pokročilé techniky."
        },
        {
          title: "Evaluační metriky",
          content: "Tato sekce se věnuje metrikám používaným k hodnocení výkonu AI modelů. Vysvětlujeme pojmy jako přesnost (accuracy), preciznost (precision), úplnost (recall), F1 skóre, ROC křivka, AUC, matice záměn (confusion matrix), mean squared error, cross-entropy loss, perplexita, BLEU skóre, ROUGE, mean average precision, intersection over union, sensitivity, specificity a další metriky specifické pro různé úlohy jako klasifikace, regrese, detekce objektů, strojový překlad a generování textu."
        },
        {
          title: "Ethika a AI bezpečnost",
          content: "V této sekci vysvětlujeme terminologii spojenou s etickými aspekty a bezpečností AI systémů. Najdete zde pojmy jako AI alignment, explainability (vysvětlitelnost), interpretabilita, spravedlnost (fairness), bias (předpojatost), transparentnost, robustnost, adversarial attacks (adversariální útoky), privacy-preserving machine learning, differential privacy, federated learning, AI governance, AI auditing, responsible AI, value alignment, AI safety, superinteligence, AI alignment problem, AI ethics, model distillation, red teaming, reward hacking a další koncepty důležité pro zodpovědný vývoj a nasazení AI technologií."
        },
        {
          title: "Nejnovější trendy a technologie",
          content: "Tato sekce pokrývá nejnovější trendy, technologie a výzkumné směry v oblasti AI. Vysvětlujeme pojmy jako large language models (LLM), foundation models, multimodal AI, embodied AI, AI agents, chain-of-thought prompting, retrieval-augmented generation (RAG), vector databases, knowledge graphs, neuromorphic computing, synthetic data generation, self-supervised representation learning, continual learning, AI for science, AI for drug discovery, AI for climate modeling, AI-generated content (AIGC) a další aktuální témata."
        },
      ],
      relatedItems: [
        { id: 1, title: "Knihovna AI modelů", type: "Databáze" },
        { id: 3, title: "Etický kodex pro AI", type: "Dokument" }
      ],
      downloadLink: "/resources/ai-dictionary.pdf"
    },
    {
      id: 3,
      title: "Etický kodex pro AI",
      fullTitle: "Etický kodex pro vývoj a využívání umělé inteligence",
      description: "Principy a směrnice pro etické využívání umělé inteligence.",
      longDescription: "Tento komplexní dokument poskytuje rámec pro etické využívání umělé inteligence v různých odvětvích. Zaměřuje se na klíčové principy jako transparentnost, spravedlnost, bezpečnost, soukromí a odpovědnost. Kodex je navržen tak, aby pomohl organizacím, vývojářům a uživatelům AI navigovat složitý svět AI etiky a zajistit, že technologie bude vyvíjena a používána způsobem, který je prospěšný pro společnost jako celek.",
      type: "Dokument",
      icon: "ShieldCheck",
      sections: [
        {
          title: "Základní etické principy",
          content: "Tato sekce definuje základní etické principy, které by měly být respektovány při vývoji a nasazování AI systémů. Mezi klíčové principy patří: 1) Prospěšnost - AI systémy by měly být navrženy tak, aby přinášely pozitivní dopad na jednotlivce a společnost. 2) Neškodnost - AI systémy by neměly způsobovat újmu nebo zhoršovat stávající problémy. 3) Autonomie - AI by měla respektovat svobodu a rozhodovací pravomoci lidí. 4) Spravedlnost - AI systémy by měly být navrženy tak, aby minimalizovaly diskriminaci a nespravedlivé zacházení. 5) Vysvětlitelnost - Procesy a rozhodnutí AI by měly být transparentní a srozumitelné. 6) Zodpovědnost - Vývojáři a provozovatelé AI systémů by měli nést zodpovědnost za jejich fungování a důsledky."
        },
        {
          title: "Praktická implementace",
          content: "Tato část kodexu se zaměřuje na praktickou implementaci etických principů v procesu vývoje AI. Zahrnuje doporučení pro všechny fáze od návrhu přes vývoj až po nasazení a monitorování AI systémů. Klíčové body zahrnují: 1) Etické posouzení dopadů před zahájením vývoje. 2) Diverzita v týmech vyvíjejících AI pro minimalizaci předsudků. 3) Transparentní dokumentace rozhodovacích procesů. 4) Testování na různých skupinách uživatelů. 5) Mechanismy pro sběr zpětné vazby a řešení problémů. 6) Kontinuální monitoring a vyhodnocování etických aspektů nasazených systémů. 7) Jasné definování odpovědnosti za rozhodnutí založená na AI."
        },
        {
          title: "Ochrana soukromí a dat",
          content: "Sekce věnovaná ochraně soukromí a dat zdůrazňuje, že respekt k osobním údajům je základním předpokladem etického využívání AI. Kodex stanovuje následující zásady: 1) Minimalizace dat - sbírat pouze nezbytná data pro daný účel. 2) Transparentnost při sběru dat - jasně informovat uživatele o tom, jaká data jsou sbírána a jak jsou využívána. 3) Zabezpečení dat - implementovat robustní bezpečnostní opatření pro ochranu shromážděných údajů. 4) Právo na soukromí - respektovat právo jednotlivců na kontrolu nad svými údaji. 5) Anonymizace - kde je to možné, pracovat s anonymizovanými daty. 6) Informovaný souhlas - zajistit, že uživatelé rozumí, jak budou jejich data používána, a mají možnost odmítnout."
        },
        {
          title: "Předcházení diskriminaci a předpojatosti",
          content: "Tato klíčová sekce se zaměřuje na strategie pro identifikaci a eliminaci předpojatosti (bias) v AI systémech. Zahrnuje: 1) Systematické testování na různých demografických skupinách. 2) Analýza trénovacích dat z hlediska reprezentativnosti a potenciálních předsudků. 3) Techniky pro zmírňování identifikovaných předsudků. 4) Kontinuální monitoring výstupů po nasazení. 5) Zapojení různorodých stakeholderů do hodnocení systému. 6) Postupy pro dokumentaci limitů systému a potenciálních rizik předpojatosti. 7) Vytváření inkluzivních datových sad, které reprezentují různorodost společnosti."
        },
        {
          title: "Governance a odpovědnost",
          content: "Závěrečná sekce se věnuje struktuře řízení a odpovědnosti za AI systémy. Zahrnuje: 1) Jasné stanovení rolí a odpovědností v rámci organizace. 2) Mechanismy pro interní a externí audit AI systémů. 3) Procesy pro reakci na identifikované etické problémy. 4) Transparentní komunikaci s uživateli o limitech a možnostech systému. 5) Kontinuální vzdělávání týmů v oblasti AI etiky. 6) Spolupráci s externími odborníky a regulačními orgány. 7) Pravidelné přezkoumávání a aktualizaci etických postupů v reakci na nové výzvy a poznatky."
        }
      ],
      relatedItems: [
        { id: 1, title: "Knihovna AI modelů", type: "Databáze" },
        { id: 2, title: "AI terminologie", type: "Slovník" }
      ],
      downloadLink: "/resources/ai-ethics-code.pdf"
    }
  ];

  useEffect(() => {
    if (id) {
      // Simulace načítání dat
      setLoading(true);
      setTimeout(() => {
        const foundResource = resourcesData.find(
          (r) => r.id === Number(id)
        );
        setResource(foundResource || null);
        setLoading(false);
      }, 300);
    }
  }, [id]);

  // Funkce pro výběr správné ikony
  const renderIcon = (iconName: string) => {
    switch (iconName) {
      case "Database":
        return <Database className="h-6 w-6" />;
      case "Book":
        return <Book className="h-6 w-6" />;
      case "FileText":
        return <FileText className="h-6 w-6" />;
      case "ShieldCheck":
        return <ShieldCheck className="h-6 w-6" />;
      default:
        return <Book className="h-6 w-6" />;
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-grow py-12">
          <div className="container">
            <div className="flex justify-center items-center h-64">
              <div className="animate-pulse flex flex-col items-center">
                <div className="rounded-md bg-slate-200 h-8 w-64 mb-4"></div>
                <div className="rounded-md bg-slate-200 h-4 w-96"></div>
              </div>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  if (!resource) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-grow py-12">
          <div className="container">
            <div className="text-center py-12">
              <h1 className="text-2xl font-bold mb-4">Zdroj nebyl nalezen</h1>
              <p className="mb-6">Požadovaný zdroj bohužel neexistuje nebo byl odstraněn.</p>
              <Button onClick={() => navigate('/academy')}>Zpět na Akademii</Button>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow py-12">
        <div className="container">
          {/* Navigace zpět */}
          <div className="mb-6">
            <Button
              variant="outline"
              onClick={() => navigate("/academy")}
              className="flex items-center gap-2"
            >
              <ChevronLeft size={16} />
              Zpět na Akademii
            </Button>
          </div>
          
          {/* Hlavička zdroje */}
          <div className="bg-white border border-gray-100 rounded-lg p-6 mb-8 shadow-sm">
            <div className="flex items-start gap-4">
              <div className="p-3 bg-slate-50 rounded-lg">
                {resource.icon && renderIcon(resource.icon)}
              </div>
              <div className="flex-grow">
                <div className="flex items-center gap-2 mb-2">
                  <Badge variant="outline" className="font-medium text-gray-600 bg-gray-50">
                    {resource.type}
                  </Badge>
                </div>
                <h1 className="text-3xl font-bold mb-2">{resource.fullTitle}</h1>
                <p className="text-gray-600">{resource.longDescription}</p>
              </div>
            </div>
            
            {/* Akční tlačítka */}
            <div className="flex flex-wrap gap-3 mt-6">
              {resource.downloadLink && (
                <Button variant="outline" className="flex items-center gap-2">
                  <Download size={16} />
                  Stáhnout
                </Button>
              )}
              {resource.externalLink && (
                <Button variant="outline" className="flex items-center gap-2" asChild>
                  <a href={resource.externalLink} target="_blank" rel="noopener noreferrer">
                    <ExternalLink size={16} />
                    Externí odkaz
                  </a>
                </Button>
              )}
              <Button variant="outline" className="flex items-center gap-2">
                <Share2 size={16} />
                Sdílet
              </Button>
              <Button variant="outline" className="flex items-center gap-2">
                <Bookmark size={16} />
                Uložit
              </Button>
            </div>
          </div>
          
          {/* Obsah zdroje */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Hlavní obsah */}
            <div className="lg:col-span-2">
              <div className="bg-white border border-gray-100 rounded-lg p-6 shadow-sm">
                {resource.sections.map((section, index) => (
                  <div key={index} className={`${index > 0 ? 'mt-8' : ''}`}>
                    <h2 className="text-xl font-bold mb-4">{section.title}</h2>
                    <p className="text-gray-700 whitespace-pre-line">{section.content}</p>
                    {index < resource.sections.length - 1 && (
                      <Separator className="my-6" />
                    )}
                  </div>
                ))}
              </div>
            </div>
            
            {/* Sidebar */}
            <div className="space-y-6">
              {/* Vyhledávání */}
              <Card>
                <CardContent className="p-4">
                  <div className="relative">
                    <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                    <input
                      type="text"
                      placeholder="Hledat v obsahu..."
                      className="pl-9 pr-4 py-2 w-full border border-gray-200 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-agent-purple focus:border-transparent"
                    />
                  </div>
                </CardContent>
              </Card>
              
              {/* Související zdroje */}
              {resource.relatedItems && resource.relatedItems.length > 0 && (
                <Card>
                  <CardContent className="p-4">
                    <h3 className="font-bold mb-4">Související zdroje</h3>
                    <ul className="space-y-3">
                      {resource.relatedItems.map((item) => (
                        <li key={item.id}>
                          <Button
                            variant="ghost"
                            className="w-full justify-start text-left h-auto py-2"
                            onClick={() => navigate(`/academy/resource/${item.id}`)}
                          >
                            <div>
                              <div className="font-medium">{item.title}</div>
                              <div className="text-xs text-gray-500">{item.type}</div>
                            </div>
                          </Button>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              )}
              
              {/* Potřebujete pomoc? */}
              <Card>
                <CardContent className="p-4">
                  <h3 className="font-bold mb-2">Potřebujete pomoc?</h3>
                  <p className="text-sm text-gray-600 mb-4">Máte dotaz k tomuto zdroji nebo potřebujete další informace?</p>
                  <Button 
                    variant="gradient" 
                    className="w-full"
                    onClick={() => navigate('/contact')}
                  >
                    Kontaktujte nás
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default ResourceDetail;
