import { useState, useEffect, useRef } from "react";
import { Search, Users, Zap, FileText, MessageSquare, Book, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/hooks/use-auth";
import { supabase } from "@/integrations/supabase/client";

interface SearchResult {
  id: string;
  title: string;
  description?: string;
  type: 'agent' | 'function' | 'content' | 'community' | 'course' | 'guide' | 'news';
  url: string;
  icon: JSX.Element;
}

const PlatformSearch = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<SearchResult[]>([]);
  const [loading, setLoading] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const getIcon = (type: string) => {
    switch (type) {
      case 'agent':
        return <Users className="h-4 w-4 text-blue-500" />;
      case 'function':
        return <Zap className="h-4 w-4 text-purple-500" />;
      case 'content':
        return <FileText className="h-4 w-4 text-green-500" />;
      case 'community':
        return <MessageSquare className="h-4 w-4 text-orange-500" />;
      case 'course':
        return <Book className="h-4 w-4 text-indigo-500" />;
      case 'guide':
        return <Book className="h-4 w-4 text-teal-500" />;
      case 'news':
        return <FileText className="h-4 w-4 text-red-500" />;
      default:
        return <Search className="h-4 w-4 text-gray-500" />;
    }
  };

  const quickActions = [
    {
      id: 'new-agent',
      title: 'Najít agenta',
      description: 'Procházet všechny dostupné AI agenty',
      type: 'agent' as const,
      url: '/platforma',
      icon: <Users className="h-4 w-4 text-blue-500" />
    },
    {
      id: 'functions',
      title: 'Rychlé funkce',
      description: 'Použít AI nástroje a automatizace',
      type: 'function' as const,
      url: '/dashboard',
      icon: <Zap className="h-4 w-4 text-purple-500" />
    },
    {
      id: 'my-data',
      title: 'Moje data',
      description: 'Spravovat nahrané soubory a texty',
      type: 'content' as const,
      url: '/dashboard',
      icon: <FileText className="h-4 w-4 text-green-500" />
    },
    {
      id: 'community',
      title: 'Komunita',
      description: 'Připojit se k diskuzím a sdílet zkušenosti',
      type: 'community' as const,
      url: '/dashboard/komunita',
      icon: <MessageSquare className="h-4 w-4 text-orange-500" />
    },
    {
      id: 'academy',
      title: 'Akademie',
      description: 'Naučit se nové dovednosti',
      type: 'course' as const,
      url: '/obsah/akademie',
      icon: <Book className="h-4 w-4 text-indigo-500" />
    },
  ];

  const searchDatabase = async (searchQuery: string) => {
    if (!searchQuery.trim() || searchQuery.length < 2) {
      setResults(quickActions);
      return;
    }

    setLoading(true);
    const searchResults: SearchResult[] = [];

    try {
      // Search agents
      const { data: agents } = await supabase
        .from('agents')
        .select('id, name, description, slug')
        .or(`name.ilike.%${searchQuery}%,description.ilike.%${searchQuery}%`)
        .limit(3);

      agents?.forEach(agent => {
        searchResults.push({
          id: `agent-${agent.id}`,
          title: agent.name,
          description: agent.description,
          type: 'agent',
          url: `/platforma/agent/${agent.slug || agent.id}`,
          icon: getIcon('agent')
        });
      });

      // Search news articles
      const { data: articles } = await supabase
        .from('news_articles')
        .select('id, title, excerpt, slug')
        .or(`title.ilike.%${searchQuery}%,excerpt.ilike.%${searchQuery}%`)
        .eq('is_featured', true)
        .limit(3);

      articles?.forEach(article => {
        searchResults.push({
          id: `news-${article.id}`,
          title: article.title,
          description: article.excerpt || undefined,
          type: 'news',
          url: `/obsah/novinky/${article.slug}`,
          icon: getIcon('news')
        });
      });

      // Search courses
      const { data: courses } = await supabase
        .from('courses')
        .select('id, title, description')
        .or(`title.ilike.%${searchQuery}%,description.ilike.%${searchQuery}%`)
        .limit(3);

      courses?.forEach(course => {
        searchResults.push({
          id: `course-${course.id}`,
          title: course.title,
          description: course.description,
          type: 'course',
          url: `/obsah/akademie/kurz/${course.id}`,
          icon: getIcon('course')
        });
      });

      // Search guides
      const { data: guides } = await supabase
        .from('guides')
        .select('id, title, description')
        .or(`title.ilike.%${searchQuery}%,description.ilike.%${searchQuery}%`)
        .limit(3);

      guides?.forEach(guide => {
        searchResults.push({
          id: `guide-${guide.id}`,
          title: guide.title,
          description: guide.description,
          type: 'guide',
          url: `/obsah/navody/${guide.id}`,
          icon: getIcon('guide')
        });
      });

      setResults(searchResults);
    } catch (error) {
      console.error('Search error:', error);
      setResults(quickActions);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      searchDatabase(query);
    }, 300);

    return () => clearTimeout(timeoutId);
  }, [query]);

  useEffect(() => {
    setResults(quickActions);
  }, []);

  const handleSelect = (url: string) => {
    navigate(url);
    setOpen(false);
    setQuery("");
  };

  const handleKeyDown = (e: KeyboardEvent) => {
    if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
      e.preventDefault();
      setOpen(true);
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  };

  useEffect(() => {
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, []);

  if (!user) return null;

  return (
    <div className="w-full max-w-sm mx-4">
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button
            variant="outline"
            className="w-full justify-start text-muted-foreground hover:text-foreground bg-muted/50 hover:bg-muted/80 border-muted-foreground/20 hover:border-muted-foreground/40 transition-all duration-200"
          >
            <Search className="mr-2 h-4 w-4" />
            <span className="flex-1 text-left">Hledat na platformě...</span>
            <span className="ml-auto text-xs bg-muted-foreground/10 px-1.5 py-0.5 rounded">
              ⌘K
            </span>
          </Button>
        </PopoverTrigger>
        <PopoverContent 
          className="w-[400px] p-0" 
          align="center"
          sideOffset={5}
        >
          <Command shouldFilter={false}>
            <div className="flex items-center border-b px-3">
              <Search className="mr-2 h-4 w-4 shrink-0 opacity-50" />
              <CommandInput
                ref={inputRef}
                placeholder="Hledat agenty, funkce, obsah..."
                value={query}
                onValueChange={setQuery}
                className="flex h-11 w-full rounded-md bg-transparent py-3 text-sm outline-none placeholder:text-muted-foreground disabled:cursor-not-allowed disabled:opacity-50 border-0"
              />
              {query && (
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-6 w-6"
                  onClick={() => setQuery("")}
                >
                  <X className="h-3 w-3" />
                </Button>
              )}
            </div>
            <CommandList className="max-h-[300px] overflow-y-auto">
              {loading ? (
                <div className="p-4 text-center text-sm text-muted-foreground">
                  Vyhledávám...
                </div>
              ) : (
                <>
                  <CommandEmpty>Žádné výsledky nenalezeny.</CommandEmpty>
                  
                  {!query && (
                    <CommandGroup heading="Rychlé akce">
                      {quickActions.map((action) => (
                        <CommandItem
                          key={action.id}
                          onSelect={() => handleSelect(action.url)}
                          className="flex items-center gap-2 p-3 cursor-pointer"
                        >
                          {action.icon}
                          <div className="flex-1">
                            <div className="font-medium">{action.title}</div>
                            <div className="text-xs text-muted-foreground">
                              {action.description}
                            </div>
                          </div>
                        </CommandItem>
                      ))}
                    </CommandGroup>
                  )}

                  {query && results.length > 0 && (
                    <CommandGroup heading="Výsledky vyhledávání">
                      {results.map((result) => (
                        <CommandItem
                          key={result.id}
                          onSelect={() => handleSelect(result.url)}
                          className="flex items-center gap-2 p-3 cursor-pointer"
                        >
                          {result.icon}
                          <div className="flex-1">
                            <div className="font-medium">{result.title}</div>
                            {result.description && (
                              <div className="text-xs text-muted-foreground line-clamp-2">
                                {result.description}
                              </div>
                            )}
                          </div>
                        </CommandItem>
                      ))}
                    </CommandGroup>
                  )}
                </>
              )}
            </CommandList>
          </Command>
        </PopoverContent>
      </Popover>
    </div>
  );
};

export default PlatformSearch; 