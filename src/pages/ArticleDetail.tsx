
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ArrowLeft, Calendar, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

interface Article {
  id: number;
  title: string;
  description: string;
  content?: string;
  date: string;
  category: string;
  image?: string;
}

const ArticleDetail = () => {
  const { id } = useParams<{ id: string }>();
  const [article, setArticle] = useState<Article | null>(null);
  const [loading, setLoading] = useState(true);

  // Simulujeme načtení článku z API
  useEffect(() => {
    const mockArticles = [
      {
        id: 1,
        title: "OpenAI představil novou verzi GPT-5",
        description: "Nový jazykový model překonává své předchůdce ve všech testech a nabízí pokročilé multimodální schopnosti.",
        content: `
          <p>OpenAI dnes oficiálně představil GPT-5, nejnovější verzi svého pokročilého jazykového modelu, který přináší bezprecedentní schopnosti v oblasti generativní umělé inteligence.</p>
          
          <p>Nový model vykazuje výrazné zlepšení v několika klíčových oblastech:</p>
          <ul>
            <li>Pokročilé multimodální schopnosti, které umožňují modelu lépe pracovat s textem, obrázky, zvukem a videem současně</li>
            <li>Vylepšené rozumění kontextu a dlouhodobá paměť v rámci konverzace</li>
            <li>Přesnější a spolehlivější odpovědi v technických a vědeckých disciplínách</li>
            <li>Významné snížení "halucinací" a nepřesných informací</li>
          </ul>
          
          <p>Model také dosáhl bezprecedentních výsledků v akademických a profesních testech, včetně simulovaných zkoušek z medicíny, práva a dalších specializovaných oborů.</p>
          
          <p>Podle Sama Altmana, CEO OpenAI, představuje GPT-5 významný krok směrem k obecné umělé inteligenci: "Tento model překonává naše očekávání ve všech aspektech. Jeho schopnost porozumět jemným nuancím v zadání a generovat relevantní, přesný a užitečný obsah posouvá hranice toho, co jsme považovali za možné."</p>
          
          <p>GPT-5 bude zpočátku dostupný prostřednictvím API pro vývojáře a postupně se bude zavádět do produktů jako ChatGPT a další aplikace postavené na technologii OpenAI.</p>
          
          <p>Experti z oboru umělé inteligence již nyní hodnotí tuto novou verzi jako přelomovou. "GPT-5 představuje obrovský skok vpřed. Jeho schopnost zpracovávat a propojovat informace z různých zdrojů a modalit otevírá zcela nové možnosti pro výzkum a aplikace AI," uvedla Dr. Jana Nováková, vedoucí výzkumná pracovnice v oblasti umělé inteligence na ČVUT.</p>
        `,
        date: "10. května 2025",
        category: "Nové technologie",
        image: "https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1470&q=80"
      },
      {
        id: 2,
        title: "Česko zavádí regulační rámec pro umělou inteligenci",
        description: "Nová legislativa má zajistit etické využívání AI technologií a ochranu osobních údajů.",
        content: `
          <p>Česká republika dnes přijala komplexní regulační rámec pro vývoj a používání systémů umělé inteligence, čímž se zařadila mezi první země v Evropě s vlastní legislativou v této oblasti.</p>
          
          <p>Nový zákon stanovuje pravidla pro:</p>
          <ul>
            <li>Klasifikaci AI systémů podle úrovně rizika</li>
            <li>Povinné bezpečnostní a etické standardy pro vysoko-rizikové AI aplikace</li>
            <li>Transparentnost algoritmických rozhodnutí</li>
            <li>Ochranu osobních údajů při trénování a provozu AI</li>
          </ul>
          
          <p>"Chceme podporovat inovace a zároveň zajistit, že umělá inteligence bude vyvíjena a používána způsobem, který respektuje základní práva a hodnoty naší společnosti," uvedla ministryně pro vědu a výzkum.</p>
          
          <p>Zákon počítá také se zřízením speciálního úřadu pro dohled nad AI, který bude dohlížet na dodržování nových pravidel a poskytovat podporu vývojářům a uživatelům AI systémů.</p>
          
          <p>Reakce z technologického sektoru jsou smíšené. Zatímco některé společnosti vítají jasná pravidla, jiné se obávají, že přílišná regulace může zpomalit inovace a konkurenceschopnost českých firem na globálním trhu.</p>
          
          <p>"Je důležité najít rovnováhu mezi regulací a inovací. Příliš přísná pravidla by mohla brzdit rozvoj AI v České republice, ale zároveň potřebujeme zajistit bezpečnost a důvěru veřejnosti v tyto technologie," komentoval situaci předseda Asociace pro umělou inteligenci.</p>
        `,
        date: "8. května 2025",
        category: "Regulace",
        image: "https://images.unsplash.com/photo-1518770660439-4636190af475?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1470&q=80"
      },
      {
        id: 3,
        title: "Průlom v oblasti kvantového strojového učení",
        description: "Vědci z MIT dosáhli významného pokroku v kombinaci kvantových počítačů a umělé inteligence.",
        content: `
          <p>Výzkumníci z Massachusetts Institute of Technology (MIT) oznámili průlomový pokrok v oblasti kvantového strojového učení, který by mohl dramaticky urychlit trénování složitých AI modelů.</p>
          
          <p>Nová metoda, publikovaná v prestižním vědeckém časopise Nature, využívá unikátních vlastností kvantových počítačů k provádění paralelních výpočtů na úrovni, která je nedosažitelná pro klasické počítače.</p>
          
          <p>Klíčové aspekty objevu zahrnují:</p>
          <ul>
            <li>Nové kvantové algoritmy schopné zpracovávat masivní datové sady s exponenciálně nižší výpočetní složitostí</li>
            <li>Hybridní architekturu, která kombinuje kvantové a klasické výpočetní přístupy pro maximalizaci efektivity</li>
            <li>Řešení problému kvantové dekoherence, který dosud limitoval praktické využití kvantových počítačů pro AI</li>
          </ul>
          
          <p>"Jedná se o významný krok vpřed v naší snaze propojit dva nejrevolučnější technologické směry současnosti – kvantové výpočty a umělou inteligenci," uvedla Dr. Eleanor Hamilton, vedoucí výzkumného týmu.</p>
          
          <p>Odborníci predikují, že tato technologie by mohla umožnit trénování AI modelů, které jsou desetkrát až stokrát komplexnější než současné state-of-the-art modely, a to při zlomku času a energetické náročnosti.</p>
          
          <p>Několik technologických společností včetně IBM, Google a Microsoft již projevilo zájem o implementaci těchto metod do svých kvantových výpočetních platforem.</p>
        `,
        date: "4. května 2025",
        category: "Výzkum",
        image: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1469&q=80"
      },
      {
        id: 4,
        title: "AI pomáhá v boji s klimatickou změnou",
        description: "Nové modely předpovídají dopady klimatických změn s bezprecedentní přesností a navrhují účinná řešení.",
        content: `
          <p>Konsorcium vedené klimatology a odborníky na umělou inteligenci představilo novou generaci modelů na bázi AI, které významně zpřesňují predikci klimatických změn a pomáhají navrhovat efektivní adaptační strategie.</p>
          
          <p>Tyto modely, které využívají kombinaci pokročilých neuronových sítí a fyzikálních simulací, dokáží:</p>
          <ul>
            <li>Předpovídat lokální dopady globálního oteplování s přesností na úrovni jednotlivých regionů a měst</li>
            <li>Simulovat efektivitu různých opatření pro snížení emisí a adaptaci na změny klimatu</li>
            <li>Optimalizovat energetické sítě pro maximální využití obnovitelných zdrojů</li>
            <li>Navrhovat nejúčinnější strategie zalesňování a ochrany biodiverzity</li>
          </ul>
          
          <p>"Umělá inteligence nám umožňuje zpracovávat a analyzovat klimatická data v bezprecedentním měřítku a s mimořádnou přesností," vysvětluje Dr. Carlos Rodriguez, hlavní výzkumník projektu. "Díky tomu můžeme lépe pochopit složité interakce v klimatickém systému a účinněji plánovat adaptační opatření."</p>
          
          <p>První nasazení těchto modelů v několika pilotních městech už přineslo pozoruhodné výsledky. V Barceloně například AI asistovala při návrhu nového systému městské zeleně, který dokáže snížit lokální teplotu až o 3°C během letních vln horka, a zároveň optimalizuje spotřebu vody.</p>
          
          <p>Modely jsou poskytovány zdarma vládám a organizacím po celém světě jako součást iniciativy na podporu klimatické odolnosti.</p>
        `,
        date: "1. května 2025",
        category: "Životní prostředí",
        image: "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1472&q=80"
      },
      {
        id: 5,
        title: "Umělá inteligence revolučně mění zdravotnictví",
        description: "Diagnostické systémy založené na AI dosahují přesnosti převyšující zkušené lékaře při rozpoznávání vzácných onemocnění.",
        content: `
          <p>Nová generace diagnostických systémů založených na umělé inteligenci dosahuje přesnosti, která v některých oblastech překonává i zkušené lékaře. Tyto systémy se ukazují jako zvláště účinné při identifikaci vzácných a obtížně diagnostikovatelných onemocnění.</p>
          
          <p>Nejnovější výzkum publikovaný v odborném časopise New England Journal of Medicine ukazuje, že AI systémy dosahují:</p>
          <ul>
            <li>O 23% vyšší přesnosti při diagnostice vzácných genetických onemocnění</li>
            <li>O 17% rychlejší identifikace raných stádií některých typů rakoviny</li>
            <li>Snížení falešně pozitivních diagnóz o 35% při zachování vysoké sensitivity</li>
          </ul>
          
          <p>"Tyto systémy nepřicházejí, aby nahradily lékaře, ale aby jim poskytly mocný nástroj pro lepší a rychlejší diagnostiku," zdůrazňuje prof. MUDr. Jan Horák, přednosta Kliniky pokročilé diagnostiky Všeobecné fakultní nemocnice v Praze. "V praxi vidíme, že kombinace zkušeného lékaře a AI vede k nejlepším výsledkům."</p>
          
          <p>Ministerstvo zdravotnictví již zahájilo pilotní projekt implementace těchto technologií ve vybraných českých nemocnicích. Počáteční výsledky jsou slibné – v nemocnicích zapojených do projektu došlo ke zkrácení času potřebného pro stanovení diagnózy o průměrně 40%.</p>
          
          <p>Odborníci však také upozorňují na potřebu pečlivého testování, certifikace a transparentnosti těchto systémů, stejně jako na nutnost zachování lidského dohledu a odpovědnosti za konečná rozhodnutí.</p>
          
          <p>"Je důležité zajistit, aby tyto technologie byly implementovány odpovědně a eticky, s důrazem na bezpečnost pacientů a ochranu jejich osobních údajů," dodává předsedkyně České lékařské komory.</p>
        `,
        date: "28. dubna 2025",
        category: "Zdravotnictví",
        image: "https://images.unsplash.com/photo-1649972904349-6e44c42644a7?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1470&q=80"
      }
    ];

    const foundArticle = mockArticles.find(a => a.id === parseInt(id || "0"));
    
    setTimeout(() => {
      setArticle(foundArticle || null);
      setLoading(false);
    }, 500);
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-grow py-12">
          <div className="container">
            <div className="animate-pulse space-y-4">
              <div className="h-10 bg-gray-200 rounded w-3/4"></div>
              <div className="h-6 bg-gray-200 rounded w-1/2"></div>
              <div className="h-96 bg-gray-200 rounded"></div>
              <div className="space-y-2">
                <div className="h-4 bg-gray-200 rounded"></div>
                <div className="h-4 bg-gray-200 rounded"></div>
                <div className="h-4 bg-gray-200 rounded"></div>
                <div className="h-4 bg-gray-200 rounded"></div>
              </div>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  if (!article) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-grow py-12">
          <div className="container text-center py-20">
            <h1 className="text-3xl font-bold mb-4">Článek nenalezen</h1>
            <p className="mb-8 text-gray-600">Požadovaný článek bohužel neexistuje nebo byl odstraněn.</p>
            <Link to="/news">
              <Button className="bg-gradient-to-r from-agent-purple to-agent-blue hover:opacity-90">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Zpět na přehled novinek
              </Button>
            </Link>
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
          <div className="mb-8">
            <Link to="/news" className="inline-flex items-center text-gray-600 hover:text-agent-purple transition-colors">
              <ArrowLeft className="mr-2 h-4 w-4" />
              <span>Zpět na přehled novinek</span>
            </Link>
          </div>

          <article>
            <div className="mb-8">
              <div className="flex items-center gap-3 text-sm text-gray-500 mb-4">
                <span className="bg-gray-100 px-3 py-1 rounded-full">{article.category}</span>
                <span className="flex items-center gap-1">
                  <Calendar className="h-4 w-4" />
                  {article.date}
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="h-4 w-4" />
                  5 min čtení
                </span>
              </div>
              
              <h1 className="text-4xl font-bold mb-6">{article.title}</h1>
              <p className="text-xl text-gray-600 mb-8">{article.description}</p>
            </div>
            
            {article.image && (
              <div className="relative h-[400px] mb-10 rounded-xl overflow-hidden">
                <img 
                  src={article.image} 
                  alt={article.title}
                  className="w-full h-full object-cover"
                />
              </div>
            )}
            
            <div 
              className="prose prose-lg max-w-none"
              dangerouslySetInnerHTML={{ __html: article.content || '' }} 
            />
            
            <Separator className="my-8" />
            
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <Button variant="outline" className="rounded-full">
                  AI & Technologie
                </Button>
                <Button variant="outline" className="rounded-full">
                  Inovace
                </Button>
              </div>
              
              <Button variant="outline" className="flex items-center gap-2">
                Sdílet článek
              </Button>
            </div>
          </article>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default ArticleDetail;
