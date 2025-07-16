import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Star, Eye, Calendar, User, Zap, TrendingUp, BarChart3, MessageSquare, Filter, Search } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { supabase } from '@/integrations/supabase/client';
import { toast } from '@/components/ui/use-toast';

interface QuickFunctionHistory {
  id: string;
  user_id: string;
  function_type: string;
  function_title: string;
  input_data: any;
  generated_content: string;
  created_at: string;
  rating?: number;
  feedback?: string;
  user_email?: string;
}

interface QuickFunctionStats {
  totalFunctions: number;
  functionsToday: number;
  averageRating: number;
  ratedFunctions: number;
  popularFunctions: { type: string; count: number }[];
}

const QuickFunctionManagement = () => {
  const [functions, setFunctions] = useState<QuickFunctionHistory[]>([]);
  const [stats, setStats] = useState<QuickFunctionStats>({
    totalFunctions: 0,
    functionsToday: 0,
    averageRating: 0,
    ratedFunctions: 0,
    popularFunctions: []
  });
  const [loading, setLoading] = useState(true);
  const [selectedFunction, setSelectedFunction] = useState<QuickFunctionHistory | null>(null);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [filterRating, setFilterRating] = useState('all');

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    try {
      await Promise.all([loadQuickFunctions(), loadStats()]);
    } catch (error) {
      console.error('Error loading data:', error);
      toast({
        title: "Chyba",
        description: "Nepodařilo se načíst data rychlých funkcí",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  const loadQuickFunctions = async () => {
    const { data: functionsData, error: functionsError } = await supabase
      .from('quick_function_history')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(100);

    if (functionsError) {
      console.error('Error loading quick functions:', functionsError);
      return;
    }

    // Pro admin účely zobrazíme pouze user_id
    const functionsWithUserInfo = (functionsData || []).map(func => ({
      ...func,
      user_email: func.user_id.substring(0, 8) + '...' // Zobrazí zkrácenou verzi user_id
    }));

    setFunctions(functionsWithUserInfo);
  };

  const loadStats = async () => {
    try {
      // Celkový počet funkcí
      const { count: totalFunctions } = await supabase
        .from('quick_function_history')
        .select('*', { count: 'exact' });

      // Funkce dnes
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const { count: functionsToday } = await supabase
        .from('quick_function_history')
        .select('*', { count: 'exact' })
        .gte('created_at', today.toISOString());

      // Statistiky hodnocení
      const { data: ratingData } = await supabase
        .from('quick_function_history')
        .select('rating')
        .not('rating', 'is', null);

      const ratings = ratingData?.map(r => r.rating).filter(r => r !== null) || [];
      const averageRating = ratings.length > 0 ? ratings.reduce((sum, rating) => sum + rating, 0) / ratings.length : 0;

      // Nejpopulárnější funkce
      const { data: popularData } = await supabase
        .from('quick_function_history')
        .select('function_type')
        .gte('created_at', new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString());

      const typeCounts = (popularData || []).reduce((acc, func) => {
        acc[func.function_type] = (acc[func.function_type] || 0) + 1;
        return acc;
      }, {} as Record<string, number>);

      const popularFunctions = Object.entries(typeCounts)
        .map(([type, count]) => ({ type, count }))
        .sort((a, b) => b.count - a.count)
        .slice(0, 5);

      setStats({
        totalFunctions: totalFunctions || 0,
        functionsToday: functionsToday || 0,
        averageRating,
        ratedFunctions: ratings.length,
        popularFunctions
      });
    } catch (error) {
      console.error('Error loading stats:', error);
    }
  };

  const updateRating = async (functionId: string, rating: number, feedback?: string) => {
    try {
      const { error } = await supabase
        .from('quick_function_history')
        .update({ rating, feedback })
        .eq('id', functionId);

      if (error) throw error;

      // Aktualizovat lokální data
      setFunctions(prev => prev.map(func => 
        func.id === functionId ? { ...func, rating, feedback } : func
      ));

      // Aktualizovat statistiky
      await loadStats();

      toast({
        title: "Úspěch",
        description: "Hodnocení bylo uloženo"
      });
    } catch (error) {
      console.error('Error updating rating:', error);
      toast({
        title: "Chyba",
        description: "Nepodařilo se uložit hodnocení",
        variant: "destructive"
      });
    }
  };

  const getFunctionTypeDisplay = (type: string) => {
    const types: Record<string, string> = {
      'email': 'Email odpověď',
      'linkedin-post': 'LinkedIn příspěvek',
      'instagram': 'Instagram obsah',
      'facebook': 'Facebook post',
      'twitter': 'Twitter/X post',
      'youtube': 'YouTube scénář',
      'blog': 'Blog článek',
      'product': 'Popis produktu',
      'ads': 'Reklamní kampaň',
      'newsletter': 'Newsletter',
      'sms-message': 'SMS zpráva',
      'ad-image-generator': 'AI Reklamní obrázky',
      'video-transcription': 'Video → Text',
      'audio-transcription': 'Audio → Text',
      'language-translation': 'Překladač',
      'presentation-maker': 'Prezentace',
      'logo-generator': 'Logo design',
      'content-ideas': 'Nápady na obsah'
    };
    return types[type] || type;
  };

  const renderStars = (rating: number, onRate?: (rating: number) => void, readonly = false) => {
    return (
      <div className="flex items-center gap-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            className={`h-4 w-4 ${
              star <= rating
                ? 'text-yellow-400 fill-yellow-400'
                : 'text-gray-300'
            } ${!readonly && onRate ? 'cursor-pointer hover:text-yellow-300' : ''}`}
            onClick={!readonly && onRate ? () => onRate(star) : undefined}
          />
        ))}
        {rating > 0 && <span className="text-sm text-muted-foreground ml-1">({rating})</span>}
      </div>
    );
  };

  const filteredFunctions = functions.filter(func => {
    const matchesSearch = searchQuery === '' || 
      func.function_title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      func.user_email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      getFunctionTypeDisplay(func.function_type).toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesType = filterType === 'all' || func.function_type === filterType;
    
    const matchesRating = filterRating === 'all' || 
      (filterRating === 'rated' && func.rating) ||
      (filterRating === 'unrated' && !func.rating);
    
    return matchesSearch && matchesType && matchesRating;
  });

  const uniqueTypes = [...new Set(functions.map(f => f.function_type))];

  if (loading) {
    return (
      <div className="flex items-center justify-center py-8">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
        <span className="ml-2">Načítám data...</span>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-foreground mb-2">Správa rychlých funkcí</h2>
        <p className="text-muted-foreground">Přehled a hodnocení vygenerovaných obsahů uživatelů</p>
      </div>

      {/* Statistiky */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <Zap className="h-4 w-4 text-blue-500" />
              <span className="text-sm font-medium">Celkem funkcí</span>
            </div>
            <div className="text-2xl font-bold">{stats.totalFunctions}</div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4 text-green-500" />
              <span className="text-sm font-medium">Dnes</span>
            </div>
            <div className="text-2xl font-bold">{stats.functionsToday}</div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <Star className="h-4 w-4 text-yellow-500" />
              <span className="text-sm font-medium">Průměrné hodnocení</span>
            </div>
            <div className="text-2xl font-bold">
              {stats.averageRating > 0 ? stats.averageRating.toFixed(1) : 'N/A'}
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <BarChart3 className="h-4 w-4 text-purple-500" />
              <span className="text-sm font-medium">Ohodnoceno</span>
            </div>
            <div className="text-2xl font-bold">
              {stats.ratedFunctions}/{stats.totalFunctions}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Nejpopulárnější funkce */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg font-bold text-purple-600">Nejpopulárnější funkce (30 dní)</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {stats.popularFunctions.map((func, index) => (
              <div key={func.type} className="flex items-center justify-between p-2 bg-muted/50 rounded">
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-foreground">{index + 1}.</span>
                  <span>{getFunctionTypeDisplay(func.type)}</span>
                </div>
                <Badge variant="secondary">{func.count}x</Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Filtry */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-wrap gap-4">
            <div className="flex-1 min-w-64">
              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Hledat podle názvu, uživatele nebo typu..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            
            <Select value={filterType} onValueChange={setFilterType}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Typ funkce" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Všechny typy</SelectItem>
                {uniqueTypes.map(type => (
                  <SelectItem key={type} value={type}>
                    {getFunctionTypeDisplay(type)}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            
            <Select value={filterRating} onValueChange={setFilterRating}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Hodnocení" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Všechna hodnocení</SelectItem>
                <SelectItem value="rated">Ohodnocené</SelectItem>
                <SelectItem value="unrated">Neohodnocené</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Seznam funkcí */}
      <Card>
        <CardHeader>
          <CardTitle>Seznam rychlých funkcí ({filteredFunctions.length})</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Datum</TableHead>
                  <TableHead>Uživatel</TableHead>
                  <TableHead>Funkce</TableHead>
                  <TableHead>Typ</TableHead>
                  <TableHead>Hodnocení</TableHead>
                  <TableHead>Akce</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredFunctions.map((func) => (
                  <TableRow key={func.id}>
                    <TableCell className="text-sm">
                      {new Date(func.created_at).toLocaleDateString('cs-CZ', {
                        day: '2-digit',
                        month: '2-digit',
                        year: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit'
                      })}
                    </TableCell>
                    <TableCell className="font-medium">
                      {func.user_email}
                    </TableCell>
                    <TableCell className="max-w-xs truncate">
                      {func.function_title}
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline">
                        {getFunctionTypeDisplay(func.function_type)}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      {func.rating ? (
                        renderStars(func.rating, undefined, true)
                      ) : (
                        <span className="text-muted-foreground">Neohodnoceno</span>
                      )}
                    </TableCell>
                    <TableCell>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => {
                          setSelectedFunction(func);
                          setIsDetailModalOpen(true);
                        }}
                      >
                        <Eye className="h-4 w-4 mr-1" />
                        Detail
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
            
            {filteredFunctions.length === 0 && (
              <div className="text-center py-8 text-gray-500">
                Žádné rychlé funkce nenalezeny
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Detail Modal */}
      <Dialog open={isDetailModalOpen} onOpenChange={setIsDetailModalOpen}>
        <DialogContent className="w-[95vw] max-w-4xl h-auto max-h-[85vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Zap className="h-5 w-5 text-blue-500" />
              {selectedFunction?.function_title}
            </DialogTitle>
            <DialogDescription>
              Detail vygenerované rychlé funkce
            </DialogDescription>
          </DialogHeader>
          
          {selectedFunction && (
            <div className="space-y-6">
              {/* Základní informace */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-sm font-medium text-muted-foreground">Uživatel</Label>
                  <p className="text-sm">{selectedFunction.user_email}</p>
                </div>
                <div>
                  <Label className="text-sm font-medium text-muted-foreground">Datum vytvoření</Label>
                  <p className="text-sm">
                    {new Date(selectedFunction.created_at).toLocaleDateString('cs-CZ', {
                      day: 'numeric',
                      month: 'long',
                      year: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit'
                    })}
                  </p>
                </div>
                <div>
                  <Label className="text-sm font-medium text-muted-foreground">Typ funkce</Label>
                  <p className="text-sm">
                    <Badge variant="outline">
                      {getFunctionTypeDisplay(selectedFunction.function_type)}
                    </Badge>
                  </p>
                </div>
                <div>
                  <Label className="text-sm font-medium text-muted-foreground">Aktuální hodnocení</Label>
                  <div className="mt-1">
                    {selectedFunction.rating ? (
                      renderStars(selectedFunction.rating, undefined, true)
                    ) : (
                      <span className="text-muted-foreground">Neohodnoceno</span>
                    )}
                  </div>
                </div>
              </div>

              {/* Vstupní data */}
              <div>
                <Label className="text-sm font-medium text-muted-foreground">Vstupní data</Label>
                <div className="mt-2 p-3 bg-muted/50 rounded-lg text-sm">
                  <pre className="whitespace-pre-wrap">
                    {JSON.stringify(selectedFunction.input_data, null, 2)}
                  </pre>
                </div>
              </div>

              {/* Vygenerovaný obsah */}
              <div>
                <Label className="text-sm font-medium text-muted-foreground">Vygenerovaný obsah</Label>
                <div className="mt-2 p-4 bg-card border rounded-lg text-sm max-h-60 overflow-y-auto">
                  <div className="whitespace-pre-wrap">
                    {selectedFunction.generated_content}
                  </div>
                </div>
              </div>

              {/* Admin hodnocení */}
              <div className="border-t pt-4">
                <Label className="text-sm font-medium text-muted-foreground">Admin hodnocení</Label>
                <div className="mt-2 space-y-3">
                  <div>
                    <Label className="text-sm">Hodnocení kvality (1-5 hvězd)</Label>
                    <div className="mt-1">
                      {renderStars(
                        selectedFunction.rating || 0,
                        (rating) => updateRating(selectedFunction.id, rating, selectedFunction.feedback)
                      )}
                    </div>
                  </div>
                  
                  <div>
                    <Label className="text-sm">Feedback pro zlepšení</Label>
                    <Textarea
                      placeholder="Volitelný komentář k hodnocení..."
                      value={selectedFunction.feedback || ''}
                      onChange={(e) => {
                        setSelectedFunction(prev => prev ? {...prev, feedback: e.target.value} : null);
                      }}
                      className="mt-1"
                    />
                    <Button
                      size="sm"
                      onClick={() => {
                        if (selectedFunction.rating) {
                          updateRating(selectedFunction.id, selectedFunction.rating, selectedFunction.feedback);
                        }
                      }}
                      className="mt-2"
                      disabled={!selectedFunction.rating}
                    >
                      Uložit feedback
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default QuickFunctionManagement; 