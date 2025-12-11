import React, { useState, useEffect, useMemo, useCallback } from "react";
import { useSearchParams } from "react-router-dom";
import {
  Search,
  ArrowRight,
  Sparkles,
  HelpCircle,
  Play,
  Filter,
  X,
  Zap
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

import { UnifiedHelpModal } from "@/components/ui/unified-help-modal";
import { useAuth } from "@/hooks/use-auth";
import { quickFunctionRegistry } from "@/components/quick-functions/registry";
import { categories } from "@/components/quick-functions/config/categories";
import { QuickFunction } from "@/components/quick-functions/types";

interface QuickFunctionsPageProps {
  openSlidePanel: (type: string, title: string, description: string, icon: React.ReactNode, preFilledData?: any) => void;
  userOnboardingData?: {
    use_cases: string[];
    problems_expectations: string;
    company_info: any;
    phone_number: string;
    user_industry: string;
  } | null;
}

const QuickFunctionsPage = ({ openSlidePanel, userOnboardingData }: QuickFunctionsPageProps) => {
  // Nastavení výchozí kategorie podle oboru uživatele
  const getInitialCategory = () => {
    if (userOnboardingData?.user_industry) {
      // Najdeme odpovídající kategorii podle oboru uživatele
      const userCategory = categories.find(cat => cat.id === userOnboardingData.user_industry);
      return userCategory ? userOnboardingData.user_industry : 'all';
    }
    return 'all';
  };

  const [selectedCategory, setSelectedCategory] = useState<string>(getInitialCategory());
  const [showAllFunctions, setShowAllFunctions] = useState<boolean>(false);
  const [searchParams, setSearchParams] = useSearchParams();
  const [isHelpDialogOpen, setIsHelpDialogOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  
  const { user } = useAuth();
  // Quick functions onboarding logic - odstraněno, používáme pouze UnifiedHelpModal
  
  // Handler pro kliknutí na tlačítko Pomoc
  const handleHelpClick = () => {
    setIsHelpDialogOpen(true);
  };

  const functions: QuickFunction[] = quickFunctionRegistry;

  // Aktualizace kategorie při změně user_industry
  useEffect(() => {
    if (userOnboardingData?.user_industry && selectedCategory === 'all') {
      const userCategory = categories.find(cat => cat.id === userOnboardingData.user_industry);
      if (userCategory) {
        setSelectedCategory(userOnboardingData.user_industry);
      }
    }
  }, [userOnboardingData?.user_industry]);

  // Check for parameters and open specific function from URL
  useEffect(() => {
    const openFunction = searchParams.get('openFunction');
    const preFilledDataParam = searchParams.get('preFilledData');
    
    // Legacy support for editMode
    const editMode = searchParams.get('editMode');
    const type = searchParams.get('type');
    const inputDataParam = searchParams.get('inputData');

    // Handle new openFunction parameter
    if (openFunction) {
      const targetFunction = functions.find(func => func.id === openFunction);
      if (targetFunction) {
        let preFilledData = {};
        
        if (preFilledDataParam) {
          try {
            preFilledData = JSON.parse(decodeURIComponent(preFilledDataParam));
          } catch (error) {
            console.error('Error parsing pre-filled data from URL:', error);
          }
        }
        
        openSlidePanel(targetFunction.id, targetFunction.title, targetFunction.description, targetFunction.icon, preFilledData);
        setSearchParams({});
        return;
      }
    }

    // Legacy support for editMode
    if (editMode === 'true' && type && inputDataParam) {
      try {
        const inputData = JSON.parse(decodeURIComponent(inputDataParam));
        const targetFunction = functions.find(func => func.id === type);
        if (targetFunction) {
          openSlidePanel(targetFunction.id, targetFunction.title, targetFunction.description, targetFunction.icon, inputData);
          setSearchParams({});
        }
      } catch (error) {
        console.error('Error parsing input data from URL:', error);
        setSearchParams({});
      }
    }
  }, [searchParams, setSearchParams, openSlidePanel, functions]);

  // Memoized personalized sorting with ROI - optimalizace výkonu
  const personalizedFunctions = useMemo(() => {
    if (!userOnboardingData?.use_cases?.length) {
      return [...functions].sort((a, b) => {
        if (a.roiScore !== b.roiScore) {
          return (b.roiScore || 0) - (a.roiScore || 0);
        }
        const tierOrder = { 'top': 0, 'high': 1, 'medium': 2 };
        return tierOrder[a.tier] - tierOrder[b.tier];
      });
    }

    const functionsWithScore = functions.map(func => {
      const relevanceScore = func.useCaseRelevance?.filter(useCase => 
        userOnboardingData.use_cases.includes(useCase)
      ).length || 0;
      return { ...func, relevanceScore };
    });

    return functionsWithScore.sort((a, b) => {
      if (a.relevanceScore !== b.relevanceScore) {
        return b.relevanceScore - a.relevanceScore;
      }
      if (a.roiScore !== b.roiScore) {
        return (b.roiScore || 0) - (a.roiScore || 0);
      }
      const tierOrder = { 'top': 0, 'high': 1, 'medium': 2 };
      return tierOrder[a.tier] - tierOrder[b.tier];
    });
  }, [functions, userOnboardingData?.use_cases]);
  
  // Memoized filtered functions - optimalizace výkonu při filtrování
  const filteredFunctions = useMemo(() => {
    return personalizedFunctions.filter(func => {
      const matchesCategory = selectedCategory === 'all' || func.category === selectedCategory;
      const matchesSearch = searchQuery === '' || 
        func.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        func.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        func.badge.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [personalizedFunctions, selectedCategory, searchQuery]);

  // Paging logika místo načítání všech prvků najednou - zlepší scroll performance
  const itemsPerPage = 12;
  const [currentPage, setCurrentPage] = useState(1);
  
  const { displayedFunctions, hasMoreFunctions, totalPages } = useMemo(() => {
    if (showAllFunctions) {
      return {
        displayedFunctions: filteredFunctions,
        hasMoreFunctions: false,
        totalPages: 1
      };
    }
    
    const totalItems = filteredFunctions.length;
    const totalPagesCalc = Math.ceil(totalItems / itemsPerPage);
    const startIndex = 0;
    const endIndex = currentPage * itemsPerPage;
    
    return {
      displayedFunctions: filteredFunctions.slice(startIndex, endIndex),
      hasMoreFunctions: endIndex < totalItems,
      totalPages: totalPagesCalc
    };
  }, [filteredFunctions, showAllFunctions, currentPage, itemsPerPage]);

  // Optimalizované callback funkce
  const clearSearch = useCallback(() => {
    setSearchQuery('');
    setCurrentPage(1); // Reset na první stránku při vymazání vyhledávání
  }, []);
  
  const handleCategoryChange = useCallback((category: string) => {
    setSelectedCategory(category);
    setShowAllFunctions(false);
    setCurrentPage(1); // Reset na první stránku při změně kategorie
  }, []);
  
  const handleShowMore = useCallback(() => {
    setCurrentPage(prev => prev + 1);
  }, []);
  
  const handleShowAll = useCallback(() => {
    setShowAllFunctions(true);
  }, []);

  const handleFunctionClick = useCallback((func: any) => {
    openSlidePanel(func.id, func.title, func.description, func.icon);
  }, [openSlidePanel]);

  // Reset stránky při změně vyhledávání
  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery]);

  return (
    <div className="min-h-screen">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Horizontal Hero Section - Spotify Style */}
        <div className="relative overflow-hidden bg-gradient-to-br from-gray-50 to-white dark:from-gray-900 dark:to-gray-950 rounded-2xl border border-gray-200 dark:border-gray-800 shadow-sm p-6 md:p-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            {/* Left side - Icon and Title */}
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 md:w-16 md:h-16 bg-slate-700 dark:bg-slate-600 rounded-2xl flex items-center justify-center shadow-sm">
                <Zap className="h-7 w-7 md:h-8 md:w-8 text-white" />
              </div>
              <div>
                <h1 className="text-xl md:text-2xl font-bold text-gray-900 dark:text-white">
                  Rychlé Funkce
                </h1>
                <p className="text-gray-600 dark:text-gray-400 text-sm md:text-base">
                  1 → Klikni • 2 → Vyplň • 3 → Stáhni
                </p>
              </div>
            </div>
              
            {/* Right side - Actions */}
            <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-full text-xs font-medium">
                <Sparkles className="h-3 w-3" />
                AI nástroje pro každý den
              </div>
              
              <Button 
                variant="outline"
                className="border-gray-300 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-full h-10 px-4 font-semibold"
                onClick={handleHelpClick}
              >
                <HelpCircle className="w-4 h-4 mr-2" />
                Jak to funguje?
              </Button>
              
              <UnifiedHelpModal
                isOpen={isHelpDialogOpen}
                onOpenChange={setIsHelpDialogOpen}
                type="quick-functions"
              />
            </div>
          </div>
        </div>

        {/* Search and Filter Section - Spotify Style */}
        <div className="space-y-4">
          {/* Search Bar */}
          <div className="flex justify-center">
            <div className="relative w-full max-w-lg">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                type="text"
                placeholder="Hledat funkce..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-12 pr-10 h-11 text-sm bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800 focus:border-slate-700 dark:focus:border-slate-600 focus:ring-slate-700 dark:focus:ring-slate-600 rounded-full shadow-sm"
              />
              {searchQuery && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={clearSearch}
                  className="absolute right-2 top-1/2 transform -translate-y-1/2 h-7 w-7 p-0 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full"
                >
                  <X className="h-3 w-3" />
                </Button>
              )}
            </div>
          </div>

          {/* Categories Filter - Spotify Pills */}
          <div className="flex items-center justify-center">
            <div className="flex gap-2 p-1.5 bg-gray-100 dark:bg-gray-900 rounded-full overflow-x-auto">
              {categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => handleCategoryChange(category.id)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 whitespace-nowrap ${
                    selectedCategory === category.id
                      ? 'bg-slate-700 dark:bg-slate-600 text-white shadow-sm'
                      : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-50 dark:hover:bg-gray-800'
                  }`}
                >
                  {category.name}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Results Section - Optimalizováno pro scrollování */}
        <div className="space-y-6" style={{ willChange: 'auto', containIntrinsicSize: 'auto' }}>
          {searchQuery && (
            <div className="text-center">
              <p className="text-gray-600 dark:text-gray-300 text-sm">
                Nalezeno <span className="font-semibold">{filteredFunctions.length}</span> funkcí pro "<span className="font-semibold">{searchQuery}</span>"
              </p>
            </div>
          )}

          {selectedCategory === 'all' && !searchQuery && (
            <div className="text-center space-y-1">
              <h2 className="text-lg font-bold text-gray-900 dark:text-white">
                ⭐ Seřazeno podle efektivity
              </h2>
              <p className="text-gray-600 dark:text-gray-300 text-sm">
                Nejvýnosnější funkce jsou první
              </p>
            </div>
          )}

          {/* Functions Grid - Spotify Style */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 scroll-smooth">
            {displayedFunctions.map((func) => (
              <Card
                key={func.id}
                className="group cursor-pointer transition-all duration-200 hover:shadow-lg border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 rounded-2xl overflow-hidden shadow-sm"
                onClick={() => handleFunctionClick(func)}
              >
                {/* Preview Image Space */}
                <div className="relative h-40 bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-700 dark:to-gray-800 flex items-center justify-center border-b border-gray-100 dark:border-gray-700 overflow-hidden">
                  {func.image ? (
                    <div className="relative w-full h-full">
                      <img 
                        src={func.image} 
                        alt={func.title}
                        className={`w-full h-full object-cover transition-transform duration-200 group-hover:scale-102 ${
                          func.badge.includes('Připravuje se') ? 'opacity-60 grayscale-[0.3]' : ''
                        }`}
                        loading="lazy"
                        decoding="async"
                        onLoad={(e) => {
                          // Fade in efekt po načtení
                          e.currentTarget.style.opacity = func.badge.includes('Připravuje se') ? '0.6' : '1';
                        }}
                        style={{ 
                          opacity: 0, 
                          transition: 'opacity 0.3s ease-in-out',
                          filter: func.badge.includes('Připravuje se') ? 'grayscale(0.3)' : 'none'
                        }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent group-hover:from-black/30 transition-all duration-200" />
                      
                      {/* Jemný "Připravuje se" tag */}
                      {func.badge.includes('Připravuje se') && (
                        <div className="absolute top-2 left-2 px-2 py-1 bg-amber-50/95 dark:bg-amber-900/90 text-amber-600 dark:text-amber-300 text-xs font-medium rounded-md shadow-sm backdrop-blur-sm border border-amber-200/50 dark:border-amber-700/50">
                          <div className="flex items-center gap-1">
                            <div className="w-1.5 h-1.5 bg-amber-500 rounded-full animate-pulse"></div>
                            Připravuje se
                          </div>
                        </div>
                      )}
                      
                      <div className="absolute top-2 right-2 p-1.5 bg-white/90 dark:bg-gray-800/90 text-gray-600 dark:text-gray-300 rounded-lg shadow-sm backdrop-blur-sm">
                        {typeof func.icon === 'string' || typeof func.icon === 'number' ? func.icon : React.isValidElement(func.icon) ? func.icon : null}
                      </div>
                    </div>
                  ) : (
                    <div className={`text-6xl transition-all duration-200 group-hover:scale-105 ${
                      func.badge.includes('Připravuje se') ? 'opacity-50' : 'opacity-70'
                    }`}>
                      {typeof func.icon === 'string' || typeof func.icon === 'number' ? func.icon : React.isValidElement(func.icon) ? func.icon : null}
                      {func.badge.includes('Připravuje se') && (
                        <div className="absolute top-2 left-2 px-2 py-1 bg-amber-50/95 dark:bg-amber-900/90 text-amber-600 dark:text-amber-300 text-xs font-medium rounded-md shadow-sm backdrop-blur-sm border border-amber-200/50 dark:border-amber-700/50">
                          <div className="flex items-center gap-1">
                            <div className="w-1.5 h-1.5 bg-amber-500 rounded-full animate-pulse"></div>
                            Připravuje se
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>

                <CardHeader className="p-5">
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-2">
                      <CardTitle className="text-lg font-bold text-gray-900 dark:text-white group-hover:text-primary transition-colors duration-500 leading-tight">
                        {func.title}
                      </CardTitle>
                      <span className="text-xs px-2 py-1 rounded-full bg-primary/10 text-primary font-medium border border-primary/20 whitespace-nowrap">
                        {func.badge}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                      {func.description}
                    </p>
                  </div>
                </CardHeader>
                
                <CardContent className="px-5 pb-5">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400">
                      <div className="p-1 rounded-full bg-gray-100 dark:bg-gray-700">
                        <Filter className="h-3 w-3" />
                      </div>
                      <span className="capitalize font-medium">{func.category}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="h-1 w-8 bg-gradient-to-r from-primary/30 to-primary rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
                      <ArrowRight className="h-4 w-4 text-gray-400 group-hover:text-primary transition-colors duration-200" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Progressive Loading Buttons */}
          {hasMoreFunctions && (
            <div className="flex justify-center gap-3 pt-4">
              <Button 
                variant="outline" 
                size="sm"
                onClick={handleShowMore}
                className="gap-1 px-4 py-2 border-gray-200 hover:border-gray-300 text-sm"
              >
                Zobrazit další ({displayedFunctions.length}/{filteredFunctions.length})
                <ArrowRight className="h-3 w-3" />
              </Button>
              <Button 
                variant="outline" 
                size="sm"
                onClick={handleShowAll}
                className="gap-1 px-4 py-2 border-gray-200 hover:border-gray-300 text-sm"
              >
                Zobrazit všech {filteredFunctions.length}
                <Sparkles className="h-3 w-3" />
              </Button>
            </div>
          )}

          {/* No Results */}
          {filteredFunctions.length === 0 && (
            <div className="text-center py-12">
              <div className="mx-auto w-16 h-16 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center mb-4">
                <Search className="h-6 w-6 text-gray-400" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                Žádné výsledky
              </h3>
              <p className="text-gray-600 dark:text-gray-300 mb-4 max-w-sm mx-auto text-sm">
                {searchQuery 
                  ? `Nenašli jsme žádné funkce pro "${searchQuery}"`
                  : `V kategorii "${categories.find(c => c.id === selectedCategory)?.name}" nejsou žádné funkce`
                }
              </p>
              {searchQuery && (
                <Button variant="outline" size="sm" onClick={clearSearch}>
                  Vymazat vyhledávání
                </Button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default QuickFunctionsPage; 