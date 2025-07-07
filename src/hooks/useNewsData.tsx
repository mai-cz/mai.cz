import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";

export interface NewsArticle {
  id: string;
  title: string;
  excerpt: string | null;
  content: string | null;
  category: string | null;
  image_url: string | null;
  published_at: string | null;
  author: string | null;
  read_time: number | null;
  slug: string;
  is_live?: boolean;
  is_featured?: boolean;
  likes: number;
  source_url?: string | null;
  created_at?: string;
  updated_at?: string;
  article_type?: 'platform' | 'world';
}

export function useNewsData() {
  const [articles, setArticles] = useState<NewsArticle[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const { toast } = useToast();

  const fetchArticles = async () => {
    try {
      setIsLoading(true);
      const { data, error } = await supabase
        .from('news_articles')
        .select('*')
        .order('published_at', { ascending: false });

      if (error) throw error;
      setArticles(data || []);
    } catch (error) {
      console.error('Chyba při načítání článků:', error);
      toast({
        title: "Chyba při načítání",
        description: "Nepodařilo se načíst články.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchArticles();
  }, []);

  const createArticle = async (articleData: Omit<NewsArticle, 'id' | 'created_at' | 'updated_at'>) => {
    try {
      const { data, error } = await supabase
        .from('news_articles')
        .insert([articleData])
        .select()
        .single();

      if (error) throw error;

      setArticles(prev => [data, ...prev]);
      toast({
        title: "Úspěch",
        description: "Článek byl úspěšně vytvořen.",
      });
      return data;
    } catch (error) {
      console.error('Chyba při vytváření článku:', error);
      toast({
        title: "Chyba při vytváření",
        description: "Nepodařilo se vytvořit článek.",
        variant: "destructive",
      });
      throw error;
    }
  };

  const updateArticle = async (id: string, articleData: Partial<NewsArticle>) => {
    try {
      const { data, error } = await supabase
        .from('news_articles')
        .update(articleData)
        .eq('id', id)
        .select()
        .single();

      if (error) throw error;

      setArticles(prev => prev.map(article => 
        article.id === id ? { ...article, ...data } : article
      ));
      
      toast({
        title: "Úspěch",
        description: "Článek byl úspěšně aktualizován.",
      });
      return data;
    } catch (error) {
      console.error('Chyba při aktualizaci článku:', error);
      toast({
        title: "Chyba při aktualizaci",
        description: "Nepodařilo se aktualizovat článek.",
        variant: "destructive",
      });
      throw error;
    }
  };

  const deleteArticle = async (id: string) => {
    try {
      const { error } = await supabase
        .from('news_articles')
        .delete()
        .eq('id', id);

      if (error) throw error;

      setArticles(prev => prev.filter(article => article.id !== id));
      toast({
        title: "Úspěch",
        description: "Článek byl úspěšně smazán.",
      });
    } catch (error) {
      console.error('Chyba při mazání článku:', error);
      toast({
        title: "Chyba při mazání",
        description: "Nepodařilo se smazat článek.",
        variant: "destructive",
      });
      throw error;
    }
  };

  return {
    articles,
    isLoading,
    createArticle,
    updateArticle,
    deleteArticle,
    refetch: fetchArticles,
  };
}
