import React, { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { Filter, Search, ArrowRight, Sparkles, TrendingUp } from "lucide-react";
import { Button } from "../ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "../ui/card";
import { Badge } from "../ui/badge";
import { Input } from "../ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { 
  quickFunctionRegistry, 
  categories, 
  getFunctionsByCategory, 
  getPersonalizedFunctions,
  getFunctionById
} from "./registry";
import { QuickFunctionProps, QuickFunction } from "./types";
import { commonThemeClasses, themeColors } from "../../lib/theme-colors";

const QuickFunctionsPageRefactored: React.FC<QuickFunctionProps> = ({ 
  openSlidePanel, 
  userOnboardingData 
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [showAllFunctions, setShowAllFunctions] = useState<boolean>(false);
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [searchParams, setSearchParams] = useSearchParams();

  // Check for edit mode and pre-fill data from URL parameters
  useEffect(() => {
    const editMode = searchParams.get('editMode');
    const type = searchParams.get('type');
    const inputDataParam = searchParams.get('inputData');

    if (editMode === 'true' && type && inputDataParam) {
      try {
        const inputData = JSON.parse(decodeURIComponent(inputDataParam));
        
        // Find the function by type
        const targetFunction = getFunctionById(type);
        if (targetFunction) {
          // Open the slide panel with pre-filled data
          openSlidePanel(
            targetFunction.id, 
            targetFunction.title, 
            targetFunction.description, 
            targetFunction.icon,
            inputData
          );
          
          // Clear the URL parameters after opening the panel
          setSearchParams({});
        }
      } catch (error) {
        console.error('Error parsing input data from URL:', error);
        // Clear invalid parameters
        setSearchParams({});
      }
    }
  }, [searchParams, setSearchParams, openSlidePanel]);

  // Get personalized functions based on user data
  const getPersonalizedFunctionsList = (): QuickFunction[] => {
    const userUseCases = userOnboardingData?.use_cases || [];
    return getPersonalizedFunctions(userUseCases);
  };

  // Filter functions based on category and search
  const getFilteredFunctions = (): QuickFunction[] => {
    let functions = selectedCategory === 'personalized' 
      ? getPersonalizedFunctionsList()
      : getFunctionsByCategory(selectedCategory);

    // Apply search filter
    if (searchTerm) {
      functions = functions.filter(func => 
        func.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        func.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        func.useCaseRelevance.some(use => use.toLowerCase().includes(searchTerm.toLowerCase()))
      );
    }

    // Show limited or all functions
    if (!showAllFunctions && selectedCategory !== 'personalized') {
      return functions.slice(0, 6);
    }

    return functions;
  };

  const getTierColor = (tier: string): string => {
    switch (tier) {
      case 'top': return themeColors.variants.badges.top;
      case 'high': return themeColors.variants.badges.high;
      case 'medium': return themeColors.variants.badges.medium;
      default: return themeColors.variants.badges.default;
    }
  };

  const handleFunctionClick = (func: QuickFunction) => {
    openSlidePanel(
      func.id, 
      func.title, 
      func.description, 
      func.icon
    );
  };

  const filteredFunctions = getFilteredFunctions();

  return (
    <div className={`space-y-6 ${commonThemeClasses.pageContainer}`}>
      {/* Header */}
      <div className="text-center space-y-4">
        <h1 className={`text-3xl ${commonThemeClasses.headingPrimary}`}>Rychlé funkce</h1>
        <p className={`text-lg ${commonThemeClasses.textMuted} max-w-2xl mx-auto`}>
          Ušetřete čas s AI nástroji. Vyberte funkci a nechte nás pracovat za vás.
        </p>
      </div>

      {/* Search and Filters */}
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
        <div className="flex-1 max-w-md">
          <div className="relative">
            <Search className={`absolute left-3 top-1/2 transform -translate-y-1/2 ${commonThemeClasses.textMuted} h-4 w-4`} />
            <Input
              placeholder="Hledat funkce..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Filter className={`h-4 w-4 ${commonThemeClasses.textMuted}`} />
          <Select value={selectedCategory} onValueChange={setSelectedCategory}>
            <SelectTrigger className="w-48">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="personalized">
                <div className="flex items-center gap-2">
                  <Sparkles className="h-4 w-4" />
                  Personalizované
                </div>
              </SelectItem>
              {categories.map((category) => (
                <SelectItem key={category.id} value={category.id}>
                  <div className="flex items-center gap-2">
                    {category.icon}
                    {category.name}
                  </div>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Personalized recommendations */}
      {selectedCategory === 'personalized' && userOnboardingData && (
        <div className={`${commonThemeClasses.highlightBlue} p-6 rounded-lg border`}>
          <div className="flex items-center gap-2 mb-3">
            <Sparkles className="h-5 w-5 text-blue-600 dark:text-blue-400" />
            <h3 className="text-lg font-semibold text-blue-900 dark:text-blue-100">
              Doporučeno pro vás
            </h3>
          </div>
          <p className="text-blue-700 dark:text-blue-300 text-sm">
            Na základě vašich use-casů: {userOnboardingData.use_cases?.join(', ')}
          </p>
        </div>
      )}

      {/* Functions Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredFunctions.map((func) => (
          <Card 
            key={func.id}
            className={`${commonThemeClasses.cardHover} cursor-pointer transition-all duration-200 group`}
            onClick={() => handleFunctionClick(func)}
          >
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <div className="flex items-center space-x-2">
                  <div className={`p-2 ${themeColors.variants.iconBackgrounds.blue} rounded-lg group-hover:bg-blue-500/20 transition-colors`}>
                    {func.icon}
                  </div>
                  <div>
                    <CardTitle className={`text-base font-semibold ${commonThemeClasses.headingPrimary}`}>
                      {func.title}
                    </CardTitle>
                    <Badge 
                      variant="outline" 
                      className={`text-xs mt-1 ${getTierColor(func.tier)}`}
                    >
                      {func.badge}
                    </Badge>
                  </div>
                </div>
                <ArrowRight className={`h-4 w-4 ${commonThemeClasses.textMuted} group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors`} />
              </div>
            </CardHeader>
            <CardContent className="pt-0">
              <p className={`text-sm ${commonThemeClasses.textMuted} mb-3`}>
                {func.description}
              </p>
              <div className="flex items-center justify-between">
                <div className="flex flex-wrap gap-1">
                  {func.useCaseRelevance.slice(0, 2).map((use) => (
                    <Badge key={use} variant="secondary" className="text-xs">
                      {use}
                    </Badge>
                  ))}
                </div>
                <div className={`text-xs ${commonThemeClasses.textMuted} font-medium`}>
                  {func.tier === 'top' && <TrendingUp className="h-3 w-3 inline mr-1" />}
                  {func.category}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Show More/Less Button */}
      {selectedCategory !== 'personalized' && quickFunctionRegistry.length > 6 && (
        <div className="text-center">
          <Button
            variant="outline"
            onClick={() => setShowAllFunctions(!showAllFunctions)}
            className="min-w-[200px]"
          >
            {showAllFunctions ? 'Zobrazit méně' : `Zobrazit všechny (${quickFunctionRegistry.length - 6} dalších)`}
          </Button>
        </div>
      )}

      {/* Empty State */}
      {filteredFunctions.length === 0 && (
        <div className="text-center py-12">
          <div className={`w-16 h-16 mx-auto mb-4 ${commonThemeClasses.emptyState} rounded-full flex items-center justify-center`}>
            <Search className={`h-8 w-8 ${commonThemeClasses.textMuted}`} />
          </div>
          <h3 className={`text-lg font-medium ${commonThemeClasses.headingPrimary} mb-2`}>
            Žádné funkce nenalezeny
          </h3>
          <p className={`${commonThemeClasses.textMuted} mb-4`}>
            Zkuste upravit vyhledávací kritéria nebo vybrat jinou kategorii.
          </p>
          <Button 
            variant="outline" 
            onClick={() => {
              setSearchTerm('');
              setSelectedCategory('all');
            }}
          >
            Vymazat filtry
          </Button>
        </div>
      )}
    </div>
  );
};

export default QuickFunctionsPageRefactored; 