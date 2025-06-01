import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Plus, Edit, Trash2, Search, Eye } from "lucide-react";
import { useNewsData, NewsArticle } from "@/hooks/useNewsData";
import { NewsForm } from "./NewsForm";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";
import { Link } from "react-router-dom";

export const NewsManagement = () => {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingArticle, setEditingArticle] = useState<NewsArticle | undefined>();
  const [searchTerm, setSearchTerm] = useState('');
  const { articles, isLoading, createArticle, updateArticle, deleteArticle } = useNewsData();

  const filteredArticles = articles.filter(article =>
    article.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    article.category?.toLowerCase().includes(searchTerm.toLowerCase())
  );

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
            <Button onClick={openCreateForm}>
              <Plus className="h-4 w-4 mr-2" />
              Nový článek
            </Button>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="mb-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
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

      <div className="grid gap-4">
        {filteredArticles.map((article) => (
          <Card key={article.id}>
            <CardContent className="p-4">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <h3 className="font-semibold text-lg">{article.title}</h3>
                    {article.is_live && (
                      <Badge className="bg-red-500 text-white animate-pulse">
                        LIVE
                      </Badge>
                    )}
                    {article.is_featured && (
                      <Badge className="bg-yellow-500 text-white">
                        FEATURED
                      </Badge>
                    )}
                  </div>
                  
                  <p className="text-sm text-gray-600 mb-2 line-clamp-2">
                    {article.excerpt}
                  </p>
                  
                  <div className="flex items-center gap-4 text-sm text-gray-500">
                    <span>📂 {article.category}</span>
                    <span>👤 {article.author}</span>
                    <span>⏱️ {article.read_time} min</span>
                    <span>📅 {formatDate(article.published_at)}</span>
                  </div>
                </div>
                
                <div className="flex gap-2 ml-4">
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
              </div>
            </CardContent>
          </Card>
        ))}
        
        {filteredArticles.length === 0 && (
          <div className="text-center py-8 text-gray-500">
            {searchTerm ? 'Žádné články neodpovídají vašemu vyhledávání.' : 'Zatím nejsou k dispozici žádné články.'}
          </div>
        )}
      </div>

      <NewsForm
        open={isFormOpen}
        onOpenChange={setIsFormOpen}
        article={editingArticle}
        onSubmit={handleSubmit}
      />
    </div>
  );
};
