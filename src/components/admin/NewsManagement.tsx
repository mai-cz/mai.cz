import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Plus, Edit, Trash2, Search, Eye, Newspaper } from "lucide-react";
import { useNewsData, NewsArticle } from "@/hooks/useNewsData";
import { NewsForm } from "./NewsForm";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";
import { Link } from "react-router-dom";
import { Table, TableBody, TableCell, TableHeader, TableRow, TableHead } from "@/components/ui/table";
import { supabase } from "@/integrations/supabase/client";

export const NewsManagement = () => {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingArticle, setEditingArticle] = useState<NewsArticle | undefined>();
  const [searchTerm, setSearchTerm] = useState('');
  const { articles, isLoading, createArticle, updateArticle, deleteArticle, refetch } = useNewsData();
  const [viewsMap, setViewsMap] = useState<Record<string, number>>({});

  const filteredArticles = articles.filter(article =>
    article.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    article.category?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  useEffect(() => {
    const fetchViews = async () => {
      if (articles.length === 0) return;
      console.log('Načítám views pro články:', articles.map(a => a.id));
      const map: Record<string, number> = {};
      await Promise.all(
        articles.map(async (a) => {
          const { count, error } = await supabase
            .from('views')
            .select('*', { count: 'exact', head: true })
            .eq('entity_type', 'news_article')
            .eq('entity_id', a.id);
          if (error) {
            console.error(`Chyba při načítání views pro článek ${a.id}:`, error);
          } else {
            console.log(`Views pro článek ${a.id}: ${count}`);
          }
          map[a.id] = !error && typeof count === 'number' ? count : 0;
        })
      );
      console.log('ViewsMap:', map);
      setViewsMap(map);
    };
    fetchViews();
  }, [articles]);

  const handleSubmit = async (data: any) => {
    if (editingArticle) {
      await updateArticle(editingArticle.id, data);
    } else {
      await createArticle(data);
    }
    setEditingArticle(undefined);
  };

  const handleEdit = (article: NewsArticle) => {
    setEditingArticle(article);
    setIsFormOpen(true);
  };

  const handleDelete = async (id: string) => {
    await deleteArticle(id);
  };

  const openCreateForm = () => {
    setEditingArticle(undefined);
    setIsFormOpen(true);
  };

  const formatDate = (dateString: string | null) => {
    if (!dateString) return "";
    try {
      const date = new Date(dateString);
      return new Intl.DateTimeFormat('cs-CZ', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      }).format(date);
    } catch (error) {
      return dateString || "";
    }
  };

  if (isLoading) {
    return <div className="flex justify-center py-8">Načítám články...</div>;
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <span>Správa novinek</span>
            <div className="flex gap-2">
              <Button variant="outline" onClick={refetch}>
                Obnovit
              </Button>
              <Button onClick={openCreateForm}>
                <Plus className="h-4 w-4 mr-2" />
                Nový článek
              </Button>
            </div>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="mb-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input
                placeholder="Hledat články..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="shadow-sm">
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-16">Obrázek</TableHead>
                  <TableHead>Název</TableHead>
                  <TableHead>Typ</TableHead>
                  <TableHead>Kategorie</TableHead>
                  <TableHead>Autor</TableHead>
                  <TableHead>Datum</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Zhlédnutí</TableHead>
                  <TableHead className="text-right">Akce</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredArticles.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={10} className="text-center py-8 text-gray-500">
                      {searchTerm ? 'Žádné články neodpovídají vašemu vyhledávání.' : 'Zatím nejsou k dispozici žádné články.'}
                    </TableCell>
                  </TableRow>
                )}
                {filteredArticles.map((article, idx) => (
                  <TableRow key={article.id} className="hover:bg-accent/50 transition-colors">
                    <TableCell className="align-middle">
                      {article.image_url ? (
                        <img src={article.image_url} alt={article.title} className="w-12 h-12 object-cover rounded-md border" />
                      ) : (
                        <div className="w-12 h-12 bg-muted rounded-md flex items-center justify-center text-muted-foreground text-xl font-bold border">
                          <Newspaper className="w-6 h-6" />
                        </div>
                      )}
                    </TableCell>
                    <TableCell className="align-middle font-medium max-w-xs truncate">
                      <Link to={`/novinky/${article.slug}`} className="hover:underline">
                        {article.title}
                      </Link>
                    </TableCell>
                    <TableCell className="align-middle">
                      <Badge variant={
                        (article as any)?.article_type === 'platform' ? 'default' : 'secondary'
                      }>
                        {(article as any)?.article_type === 'platform' ? 'Mai.cz' : 'Ze světa'}
                      </Badge>
                    </TableCell>
                    <TableCell className="align-middle text-foreground">{article.category}</TableCell>
                    <TableCell className="align-middle text-foreground">{article.author}</TableCell>
                    <TableCell className="align-middle text-gray-500">{formatDate(article.published_at)}</TableCell>
                    <TableCell className="align-middle">
                      <div className="flex gap-1">
                        {article.is_live && (
                          <Badge className="bg-red-500 text-white animate-pulse">LIVE</Badge>
                        )}
                        {article.is_featured && (
                          <Badge className="bg-yellow-500 text-white">FEATURED</Badge>
                        )}
                      </div>
                    </TableCell>
                    <TableCell className="align-middle text-center">
                      {typeof viewsMap[article.id] === 'number' ? viewsMap[article.id] : '...'}
                    </TableCell>
                    <TableCell className="align-middle text-right">
                      <div className="flex gap-2 justify-end">
                        <Link to={`/novinky/${article.slug}`}>
                          <Button variant="outline" size="sm">
                            <Eye className="h-4 w-4" />
                          </Button>
                        </Link>
                        <Button variant="outline" size="sm" onClick={() => handleEdit(article)}>
                          <Edit className="h-4 w-4" />
                        </Button>
                        <AlertDialog>
                          <AlertDialogTrigger asChild>
                            <Button variant="outline" size="sm">
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </AlertDialogTrigger>
                          <AlertDialogContent>
                            <AlertDialogHeader>
                              <AlertDialogTitle>Smazat článek</AlertDialogTitle>
                              <AlertDialogDescription>
                                Opravdu chcete smazat článek "{article.title}"? Tato akce je nevratná.
                              </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                              <AlertDialogCancel>Zrušit</AlertDialogCancel>
                              <AlertDialogAction onClick={() => handleDelete(article.id)}>
                                Smazat
                              </AlertDialogAction>
                            </AlertDialogFooter>
                          </AlertDialogContent>
                        </AlertDialog>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      <NewsForm
        open={isFormOpen}
        onOpenChange={setIsFormOpen}
        article={editingArticle}
        onSubmit={handleSubmit}
      />
    </div>
  );
};
