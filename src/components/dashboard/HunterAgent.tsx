import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useToast } from '@/hooks/use-toast';
import { supabase } from '@/lib/supabase';
import { 
  Package, Play, RefreshCw, Search, TrendingUp, 
  Clock, ExternalLink, MapPin, Eye, Image as ImageIcon, Loader2, Settings, ChevronDown
} from 'lucide-react';
import { motion } from 'framer-motion';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';

interface HunterAgentProps {
  agentSlug: string;
  onBack: () => void;
}

interface BazosListing {
  id: string;
  external_id: string;
  url: string;
  title: string;
  description: string;
  price: number;
  location: string;
  zip_code: string;
  images: string[];
  view_count: number;
  status: string;
  first_seen_at: string;
  last_seen_at: string;
  created_at: string;
}

const HunterAgent: React.FC<HunterAgentProps> = ({ agentSlug, onBack }) => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isScanning, setIsScanning] = useState(false);
  const [listings, setListings] = useState<BazosListing[]>([]);
  const [loading, setLoading] = useState(true);
  const [maxPages, setMaxPages] = useState(1);
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [stats, setStats] = useState({
    total: 0,
    today: 0,
    avgPrice: 0,
  });
  const { toast } = useToast();

  // Load listings from database
  const loadListings = async () => {
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from('bazos_listings')
        .select('*')
        .eq('status', 'active')
        .order('created_at', { ascending: false })
        .limit(50);

      if (error) throw error;

      setListings(data || []);
      
      // Calculate stats
      const total = data?.length || 0;
      const today = data?.filter(item => {
        const createdDate = new Date(item.created_at);
        const todayDate = new Date();
        return createdDate.toDateString() === todayDate.toDateString();
      }).length || 0;
      
      const avgPrice = data?.length 
        ? Math.round(data.reduce((sum, item) => sum + (item.price || 0), 0) / data.length)
        : 0;

      setStats({ total, today, avgPrice });
    } catch (error) {
      console.error('Error loading listings:', error);
      toast({
        title: 'Chyba při načítání',
        description: 'Nepodařilo se načíst inzeráty',
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  };

  // Trigger scraping
  const handleScan = async () => {
    setIsScanning(true);
    try {
      const response = await fetch(
        `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/hunter-agent?action=scrape&pages=${maxPages}`,
        {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${import.meta.env.VITE_SUPABASE_ANON_KEY}`,
          },
        }
      );

      if (!response.ok) throw new Error('Scraping failed');

      const result = await response.json();
      
      toast({
        title: 'Skenování dokončeno',
        description: `Nalezeno ${result.data.scraping.listings_found} inzerátů, ${result.data.sync.new} nových`,
      });

      // Reload listings
      await loadListings();
    } catch (error) {
      console.error('Error scanning:', error);
      toast({
        title: 'Chyba při skenování',
        description: 'Nepodařilo se načíst nové inzeráty',
        variant: 'destructive',
      });
    } finally {
      setIsScanning(false);
    }
  };

  useEffect(() => {
    loadListings();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-50 dark:from-gray-950 dark:to-gray-900">
      {/* Header */}
      <div className="border-b border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950">
        <div className="container mx-auto px-4 sm:px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Button variant="ghost" onClick={onBack} className="text-sm">
                ← Zpět
              </Button>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-500/10 to-orange-500/10 flex items-center justify-center">
                  <Package className="w-6 h-6 text-amber-600 dark:text-amber-400" />
                </div>
                <div>
                  <h1 className="text-xl font-semibold text-gray-950 dark:text-white">AI Hunter</h1>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Marketplace monitoring</p>
                </div>
              </div>
            </div>
            <Button 
              onClick={handleScan}
              disabled={isScanning}
              className="bg-amber-600 hover:bg-amber-700 text-white"
            >
              {isScanning ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Skenuji...
                </>
              ) : (
                <>
                  <Play className="w-4 h-4 mr-2" />
                  Spustit skenování
                </>
              )}
            </Button>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800">
            <TabsTrigger value="dashboard">Dashboard</TabsTrigger>
            <TabsTrigger value="listings">Inzeráty ({stats.total})</TabsTrigger>
          </TabsList>

          {/* Dashboard Tab */}
          <TabsContent value="dashboard" className="space-y-6">
            {/* Advanced Settings */}
            <Collapsible open={showAdvanced} onOpenChange={setShowAdvanced}>
              <Card>
                <CardHeader>
                  <CollapsibleTrigger asChild>
                    <Button variant="ghost" className="w-full justify-between p-0 hover:bg-transparent">
                      <div className="flex items-center gap-2">
                        <Settings className="w-4 h-4" />
                        <CardTitle className="text-base">Nastavení skenování</CardTitle>
                      </div>
                      <ChevronDown className={`w-4 h-4 transition-transform ${showAdvanced ? 'rotate-180' : ''}`} />
                    </Button>
                  </CollapsibleTrigger>
                </CardHeader>
                <CollapsibleContent>
                  <CardContent>
                    <div className="space-y-4">
                      <div>
                        <Label htmlFor="maxPages" className="text-sm font-medium">
                          Počet stránek ke skenování
                        </Label>
                        <Input
                          id="maxPages"
                          type="number"
                          min="1"
                          max="50"
                          value={maxPages}
                          onChange={(e) => setMaxPages(Math.max(1, Math.min(50, parseInt(e.target.value) || 1)))}
                          className="mt-2"
                        />
                        <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">
                          Každá stránka obsahuje ~20 inzerátů. Doporučeno: 1-20 stránek.
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </CollapsibleContent>
              </Card>
            </Collapsible>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400">
                    Celkem inzerátů
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-gray-950 dark:text-white">
                    {stats.total}
                  </div>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                    v databázi
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400">
                    Nové dnes
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-green-600 dark:text-green-400">
                    {stats.today}
                  </div>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                    za posledních 24h
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400">
                    Průměrná cena
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-blue-600 dark:text-blue-400">
                    {stats.avgPrice.toLocaleString()} Kč
                  </div>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                    všechny kategorie
                  </p>
                </CardContent>
              </Card>
            </div>

            {/* Info Card */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Jak Hunter Agent funguje</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-amber-100 dark:bg-amber-900/30 flex items-center justify-center flex-shrink-0">
                    <Search className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-950 dark:text-white mb-1">Automatický monitoring</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Agent každých 10 minut skenuje Bazoš.cz kategorii PC a ukládá nové inzeráty
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center flex-shrink-0">
                    <TrendingUp className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-950 dark:text-white mb-1">AI analýza produktů</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Využívá OpenRouter Gemini Flash pro extrakci kompletních dat včetně popisů a obrázků
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-green-100 dark:bg-green-900/30 flex items-center justify-center flex-shrink-0">
                    <RefreshCw className="w-4 h-4 text-green-600 dark:text-green-400" />
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-950 dark:text-white mb-1">Synchronizace dat</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Automaticky aktualizuje existující inzeráty a označuje smazané
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Listings Tab */}
          <TabsContent value="listings" className="space-y-4">
            {loading ? (
              <div className="flex items-center justify-center py-12">
                <Loader2 className="w-8 h-8 animate-spin text-gray-400" />
              </div>
            ) : listings.length === 0 ? (
              <Card>
                <CardContent className="py-12 text-center">
                  <Package className="w-12 h-12 mx-auto text-gray-400 mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
                    Zatím žádné inzeráty
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                    Spusťte první skenování pro načtení inzerátů z Bazoše
                  </p>
                  <Button onClick={handleScan} disabled={isScanning}>
                    <Play className="w-4 h-4 mr-2" />
                    Spustit skenování
                  </Button>
                </CardContent>
              </Card>
            ) : (
              <div className="grid grid-cols-1 gap-4">
                {listings.map((listing, index) => (
                  <motion.div
                    key={listing.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <Card className="hover:shadow-lg transition-shadow">
                      <CardContent className="p-6">
                        <div className="flex gap-4">
                          {/* Image */}
                          {listing.images && listing.images.length > 0 ? (
                            <div className="w-32 h-32 flex-shrink-0 rounded-lg overflow-hidden bg-gray-100 dark:bg-gray-800">
                              <img 
                                src={listing.images[0]} 
                                alt={listing.title}
                                className="w-full h-full object-cover"
                                onError={(e) => {
                                  const target = e.target as HTMLImageElement;
                                  target.style.display = 'none';
                                }}
                              />
                            </div>
                          ) : (
                            <div className="w-32 h-32 flex-shrink-0 rounded-lg bg-gray-100 dark:bg-gray-800 flex items-center justify-center">
                              <ImageIcon className="w-8 h-8 text-gray-400" />
                            </div>
                          )}

                          {/* Content */}
                          <div className="flex-1 min-w-0">
                            <div className="flex items-start justify-between gap-4 mb-2">
                              <div className="flex-1 min-w-0">
                                <h3 className="text-lg font-semibold text-gray-950 dark:text-white mb-1 truncate">
                                  {listing.title}
                                </h3>
                                <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-400 mb-2">
                                  {listing.location && (
                                    <div className="flex items-center gap-1">
                                      <MapPin className="w-4 h-4" />
                                      {listing.location}
                                    </div>
                                  )}
                                  {listing.view_count > 0 && (
                                    <div className="flex items-center gap-1">
                                      <Eye className="w-4 h-4" />
                                      {listing.view_count}
                                    </div>
                                  )}
                                  <div className="flex items-center gap-1">
                                    <Clock className="w-4 h-4" />
                                    {new Date(listing.created_at).toLocaleDateString('cs-CZ')}
                                  </div>
                                </div>
                              </div>
                              <div className="text-right flex-shrink-0">
                                {listing.price && (
                                  <div>
                                    <div className="text-2xl font-bold text-gray-950 dark:text-white">
                                      {listing.price.toLocaleString()} Kč
                                    </div>
                                    {listing.raw_data?.price_rating && (
                                      <div className="mt-1">
                                        {listing.raw_data.price_rating === 'good' && (
                                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400">
                                            <TrendingUp className="w-3 h-3" />
                                            Výhodná cena
                                          </span>
                                        )}
                                        {listing.raw_data.price_rating === 'average' && (
                                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400">
                                            Průměrná cena
                                          </span>
                                        )}
                                        {listing.raw_data.price_rating === 'high' && (
                                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400">
                                            Vyšší cena
                                          </span>
                                        )}
                                      </div>
                                    )}
                                  </div>
                                )}
                              </div>
                            </div>

                            {listing.description && (
                              <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2 mb-3">
                                {listing.description}
                              </p>
                            )}

                            <div className="flex items-center gap-2">
                              <Button 
                                variant="outline" 
                                size="sm"
                                onClick={() => window.open(listing.url, '_blank')}
                              >
                                <ExternalLink className="w-4 h-4 mr-1" />
                                Zobrazit inzerát
                              </Button>
                              <Badge variant="secondary">
                                ID: {listing.external_id}
                              </Badge>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default HunterAgent;
