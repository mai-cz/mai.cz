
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
import { useToast } from "@/hooks/use-toast";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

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
  const [isSaved, setIsSaved] = useState(false);
  const { toast } = useToast();

  // Mock data pro detailní stránky zdrojů s důrazem na generativní AI
  const resourcesData: ResourceDetailType[] = [
    {
      id: 1,
      title: "Knihovna AI modelů",
      fullTitle: "Knihovna generativních a dalších AI modelů pro různá odvětví",
      description: "Katalog předtrénovaných modelů pro různé úlohy a aplikace.",
      longDescription: "Naše rozsáhlá knihovna AI modelů vám poskytuje přístup k široké škále generativních a dalších předtrénovaných modelů, které můžete využít pro různé úkoly. Hlavní důraz je kladen na aktuální generativní modely, které umožňují tvorbu textu, obrazu, kódu a dalšího obsahu a jejich praktické využití v podnikání i každodenním životě.",
      type: "Databáze",
      icon: "Database",
      sections: [
        {
          title: "Generativní jazykové modely",
          content: "Tato sekce obsahuje nejnovější generativní modely zaměřené na zpracování a generování přirozeného jazyka (NLP/NLG).\n\n**Co zde najdete:**\n\n• **Velké jazykové modely (LLM)** - GPT-4o, Claude 3, Gemini, Llama 3 a další\n• **Parametry modelů** - počet parametrů, velikost kontextu, schopnosti\n• **Případy použití** - automatizace podpory, tvorba obsahu, asistence při psaní\n\n**Praktické využití:**\n\n• **Automatizace zákaznické podpory** pomocí konverzačních botů\n• **Tvorba personalizovaného marketingového obsahu**\n• **Asistence při psaní** dokumentů, e-mailů a reportů\n• **Extrakce informací** z rozsáhlých textových databází\n• **Překlad a lokalizace** obsahu\n• **Generování kódu** a dokumentace pro vývojáře\n\nSoučástí jsou i **příklady prompt inženýrství** a optimalizace dotazů pro dosažení nejlepších výsledků."
        },
        {
          title: "Generativní modely pro vizuální obsah",
          content: "Generativní modely pro počítačové vidění zažívají revoluci díky pokročilým architekturám jako jsou difuzní modely.\n\n**Klíčové technologie:**\n\n• **DALL-E 3** - pokročilý model od OpenAI\n• **Midjourney** - specializovaný na uměleckou tvorbu\n• **Stable Diffusion XL** - open-source alternativa\n\n**Hlavní schopnosti:**\n\n• **Text-to-image generování** - převod textových popisů na fotorealistické obrazy\n• **Úpravy stávajících obrázků** (inpainting, outpainting)\n• **Stylové přenosy** a konzistentní personalizace\n• **Video generování** a animace\n• **3D modelování** a renderování na základě textových instrukcí\n\n**Praktické využití v odvětvích:**\n\n• **Marketing** - tvorba vizuálů pro kampaně\n• **Design produktů** - prototypování a vizualizace\n• **Architektura** - vizualizace interiérů a exteriérů\n• **Filmová produkce** - koncepty a pre-vizualizace\n• **Vzdělávání** - tvorba ilustrativních materiálů"
        },
        {
          title: "Multimodální generativní modely",
          content: "Nejnovějším trendem v oblasti generativní AI jsou multimodální modely, které dokáží zpracovávat a generovat obsah napříč různými médii.\n\n**Nejvýznamnější modely:**\n\n• **GPT-4o** - zpracovává text, obraz, zvuk i video\n• **Gemini** - pokročilý model od Google\n• **Claude 3 Opus** - model optimalizovaný pro multimodální úlohy\n\n**Klíčové schopnosti:**\n\n• **Generování textu na základě obrázků** a naopak\n• **Vytváření obrázků a animací** podle textových popisů\n• **Převod mezi formáty obsahu** (text-to-speech, image-to-text)\n• **Porozumění komplexnímu obsahu** zahrnujícímu více typů médií\n• **Generování a anotace videí**\n\n**Revoluční využití v průmyslu:**\n\n• **Automatizace tvorby obsahu** pro sociální média\n• **Personalizovaná vzdělávací zkušenost**\n• **Virtual shopping asistenti** s vizuálním porozuměním\n• **Inteligentní analýza dokumentů** s multimediálním obsahem\n• **Interaktivní prezentace** kombinující text, obrázky a animace"
        },
        {
          title: "Generativní AI v podnikovém prostředí",
          content: "Tato sekce se věnuje praktickému nasazení generativních AI modelů ve firemním prostředí.\n\n**Klíčové oblasti implementace:**\n\n• **Výběr vhodného modelu** podle konkrétních podnikových potřeb\n• **On-premise vs. cloud řešení** generativních AI modelů\n• **Fine-tuning** a adaptace předtrénovaných modelů\n• **Bezpečná integrace** do existujících podnikových procesů\n• **Měření ROI** a obchodních přínosů implementace\n\n**Praktické případové studie:**\n\n• **Finanční sektor** - automatizace procesů ve finančních institucích\n• **Maloobchod** - personalizace zákaznické zkušenosti\n• **Farmacie** - optimalizace výzkumu a vývoje\n• **Právní služby** - zefektivnění právních procesů\n• **Média a marketing** - automatizace tvorby obsahu\n\nKaždá případová studie obsahuje konkrétní implementační strategii, výzvy a měřitelné výsledky."
        },
        {
          title: "Klasické AI modely a jejich synergické využití s generativní AI",
          content: "Ačkoli generativní AI dominuje současnému vývoji, klasické modely mají stále nezastupitelnou roli.\n\n**Efektivní kombinace přístupů:**\n\n• **Augmentace dat** - využití generativních modelů pro trénování klasických modelů\n• **Vysvětlení a vizualizace výsledků** - kombinace prediktivních a generativních modelů\n• **Zřetězení modelů** pro komplexní úlohy\n• **Hybridní architektury** pro specifické domény\n\n**Příklady synergického využití:**\n\n• **Predikce + generování textových vysvětlení** - machine learning model predikuje výsledek a generativní model vytvoří jeho vysvětlení\n• **Klasifikace + kreativní rozšíření** - klasický model klasifikuje vstup a generativní model na základě klasifikace generuje rozšířený obsah\n• **Detekce anomálií + generování řešení** - klasický model identifikuje problém a generativní model navrhne řešení\n\nTento holistický přístup umožňuje organizacím maximalizovat hodnotu jejich AI investic a vytvářet robustnější řešení."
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
      fullTitle: "Kompletní slovník pojmů generativní a tradiční umělé inteligence",
      description: "Slovník pojmů z oblasti umělé inteligence a strojového učení.",
      longDescription: "Náš ucelený slovník AI terminologie vám pomůže zorientovat se ve složitém světě generativní i tradiční umělé inteligence. Zvláštní důraz klademe na aktuální terminologii spojenou s generativními modely, které v posledních letech způsobily revoluci v oblasti AI a jejich praktické aplikace.",
      type: "Slovník",
      icon: "Book",
      sections: [
        {
          title: "Základní pojmy generativní AI",
          content: "V této sekci najdete klíčové termíny, které potřebujete znát pro orientaci v generativní AI.\n\n**Klíčové pojmy:**\n\n• **Generativní AI** - systémy schopné vytvářet nový obsah na základě naučených vzorů a kontextu\n\n• **Velké jazykové modely (LLM)** - masivní neuronové sítě trénované na obrovských textových korpusech\n\n• **Transformer architektura** - převratná neuronová architektura s mechanismem pozornosti\n\n• **Foundation model** - rozsáhlý předtrénovaný model sloužící jako základ pro různé aplikace\n\n• **Fine-tuning** - proces adaptace předtrénovaného modelu na specifický úkol\n\n• **Prompt engineering** - technika konstrukce efektivních vstupních textů\n\n• **Retrieval-Augmented Generation (RAG)** - kombinace vyhledávání informací s generativními schopnostmi\n\n• **Token** - základní jednotka informace zpracovávaná jazykovými modely\n\n• **Inference** - proces generování výstupů AI modelem\n\n• **Hallucination** - fenomén, kdy generativní model vytváří nepravdivé informace\n\n• **Temperature** - parametr ovlivňující náhodnost a kreativitu generovaného obsahu\n\n• **Multimodální model** - model schopný zpracovávat více typů médií současně"
        },
        {
          title: "Generativní architektury a technologie",
          content: "V této části vysvětlujeme klíčové architektury a technologie pohánějící současnou revoluci v generativní AI.\n\n**Pokročilé koncepty:**\n\n• **Difuzní model** - generativní model založený na postupném přidávání a odstraňování šumu\n\n• **Stable Diffusion** - populární open-source implementace difuzního modelu\n\n• **Latent space** - vícerozměrný prostor reprezentující komprimované podoby dat\n\n• **Autoregresivní generování** - sekvenční generování prvek po prvku\n\n• **Attention mechanism** - mechanismus zaměření na relevantní části vstupu\n\n• **KV-cache** - optimalizační technika pro urychlení inference\n\n• **Quantization** - redukce přesnosti parametrů pro zmenšení velikosti modelu\n\n• **LoRA (Low-Rank Adaptation)** - efektivní metoda adaptace velkých modelů\n\n• **RLHF (Reinforcement Learning from Human Feedback)** - vylepšení pomocí zpětné vazby\n\n• **Chain-of-thought** - technika vedoucí model k zobrazení kroků uvažování\n\n• **Agents** - systémy schopné autonomního plánování a provádění úkolů"
        },
        {
          title: "Praktické aplikace generativní AI",
          content: "Tato sekce se zaměřuje na terminologii spojenou s praktickým nasazením generativních modelů.\n\n**Užitečné koncepty pro praxi:**\n\n• **AI Copilot** - asistivní nástroj pomáhající uživatelům s různými úlohami\n\n• **LLMOps** - praktiky pro nasazení a správu velkých jazykových modelů\n\n• **Embeddings** - numerické reprezentace zachycující sémantický význam\n\n• **Vector database** - specializovaná databáze pro efektivní vyhledávání vektorů\n\n• **Semantic search** - vyhledávání založené na významu a kontextu\n\n• **Content generation** - automatická tvorba obsahu pomocí AI\n\n• **Synthetic data generation** - vytváření umělých datasetů\n\n• **Prompt template** - standardizovaný formát pro konstrukci promptů\n\n• **Context window** - maximální délka zpracovatelného kontextu\n\n• **Function calling** - schopnost LLM rozpoznat potřebu volání externí funkce\n\n• **Output guardrails** - mechanismy zajišťující kvalitu výstupů"
        },
        {
          title: "Etika a regulace generativní AI",
          content: "Tato sekce pokrývá terminologii spojenou s etickými aspekty a regulací generativní AI.\n\n**Důležité etické a regulační pojmy:**\n\n• **AI Act** - regulační rámec Evropské unie pro umělou inteligenci\n\n• **Responsible AI** - principy zajišťující etické využívání AI\n\n• **AI alignment** - soulad cílů AI systémů s lidskými hodnotami\n\n• **AI safety** - minimalizace rizik spojených s pokročilými AI systémy\n\n• **Content watermarking** - techniky pro označení AI generovaného obsahu\n\n• **AI generated content (AIGC)** - obsah vytvořený pomocí generativní AI\n\n• **Deepfake** - syntetická média nahrazující podobu osob\n\n• **Bias (předpojatost)** - tendence modelů reprodukovat společenské předsudky\n\n• **Data poisoning** - záměrná manipulace s trénovacími daty\n\n• **Explainable generative AI** - přístupy umožňující interpretovat generování\n\n• **Red teaming** - systematické testování modelů pro odhalení rizik"
        },
        {
          title: "Budoucí trendy v generativní AI",
          content: "V této sekci představujeme vznikající trendy, které budou formovat budoucnost generativní AI.\n\n**Nastupující koncepty a technologie:**\n\n• **Multimodal foundation models** - pokročilé modely pro práci s různými typy médií\n\n• **Generative agents** - autonomní AI systémy s vlastními cíli a plánováním\n\n• **Agentic workflows** - spolupráce několika AI agentů na komplexních úkolech\n\n• **Artificial General Intelligence (AGI)** - AI schopná řešit široké spektrum úkolů\n\n• **Local generative AI** - provozování modelů lokálně na zařízeních uživatelů\n\n• **Personalized AI** - modely adaptované na preference konkrétního uživatele\n\n• **Causal reasoning** - schopnost modelů rozumět kauzálním vztahům\n\n• **Federated generative learning** - trénování bez centralizace citlivých dat\n\n• **On-device fine-tuning** - adaptace modelů přímo na zařízení uživatele\n\n• **Synthetic economy** - ekonomický ekosystém kolem AI generovaného obsahu\n\n• **AI-enhanced creativity** - nové formy tvorby kombinující lidskou a umělou kreativitu"
        }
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
      fullTitle: "Etický kodex pro vývoj a využívání generativní umělé inteligence",
      description: "Principy a směrnice pro etické využívání generativní umělé inteligence.",
      longDescription: "Tento komplexní dokument poskytuje etický rámec specificky zaměřený na vývoj a používání generativní umělé inteligence. Vzhledem k bezprecedentním schopnostem generativních modelů vytvářet realistický obsah a interagovat s uživateli, je potřeba zvláštních etických zásad, které adresují jedinečné výzvy v této oblasti.",
      type: "Dokument",
      icon: "ShieldCheck",
      sections: [
        {
          title: "Etické výzvy generativní AI",
          content: "Tato úvodní sekce identifikuje specifické etické výzvy spojené s generativními AI modely.\n\n**Klíčové etické problémy:**\n\n• **Dezinformace a falešný obsah**\n  - Generativní AI dokáže vytvářet vysoce realistický, ale vymyšlený obsah\n  - Riziko zneužití pro deepfakes a cílené dezinformační kampaně\n\n• **Porušování autorských práv**\n  - Modely trénované na chráněném obsahu mohou reprodukovat díla chráněná autorským právem\n  - Nejasné hranice mezi inspirací a plagiátorstvím\n\n• **Masová automatizace obsahu**\n  - Riziko zaplavení informačního prostoru umělým obsahem\n  - Potenciální devalvace autentické lidské tvorby\n\n• **Personifikace a antropomorfizace**\n  - Psychologické dopady vytváření iluzivních vztahů mezi uživatelem a AI\n  - Etické otázky kolem napodobování lidských emocí\n\n• **Zneužití pro kriminální činnost**\n  - Potenciál pro automatizaci kybernetických útoků\n  - Riziko generování škodlivého obsahu a phishingových zpráv\n\n• **Algoritmické předsudky**\n  - Reprodukce a zesilování společenských stereotypů\n  - Diskriminace marginalizovaných skupin"
        },
        {
          title: "Základní etické principy pro generativní AI",
          content: "Tato sekce definuje základní etické principy, které by měly být respektovány při vývoji a nasazování generativních AI systémů.\n\n**Klíčové principy:**\n\n• **Transparentnost původu**\n  - Obsah generovaný AI by měl být jasně označen jako takový\n  - Uživatelé mají právo vědět, kdy interagují s AI\n\n• **Informovaný souhlas**\n  - Transparentní informace o sběru a využití dat pro trénování\n  - Možnost odvolat souhlas s použitím osobních dat\n\n• **Omezení škod**\n  - Robustní mechanismy prevence generování škodlivého obsahu\n  - Prioritizace bezpečnosti uživatelů a společnosti\n\n• **Citace a atribuce**\n  - Uvádění zdrojů informací kde je to možné\n  - Respect k autorství a duševnímu vlastnictví\n\n• **Odpovědnost za výstupy**\n  - Jasné určení odpovědnosti za generovaný obsah\n  - Mechanismy nápravy v případě problematických výstupů\n\n• **Diverzita a inkluzivita**\n  - Design modelů sloužící potřebám různorodých skupin\n  - Aktivní snaha o eliminaci předsudků a diskriminace\n\n• **Ochrana soukromí**\n  - Zabránění odhalování osobních informací o jednotlivcích\n  - Minimalizace využití citlivých dat"
        },
        {
          title: "Praktické směrnice pro vývojáře generativní AI",
          content: "Tato část kodexu poskytuje konkrétní doporučení pro vývojáře pracující na generativních AI systémech.\n\n**Pro vývojáře:**\n\n• **Diverzifikace trénovacích dat**\n  - Zajištění reprezentativnosti různých perspektiv a demografických skupin\n  - Aktivní identifikace a řešení nerovnováhy v datech\n\n• **Implementace obsahových filtrů**\n  - Víceúrovňový přístup k filtrování škodlivého obsahu\n  - Pravidelná aktualizace filtrovacích mechanismů\n\n• **Zpětnovazební mechanismy**\n  - Snadné nahlášení problematických výstupů uživateli\n  - Systematické využívání zpětné vazby ke zlepšování\n\n• **Testování na předpojatost**\n  - Standardizované testy různých forem předpojatosti\n  - Kontinuální monitoring i po nasazení\n\n• **Dokumentace modelu**\n  - Transparentní popis limitací a potenciálních rizik\n  - Jasné vymezení vhodných případů použití\n\n• **Mechanismy dohledatelnosti**\n  - Možnost identifikace konkrétního modelu a parametrů\n  - Auditovatelnost generovaného obsahu\n\n• **Detekce AI obsahu**\n  - Vývoj nástrojů pro rozpoznání generovaného obsahu\n  - Podpora standardů pro označování AI generovaného obsahu"
        },
        {
          title: "Směrnice pro organizace nasazující generativní AI",
          content: "Tato sekce poskytuje doporučení pro organizace implementující generativní AI do svých produktů a služeb.\n\n**Pro organizace:**\n\n• **Označení AI generovaného obsahu**\n  - Jasná a konzistentní identifikace obsahu vytvořeného AI\n  - Transparentní komunikace o využití AI v produktech\n\n• **Stanovení hranic použití**\n  - Jasná interní pravidla pro akceptovatelné využití\n  - Pravidelná revize těchto pravidel s vývojem technologie\n\n• **Etický výbor**\n  - Multidisciplinární tým pro dohled nad etickými aspekty\n  - Pravomoc zastavit problematické implementace\n\n• **Pravidelný audit systémů**\n  - Systematické hodnocení výstupů a jejich dopadů\n  - Nezávislé externí audity pro kritické aplikace\n\n• **Transparentní komunikace**\n  - Edukace uživatelů o limitech a schopnostech AI\n  - Otevřenost ohledně možných rizik a nejistot\n\n• **Mechanismus stížností**\n  - Jednoduchý a efektivní proces pro nahlášení problémů\n  - Jasné postupy pro nápravu identifikovaných problémů\n\n• **Diverzita v týmech**\n  - Různorodé perspektivy při vývoji a testování\n  - Zapojení uživatelů z různých demografických skupin"
        },
        {
          title: "Budoucnost etiky generativní AI",
          content: "Závěrečná sekce se zaměřuje na dlouhodobý vývoj etických standardů pro generativní AI.\n\n**Směr vývoje:**\n\n• **Adaptace na technologický vývoj**\n  - Pravidelná aktualizace etických principů\n  - Anticipace nových etických výzev s vývojem technologie\n\n• **Mezinárodní spolupráce**\n  - Koordinovaný globální přístup k etickým standardům\n  - Sdílení osvědčených postupů napříč jurisdikcemi\n\n• **Zapojení veřejnosti**\n  - Demokratizace diskuse o směřování AI\n  - Začlenění různorodých společenských perspektiv\n\n• **Regulační rámce**\n  - Vyvážený přístup mezi inovacemi a ochranou\n  - Specifická regulace pro vysoce rizikové aplikace\n\n• **Vzdělávání a osvěta**\n  - Zvyšování povědomí o možnostech a limitech AI\n  - Rozvoj kritického myšlení vůči AI generovanému obsahu\n\n• **Výzkum dlouhodobých dopadů**\n  - Studie psychologických a společenských efektů\n  - Anticipace druhořadých a systémových důsledků\n\nTento etický kodex není statickým dokumentem, ale spíše výchozím bodem pro kontinuální dialog o tom, jak zajistit, aby generativní AI byla vyvíjena a používána způsobem, který maximalizuje její přínosy a minimalizuje rizika."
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
        
        // Check local storage to see if this resource is saved
        const savedResources = JSON.parse(localStorage.getItem('savedResources') || '[]');
        setIsSaved(savedResources.some((item: number) => item === Number(id)));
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
  
  // Handle download button click
  const handleDownload = () => {
    if (resource?.downloadLink) {
      // Create a mock PDF with resource content
      const content = `
        ${resource.fullTitle}
        
        ${resource.longDescription}
        
        ${resource.sections.map(section => 
          `${section.title}
          
          ${section.content}`
        ).join('\n\n')}
      `;
      
      const blob = new Blob([content], { type: 'text/plain' });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${resource.title.toLowerCase().replace(/\s+/g, '-')}.txt`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
      
      toast({
        title: "Dokument stažen",
        description: "Soubor byl úspěšně stažen do vašeho zařízení.",
      });
    }
  };
  
  // Handle share button click
  const handleShare = async () => {
    const shareData = {
      title: resource?.fullTitle || "Akademie AI",
      text: resource?.description || "",
      url: window.location.href
    };
    
    try {
      if (navigator.share) {
        await navigator.share(shareData);
        toast({
          title: "Odkaz sdílen",
          description: "Odkaz byl úspěšně sdílen.",
        });
      } else {
        // Fallback for browsers that don't support the Web Share API
        navigator.clipboard.writeText(window.location.href);
        toast({
          title: "Odkaz zkopírován",
          description: "Odkaz byl zkopírován do schránky.",
        });
      }
    } catch (error) {
      console.error("Sharing failed:", error);
      // Fallback if sharing fails
      navigator.clipboard.writeText(window.location.href);
      toast({
        title: "Odkaz zkopírován",
        description: "Odkaz byl zkopírován do schránky.",
      });
    }
  };
  
  // Handle save button click
  const handleSave = () => {
    if (!resource) return;
    
    // Get existing saved resources from local storage
    const savedResources = JSON.parse(localStorage.getItem('savedResources') || '[]');
    
    if (isSaved) {
      // Remove from saved resources
      const updatedResources = savedResources.filter((item: number) => item !== resource.id);
      localStorage.setItem('savedResources', JSON.stringify(updatedResources));
      setIsSaved(false);
      toast({
        title: "Zdroj odebrán",
        description: "Zdroj byl odebrán z vašich uložených položek.",
      });
    } else {
      // Add to saved resources
      const updatedResources = [...savedResources, resource.id];
      localStorage.setItem('savedResources', JSON.stringify(updatedResources));
      setIsSaved(true);
      toast({
        title: "Zdroj uložen",
        description: "Zdroj byl přidán do vašich uložených položek.",
      });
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
                {resource?.icon && renderIcon(resource.icon)}
              </div>
              <div className="flex-grow">
                <div className="flex items-center gap-2 mb-2">
                  <Badge variant="outline" className="font-medium text-gray-600 bg-gray-50">
                    {resource?.type}
                  </Badge>
                </div>
                <h1 className="text-3xl font-bold mb-2">{resource?.fullTitle}</h1>
                <p className="text-gray-600">{resource?.longDescription}</p>
              </div>
            </div>
            
            {/* Akční tlačítka */}
            <div className="flex flex-wrap gap-3 mt-6">
              <TooltipProvider>
                {resource?.downloadLink && (
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <Button 
                        variant="outline" 
                        className="flex items-center gap-2"
                        onClick={handleDownload}
                      >
                        <Download size={16} />
                        Stáhnout
                      </Button>
                    </TooltipTrigger>
                    <TooltipContent>
                      <p>Stáhnout dokument ve formátu TXT</p>
                    </TooltipContent>
                  </Tooltip>
                )}
                {resource?.externalLink && (
                  <Button variant="outline" className="flex items-center gap-2" asChild>
                    <a href={resource.externalLink} target="_blank" rel="noopener noreferrer">
                      <ExternalLink size={16} />
                      Externí odkaz
                    </a>
                  </Button>
                )}
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button 
                      variant="outline" 
                      className="flex items-center gap-2"
                      onClick={handleShare}
                    >
                      <Share2 size={16} />
                      Sdílet
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>Sdílet odkaz na tento zdroj</p>
                  </TooltipContent>
                </Tooltip>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button 
                      variant={isSaved ? "secondary" : "outline"} 
                      className="flex items-center gap-2"
                      onClick={handleSave}
                    >
                      <Bookmark size={16} fill={isSaved ? "currentColor" : "none"} />
                      {isSaved ? "Uloženo" : "Uložit"}
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>{isSaved ? "Odebrat z uložených" : "Uložit pro pozdější čtení"}</p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
            </div>
          </div>
          
          {/* Obsah zdroje */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Hlavní obsah */}
            <div className="lg:col-span-2">
              <div className="bg-white border border-gray-100 rounded-lg p-6 shadow-sm">
                {resource?.sections.map((section, index) => (
                  <div key={index} className={`${index > 0 ? 'mt-8' : ''}`}>
                    <h2 className="text-xl font-bold mb-4">{section.title}</h2>
                    <div className="prose max-w-none text-gray-700">
                      {section.content.split("\n\n").map((paragraph, i) => (
                        <p key={i} className="mb-4" dangerouslySetInnerHTML={{ __html: paragraph.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') }} />
                      ))}
                    </div>
                    {index < (resource?.sections.length || 0) - 1 && (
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
              {resource?.relatedItems && resource.relatedItems.length > 0 && (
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
