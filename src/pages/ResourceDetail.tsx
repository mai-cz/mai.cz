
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
          content: "Tato sekce obsahuje nejnovější generativní modely zaměřené na zpracování a generování přirozeného jazyka (NLP/NLG). Najdete zde velké jazykové modely (LLM) jako GPT-4o, Claude 3, Gemini, Llama 3 a další. Tyto modely vynikají ve tvorbě textu, konverzaci, překladu, sumarizaci, analýze sentimentu a dalších úlohách vyžadujících porozumění a generování lidského jazyka.\n\nPro každý model uvádíme jeho parametry, kontext (počet tokenů), schopnosti, typické případy použití a srovnání výkonu. Zvláštní pozornost věnujeme praktickému nasazení těchto modelů v různých odvětvích:\n\n• Automatizace zákaznické podpory pomocí konverzačních botů\n• Tvorba personalizovaného marketingového obsahu\n• Asistence při psaní dokumentů, e-mailů a reportů\n• Extrakcé informací z rozsáhlých textových databází\n• Překlad a lokalizace obsahu\n• Generování kódu a dokumentace pro vývojáře\n\nSoučástí jsou i příklady prompt inženýrství a optimalizace dotazů pro dosažení nejlepších výsledků."
        },
        {
          title: "Generativní modely pro vizuální obsah",
          content: "Generativní modely pro počítačové vidění zažívají revoluci díky pokročilým architekturám jako jsou difuzní modely. V této sekci naleznete modely jako DALL-E 3, Midjourney, Stable Diffusion XL a další nástroje pro generování a editaci obrazů.\n\nDetailně popisujeme jejich schopnosti v oblastech jako:\n\n• Text-to-image generování - převod textových popisů na fotorealistické obrazy\n• Úpravy a vylepšení stávajících obrázků (inpainting, outpainting)\n• Stylové přenosy a konzistentní personalizace\n• Video generování a animace\n• 3D modelování a renderování na základě textových instrukcí\n\nKaždý model doplňujeme o praktické tipy pro formulaci promptů, nastavení parametrů a workflow pro integraci do kreativních a produkčních procesů. Uvádíme také případové studie úspěšného nasazení těchto technologií v marketingu, designu produktů, architektuře, filmové produkci a vzdělávání."
        },
        {
          title: "Multimodální generativní modely",
          content: "Nejnovějším trendem v oblasti generativní AI jsou multimodální modely, které dokáží zpracovávat a generovat obsah napříč různými médii - text, obraz, zvuk i video. Tato sekce obsahuje modely jako GPT-4o, Gemini, Claude 3 Opus a další pokročilé architektury.\n\nTyto modely vynikají v úlohách jako:\n\n• Generování textu na základě obrázků a naopak\n• Vytváření obrázků a animací podle textových popisů\n• Převod mezi různými formáty obsahu (text-to-speech, image-to-text)\n• Porozumění a práce s komplexním obsahem zahrnujícím více typů médií\n• Generování a anotace videí\n\nUvádíme konkrétní příklady, jak tyto modely revolucionizují průmyslová odvětví:\n\n• Automatizace tvorby obsahu pro sociální média\n• Personalizovaná vzdělávací zkušenost\n• Virtual shopping asistenti s vizuálním porozuměním\n• Inteligentní analýza dokumentů s multimediálním obsahem\n• Interaktivní prezentace a reporty kombinující text, obrázky a animace"
        },
        {
          title: "Generativní AI v podnikovém prostředí",
          content: "Tato sekce se věnuje praktickému nasazení generativních AI modelů ve firemním prostředí a poskytuje osvědčené postupy pro úspěšnou implementaci. Zabýváme se tématy jako:\n\n• Výběr vhodného modelu podle konkrétních podnikových potřeb a rozpočtu\n• On-premise vs. cloud řešení generativních AI modelů\n• Fine-tuning a adaptace předtrénovaných modelů na specifické domény\n• Bezpečná integrace generativní AI do existujících podnikových procesů a systémů\n• Měření ROI a obchodních přínosů implementace generativní AI\n• Překonávání typických překážek při adopci generativní AI v organizaci\n\nUvádíme také konkrétní úspěšné případové studie nasazení generativní AI v různých odvětvích:\n\n• Automatizace procesů ve finančních institucích\n• Personalizace zákaznické zkušenosti v maloobchodě\n• Optimalizace výzkumu a vývoje ve farmaceutickém průmyslu\n• Zefektivnění právních procesů pomocí generativní AI\n• Automatizace tvorby obsahu v médiích a marketingu"
        },
        {
          title: "Klasické AI modely a jejich synergické využití s generativní AI",
          content: "Ačkoli generativní AI dominuje současnému vývoji, klasické modely strojového učení mají stále nezastupitelnou roli, zejména při práci se strukturovanými daty a prediktivních úlohách. V této sekci se zabýváme efektivní kombinací klasických a generativních přístupů pro komplexnější řešení.\n\nPopisujeme metody a architektury jako:\n\n• Využití generativních modelů pro augmentaci dat při trénování klasických modelů\n• Kombinace prediktivních analytických modelů s generativními pro vysvětlení a vizualizaci výsledků\n• Zřetězení generativních a diskriminačních modelů pro komplexní úlohy\n• Hybridní architektury kombinující tradiční ML a generativní AI pro specifické domény\n\nTento holistický přístup umožňuje organizacím maximalizovat hodnotu jejich AI investic a vytvářet robustnější a výkonnější řešení."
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
          content: "Tato sekce pokrývá základní terminologii generativní umělé inteligence, která se stala dominantní silou v současném AI ekosystému.\n\n• Generativní AI - systémy schopné vytvářet nový obsah (text, obrázky, zvuk, video) na základě naučených vzorů a kontextu\n• Velké jazykové modely (LLM) - masivní neuronové sítě trénované na obrovských textových korpusech, schopné generovat a zpracovávat přirozený jazyk\n• Transformer architektura - převratná neuronová architektura s mechanismem pozornosti, která tvoří základ většiny moderních generativních modelů\n• Foundation model - rozsáhlý předtrénovaný model sloužící jako základ pro různé downstream aplikace\n• Fine-tuning - proces adaptace předtrénovaného modelu na specifický úkol nebo doménu pomocí menšího množství specializovaných dat\n• Prompt engineering - technika konstrukce efektivních vstupních textů (promptů) pro maximalizaci kvality výstupů z generativních modelů\n• Retrieval-Augmented Generation (RAG) - technika kombinující vyhledávání informací z externí znalostní báze s generativními schopnostmi jazykových modelů\n• Token - základní jednotka informace zpracovávaná jazykovými modely, typicky slovo nebo část slova\n• Inference - proces generování výstupů AI modelem na základě vstupů\n• Hallucination - fenomén, kdy generativní model vytváří nepravdivé nebo vymyšlené informace prezentované jako fakta\n• Temperature - parametr ovlivňující náhodnost a kreativitu generovaného obsahu\n• Multimodální model - model schopný zpracovávat a generovat více typů médií (text, obraz, zvuk)"
        },
        {
          title: "Generativní architektury a technologie",
          content: "V této části vysvětlujeme klíčové architektury a technologie pohánějící současnou revoluci v generativní AI.\n\n• Difuzní model - generativní model založený na postupném přidávání a odstraňování šumu, používaný především pro generování obrazů\n• Stable Diffusion - populární open-source implementace difuzního modelu pro generování obrazů\n• Latent space - vícerozměrný prostor, kde jsou reprezentovány komprimované podoby dat v generativních modelech\n• Autoregresivní generování - metoda, kdy model generuje výstup sekvenčně, prvek po prvku, využívající dříve vygenerované prvky jako kontext\n• Attention mechanism - mechanismus umožňující modelu zaměřit se na relevantní části vstupu při generování výstupu\n• KV-cache - optimalizační technika pro urychlení inference transformerových modelů\n• Quantization - technika redukce přesnosti parametrů modelu pro zmenšení velikosti a zrychlení inference\n• LoRA (Low-Rank Adaptation) - efektivní metoda pro adaptaci velkých modelů s minimem dodatečných parametrů\n• RLHF (Reinforcement Learning from Human Feedback) - technika využívající zpětnou vazbu od lidí k vylepšení chování generativních modelů\n• Chain-of-thought - promptovací technika vedoucí model k zobrazení kroků uvažování před poskytnutím konečné odpovědi\n• Agents - systémy postavené na LLM schopné autonomního plánování a provádění úkolů"
        },
        {
          title: "Praktické aplikace generativní AI",
          content: "Tato sekce se zaměřuje na terminologii spojenou s praktickým nasazením generativních modelů v různých odvětvích a situacích.\n\n• AI Copilot - asistivní nástroj založený na generativní AI pomáhající uživatelům s různými úlohami\n• LLMOps - soubor praktik pro nasazení a správu velkých jazykových modelů v produkčním prostředí\n• Embeddings - numerické reprezentace slov nebo dokumentů zachycující jejich sémantický význam\n• Vector database - specializovaná databáze optimalizovaná pro ukládání a efektivní vyhledávání vektorových reprezentací\n• Semantic search - vyhledávání založené na významu a kontextu spíše než na přesné shodě klíčových slov\n• Content generation - automatická tvorba textů, obrázků a dalšího obsahu pomocí generativních modelů\n• Synthetic data generation - vytváření umělých datasetů pro trénink a testování dalších modelů\n• Prompt template - standardizovaný formát pro konstrukci promptů pro konkrétní aplikaci\n• Context window - maximální délka kontextu, který model dokáže zpracovat\n• Function calling - schopnost LLM rozpoznat potřebu volání externí funkce a formátovat argumenty\n• Output guardrails - mechanismy zajišťující, že výstupy generativních modelů splňují požadované standardy bezpečnosti a kvality"
        },
        {
          title: "Etika a regulace generativní AI",
          content: "Tato sekce pokrývá terminologii spojenou s etickými aspekty a nastupující regulací generativní AI.\n\n• AI Act - komplexní regulační rámec Evropské unie pro umělou inteligenci\n• Responsible AI - soubor principů a praktik zajišťujících etické a společensky prospěšné využívání AI\n• AI alignment - úsilí zajistit, aby cíle a chování AI systémů byly v souladu s lidskými hodnotami a záměry\n• AI safety - výzkumná oblast zaměřená na minimalizaci rizik spojených s pokročilými AI systémy\n• Content watermarking - techniky pro označení AI generovaného obsahu umožňující jeho identifikaci\n• AI generated content (AIGC) - jakýkoli obsah vytvořený částečně nebo zcela pomocí generativních AI modelů\n• Deepfake - syntetická média vytvořená AI, kde osoba na obrázku nebo videu je nahrazena podobou někoho jiného\n• Bias (předpojatost) v generativních modelech - tendence modelů reprodukovat nebo zesilovat společenské předsudky přítomné v trénovacích datech\n• Data poisoning - záměrná manipulace s trénovacími daty s cílem negativně ovlivnit chování AI modelu\n• Explainable generative AI - přístupy umožňující porozumět a interpretovat proces generování obsahu AI modely\n• Red teaming - praktika systematického testování AI modelů s cílem odhalit potenciální zranitelnosti a rizika"
        },
        {
          title: "Budoucí trendy v generativní AI",
          content: "V této sekci představujeme vznikající trendy a koncepty, které pravděpodobně budou formovat budoucnost generativní AI.\n\n• Multimodal foundation models - pokročilé modely schopné pracovat současně s textem, obrazem, zvukem a videem\n• Generative agents - autonomní AI systémy s vlastními cíli a schopností plánování využívající generativní modely\n• Agentic workflows - systémy, kde několik AI agentů spolupracuje na komplexních úkolech\n• Artificial General Intelligence (AGI) - hypotetická forma AI schopná porozumět, učit se a aplikovat znalosti napříč širokým spektrem úkolů na úrovni člověka\n• Local generative AI - provozování generativních modelů lokálně na zařízeních uživatelů místo v cloudu\n• Personalized AI - generativní modely adaptované na preference a potřeby konkrétního uživatele\n• Causal reasoning in generative models - schopnost generativních modelů rozumět kauzálním vztahům, nejen korelacím\n• Federated generative learning - přístup umožňující trénování generativních modelů bez centralizace citlivých dat\n• On-device fine-tuning - adaptace generativních modelů přímo na zařízení uživatele pomocí lokálních dat\n• Synthetic economy - ekonomický ekosystém kolem tvorby, distribuce a monetizace AI generovaného obsahu\n• AI-enhanced creativity - nové formy tvorby kombinující lidskou kreativitu s generativními schopnostmi AI"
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
          content: "Tato úvodní sekce identifikuje specifické etické výzvy spojené s generativními AI modely, které vyžadují zvláštní pozornost.\n\n• Dezinformace a falešný obsah - Generativní AI dokáže vytvářet vysoce realistický, ale zcela vymyšlený obsah, který může být použit k šíření dezinformací nebo k vytváření deepfakes.\n\n• Porušování autorských práv a plagiátorství - Modely trénované na chráněném obsahu mohou generovat výstupy, které připomínají nebo reprodukují díla chráněná autorským právem.\n\n• Masová automatizace obsahu - Schopnost rychle generovat velké množství obsahu může vést k zaplavení informačního prostoru umělým obsahem s potenciálně škodlivými společenskými dopady.\n\n• Personifikace a antropomorfizace - Přirozená konverzační schopnost generativních modelů může vést k vytvoření iluzivního vztahu mezi uživatelem a AI, což může mít psychologické dopady.\n\n• Zneužití pro kriminální činnost - Generativní modely mohou být zneužity k vytváření škodlivého obsahu, phishingových zpráv nebo k automatizaci kybernetických útoků.\n\n• Algoritmické předsudky a diskriminace - Generativní modely mohou reprodukovat a zesilovat společenské předsudky a stereotypy přítomné v trénovacích datech.\n\nTyto výzvy vyžadují nové přístupy k vývoji, regulaci a používání generativní AI, které jdou nad rámec obecných etických principů pro tradiční AI systémy."
        },
        {
          title: "Základní etické principy pro generativní AI",
          content: "Tato sekce definuje základní etické principy, které by měly být respektovány při vývoji a nasazování generativních AI systémů. Tyto principy reflektují specifické vlastnosti a rizika generativních modelů:\n\n• Transparentnost původu - Obsah generovaný AI by měl být jasně označen jako takový, aby příjemci věděli, že interagují s umělým systémem nebo konzumují umělý obsah.\n\n• Informovaný souhlas - Uživatelé by měli být informováni, když jejich data jsou používána k trénování generativních modelů, a mít možnost tento souhlas odvolat.\n\n• Omezení škod - Vývojáři by měli implementovat robustní mechanismy pro prevenci generování škodlivého, nelegálního nebo neetického obsahu.\n\n• Citace a atribuce - Generativní modely by měly uvádět zdroje informací, pokud to je možné, a nepřisvojovat si autorství existujících děl.\n\n• Odpovědnost za výstupy - Organizace nasazující generativní modely by měly nést odpovědnost za obsah, který tyto modely produkují.\n\n• Diverzita a inkluzivita - Generativní modely by měly být navrženy tak, aby sloužily potřebám různorodých skupin a neznevýhodňovaly specifické populace.\n\n• Ochrana soukromí - Generativní modely by neměly odhalovat osobní informace o jednotlivcích, na jejichž datech byly trénovány.\n\n• Udržitelnost - Vývoj a provoz generativních modelů by měl zohledňovat environmentální dopady spojené s výpočetní náročností těchto systémů."
        },
        {
          title: "Praktické směrnice pro vývojáře generativní AI",
          content: "Tato část kodexu poskytuje konkrétní doporučení pro vývojáře pracující na generativních AI systémech:\n\n• Diverzifikace trénovacích dat - Zajistěte, aby trénovací data zahrnovala různorodé perspektivy, kultury a demografické skupiny, čímž se minimalizuje riziko předpojatosti.\n\n• Implementace obsahových filtrů - Vytvořte robustní systémy pro detekci a prevenci generování škodlivého, nelegálního nebo urážlivého obsahu.\n\n• Zavedení mechanismů zpětné vazby - Umožněte uživatelům nahlásit problematické výstupy a využijte tuto zpětnou vazbu k průběžnému zdokonalování systému.\n\n• Testování na předpojatost - Systematicky testujte model na různé formy předpojatosti před nasazením a průběžně během provozu.\n\n• Vytvoření dokumentace modelu - Zdokumentujte limitace modelu, potenciální rizika a případy použití, pro které není model vhodný.\n\n• Implementace mechanismů dohledatelnosti - Zajistěte, aby bylo možné identifikovat, který model generoval konkrétní obsah a s jakými parametry.\n\n• Vývoj nástrojů pro detekci AI obsahu - Investujte do technologií, které pomohou identifikovat obsah vytvořený generativními modely.\n\n• Školení vývojářských týmů - Zajistěte, aby vývojáři byli obeznámeni s etickými aspekty generativní AI a s technikami pro minimalizaci rizik.\n\n• Spolupráce s nezávislými odborníky - Zapojte etické experty, sociology, psychology a další odborníky do procesu vývoje generativních modelů."
        },
        {
          title: "Směrnice pro organizace nasazující generativní AI",
          content: "Tato sekce poskytuje doporučení pro organizace, které implementují generativní AI do svých produktů a služeb:\n\n• Jasné označení AI generovaného obsahu - Zajistěte, aby uživatelé vždy věděli, kdy interagují s AI systémem nebo konzumují obsah vytvořený AI.\n\n• Stanovení hranic použití - Jasně definujte, pro jaké účely může a nemůže být generativní AI ve vaší organizaci používána.\n\n• Vytvoření etického výboru - Ustanovte skupinu odpovědnou za dohled nad etickými aspekty používání generativní AI ve vaší organizaci.\n\n• Pravidelný audit systémů - Provádějte pravidelné kontroly výstupů generativních modelů pro odhalení potenciálních problémů.\n\n• Transparentní komunikace s uživateli - Informujte uživatele o tom, jak vaše generativní AI funguje, jaká má omezení a jak jsou jejich data používána.\n\n• Vytvoření mechanismu stížností - Umožněte uživatelům a zainteresovaným stranám vyjádřit obavy týkající se vašeho použití generativní AI.\n\n• Diverzita v týmech - Zajistěte, aby týmy pracující s generativní AI byly diverzní a zahrnovaly různé perspektivy.\n\n• Školení zaměstnanců - Vzdělávejte zaměstnance o etickém používání generativní AI a o rizicích spojených s touto technologií.\n\n• Plán pro mimořádné události - Připravte strategii pro rychlou reakci v případě, že generativní model produkuje škodlivý nebo problematický obsah."
        },
        {
          title: "Budoucnost etiky generativní AI",
          content: "Závěrečná sekce se zaměřuje na dlouhodobý vývoj etických standardů pro generativní AI a na potřebu průběžné aktualizace tohoto kodexu:\n\n• Adaptace na technologický vývoj - Etické principy a směrnice budou muset být pravidelně aktualizovány s ohledem na rychlý vývoj generativních technologií.\n\n• Mezinárodní spolupráce - Vzhledem ke globální povaze AI je potřeba koordinovaného mezinárodního přístupu k etickým standardům.\n\n• Zapojení veřejnosti - Širší společnost by měla být zapojena do diskuze o etickém vývoji a nasazení generativních modelů.\n\n• Regulační rámce - Etické principy by měly informovat vývoj legislativních a regulačních rámců pro generativní AI.\n\n• Vzdělávání a osvěta - Je potřeba vzdělávat veřejnost o schopnostech, limitech a etických aspektech generativní AI.\n\n• Výzkum dlouhodobých dopadů - Je nezbytné podporovat výzkum dlouhodobých společenských, psychologických a ekonomických dopadů široce dostupných generativních technologií.\n\n• Mezioborová spolupráce - Etika generativní AI vyžaduje spolupráci mezi technologickými experty, etiky, sociálními vědci, právníky a dalšími odborníky.\n\nTento etický kodex není statickým dokumentem, ale spíše výchozím bodem pro kontinuální dialog o tom, jak můžeme zajistit, aby generativní AI byla vyvíjena a používána způsobem, který maximalizuje její přínosy pro společnost a minimalizuje potenciální rizika."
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
