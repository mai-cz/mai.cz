import {
  Mail,
  Linkedin,
  MessageSquare,
  Instagram,
  ShoppingBag,
  Newspaper,
  Facebook,
  Twitter,
  Megaphone,
  FileText,
  Youtube,
  Brain
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

interface QuickFunctionsPageProps {
  openSlidePanel: (type: string, title: string, description: string, icon: React.ReactNode) => void;
}

const QuickFunctionsPage = ({ openSlidePanel }: QuickFunctionsPageProps) => {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Rychlé AI Funkce</h2>
        <p className="text-gray-600">AI šablony pro rychlé vytváření obsahu • Seřazeno podle užitečnosti</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Top ROI Functions - Email & Communication */}
        <Card 
          className="hover:shadow-lg transition-shadow cursor-pointer border-l-4 border-l-green-500"
          onClick={() => openSlidePanel('email', 'Email odpověď', 'Profesionální odpověď na email za 10 sekund', <Mail className="h-5 w-5 text-blue-500" />)}
        >
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Mail className="h-5 w-5 text-blue-500" />
              Email odpověď
              <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full">⚡ Nejrychlejší</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600 mb-4">
              Ušetřete 15 minut denně • Použito již 50k+ krát
            </p>
            <Button className="w-full" variant="outline">Vytvořit odpověď</Button>
          </CardContent>
        </Card>

        <Card 
          className="hover:shadow-lg transition-shadow cursor-pointer border-l-4 border-l-green-500"
          onClick={() => openSlidePanel('linkedin-post', 'LinkedIn příspěvek', 'Profesionální příspěvek pro networking a byznys', <Linkedin className="h-5 w-5 text-blue-700" />)}
        >
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Linkedin className="h-5 w-5 text-blue-700" />
              LinkedIn příspěvek
              <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full">💼 Profesionální</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600 mb-4">
              Zvyšuje engagement o 300% • Důvěryhodné pro podnikatele
            </p>
            <Button className="w-full" variant="outline">Vytvořit příspěvek</Button>
          </CardContent>
        </Card>

        <Card 
          className="hover:shadow-lg transition-shadow cursor-pointer border-l-4 border-l-green-500"
          onClick={() => openSlidePanel('sms-message', 'SMS zpráva', 'Rychlá mobilní komunikace', <MessageSquare className="h-5 w-5 text-green-500" />)}
        >
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MessageSquare className="h-5 w-5 text-green-500" />
              SMS zpráva
              <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full">📱 Mobilní</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600 mb-4">
              Perfektní délka • 98% čtecích úspěšnost
            </p>
            <Button className="w-full" variant="outline">Napsat zprávu</Button>
          </CardContent>
        </Card>

        {/* High ROI Functions */}
        <Card 
          className="hover:shadow-lg transition-shadow cursor-pointer border-l-4 border-l-blue-500"
          onClick={() => openSlidePanel('instagram', 'Instagram obsah', 'Trendy Instagram obsah s populárními hashtags', <Instagram className="h-5 w-5 text-pink-500" />)}
        >
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Instagram className="h-5 w-5 text-pink-500" />
              Instagram obsah
              <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-full">📸 Virální</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600 mb-4">
              2x více lajků • Trendy hashtags zahrnuty
            </p>
            <Button className="w-full" variant="outline">Vytvořit obsah</Button>
          </CardContent>
        </Card>

        <Card 
          className="hover:shadow-lg transition-shadow cursor-pointer border-l-4 border-l-blue-500"
          onClick={() => openSlidePanel('product', 'Popis produktu', 'Přesvědčivý popis produktu pro e-shop', <ShoppingBag className="h-5 w-5 text-green-600" />)}
        >
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <ShoppingBag className="h-5 w-5 text-green-600" />
              Popis produktu
              <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-full">💰 Prodejní</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600 mb-4">
              Zvyšuje konverze o 45% • Testováno na tisících produktů
            </p>
            <Button className="w-full" variant="outline">Napsat popis</Button>
          </CardContent>
        </Card>

        <Card 
          className="hover:shadow-lg transition-shadow cursor-pointer border-l-4 border-l-blue-500"
          onClick={() => openSlidePanel('newsletter', 'Newsletter', 'Poutavý newsletter pro odběratele', <Newspaper className="h-5 w-5 text-purple-500" />)}
        >
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Newspaper className="h-5 w-5 text-purple-500" />
              Newsletter
              <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-full">📧 Retention</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600 mb-4">
              65% míra otevření • Profesionální formátování
            </p>
            <Button className="w-full" variant="outline">Sestavit newsletter</Button>
          </CardContent>
        </Card>

        {/* Medium ROI Functions */}
        <Card 
          className="hover:shadow-lg transition-shadow cursor-pointer border-l-4 border-l-orange-500"
          onClick={() => openSlidePanel('facebook', 'Facebook příspěvek', 'Poutavý Facebook obsah pro širší publikum', <Facebook className="h-5 w-5 text-blue-600" />)}
        >
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Facebook className="h-5 w-5 text-blue-600" />
              Facebook příspěvek
              <span className="text-xs bg-orange-100 text-orange-700 px-2 py-1 rounded-full">👥 Komunita</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600 mb-4">
              Dosah všech věkových skupin • Optimalizováno pro sdílení
            </p>
            <Button className="w-full" variant="outline">Vytvořit příspěvek</Button>
          </CardContent>
        </Card>

        <Card 
          className="hover:shadow-lg transition-shadow cursor-pointer border-l-4 border-l-orange-500"
          onClick={() => openSlidePanel('twitter', 'X (Twitter) příspěvek', 'Výstižný příspěvek pro sociální sítě', <Twitter className="h-5 w-5 text-gray-800" />)}
        >
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Twitter className="h-5 w-5 text-gray-800" />
              X (Twitter) příspěvek
              <span className="text-xs bg-orange-100 text-orange-700 px-2 py-1 rounded-full">🔥 Trendy</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600 mb-4">
              Maximální dopad ve 280 znacích • Hashtag optimalizace
            </p>
            <Button className="w-full" variant="outline">Napsat tweet</Button>
          </CardContent>
        </Card>

        <Card 
          className="hover:shadow-lg transition-shadow cursor-pointer border-l-4 border-l-orange-500"
          onClick={() => openSlidePanel('ads', 'Reklamní text', 'Efektivní reklamní text pro Google Ads nebo Facebook', <Megaphone className="h-5 w-5 text-orange-500" />)}
        >
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Megaphone className="h-5 w-5 text-orange-500" />
              Reklamní text
              <span className="text-xs bg-orange-100 text-orange-700 px-2 py-1 rounded-full">🎯 Cílení</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600 mb-4">
              3x vyšší CTR • Testováno na milionových kampaních
            </p>
            <Button className="w-full" variant="outline">Vytvořit reklamu</Button>
          </CardContent>
        </Card>

        {/* Long-form Content */}
        <Card 
          className="hover:shadow-lg transition-shadow cursor-pointer"
          onClick={() => openSlidePanel('blog', 'Blogový článek', 'SEO optimalizovaný článek s klíčovými slovy', <FileText className="h-5 w-5 text-gray-600" />)}
        >
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="h-5 w-5 text-gray-600" />
              Blogový článek
              <span className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded-full">📝 SEO</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600 mb-4">
              Google-ready obsah • Struktura pro vysoké hodnocení
            </p>
            <Button className="w-full" variant="outline">Napsat článek</Button>
          </CardContent>
        </Card>

        <Card 
          className="hover:shadow-lg transition-shadow cursor-pointer"
          onClick={() => openSlidePanel('youtube', 'YouTube scénář', 'Kompletní scénář pro YouTube video včetně hooků', <Youtube className="h-5 w-5 text-red-500" />)}
        >
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Youtube className="h-5 w-5 text-red-500" />
              YouTube scénář
              <span className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded-full">🎬 Video</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600 mb-4">
              Vysoká retention rate • Poutavé hooky a výzvy k akci
            </p>
            <Button className="w-full" variant="outline">Vytvořit scénář</Button>
          </CardContent>
        </Card>

        <Card 
          className="hover:shadow-lg transition-shadow cursor-pointer"
          onClick={() => openSlidePanel('tiktok', 'TikTok nápad', 'Virální nápady na TikTok videa s trendy tématy', <div className="w-5 h-5 bg-black rounded flex items-center justify-center text-white text-xs font-bold">T</div>)}
        >
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <div className="w-5 h-5 bg-black rounded flex items-center justify-center text-white text-xs font-bold">T</div>
              TikTok nápad
              <span className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded-full">🎵 Virální</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600 mb-4">
              Miliony zhlédnutí • Aktuální trendy zahrnuty
            </p>
            <Button className="w-full" variant="outline">Vymyslet nápad</Button>
          </CardContent>
        </Card>

        <Card 
          className="hover:shadow-lg transition-shadow cursor-pointer"
          onClick={() => openSlidePanel('content-ideas', 'Nápady na obsah', 'Kreativní nápady na obsah pro váš brand', <Brain className="h-5 w-5 text-purple-500" />)}
        >
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Brain className="h-5 w-5 text-purple-500" />
              Nápady na obsah
              <span className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded-full">💡 Kreativa</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600 mb-4">
              30 dní plného obsahu • Žádné tvůrčí bloky
            </p>
            <Button className="w-full" variant="outline">Najít nápady</Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default QuickFunctionsPage; 