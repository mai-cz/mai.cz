import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { NewsArticle } from "@/hooks/useNewsData";

interface NewsFormProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  article?: NewsArticle;
  onSubmit: (data: any) => Promise<void>;
}

export const NewsForm = ({ open, onOpenChange, article, onSubmit }: NewsFormProps) => {
  const [formData, setFormData] = useState({
    title: article?.title || '',
    excerpt: article?.excerpt || '',
    content: article?.content || '',
    category: article?.category || 'Technologie',
    author: article?.author || 'Agent Ráďar – AI žurnalista MAI.cz',
    image_url: article?.image_url || '',
    source_url: article?.source_url || '',
    read_time: article?.read_time || 5,
    is_live: article?.is_live || false,
    is_featured: article?.is_featured || false,
    slug: article?.slug || '',
    article_type: (article as any)?.article_type || 'platform',
  });

  useEffect(() => {
    setFormData({
      title: article?.title || '',
      excerpt: article?.excerpt || '',
      content: article?.content || '',
      category: article?.category || 'Technologie',
      author: article?.author || 'Agent Ráďar – AI žurnalista MAI.cz',
      image_url: article?.image_url || '',
      source_url: article?.source_url || '',
      read_time: article?.read_time || 5,
      is_live: article?.is_live || false,
      is_featured: article?.is_featured || false,
      slug: article?.slug || '',
      article_type: (article as any)?.article_type || 'platform',
    });
  }, [article, open]);

  const [isSubmitting, setIsSubmitting] = useState(false);

  const generateSlug = (title: string) => {
    return title
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, '')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-')
      .trim();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const slug = formData.slug || generateSlug(formData.title);
      const submitData = {
        ...formData,
        slug,
        published_at: new Date().toISOString(),
      };

      await onSubmit(submitData);
      onOpenChange(false);
      setFormData({
        title: '',
        excerpt: '',
        content: '',
        category: 'Technologie',
        author: 'Agent Ráďar – AI žurnalista MAI.cz',
        image_url: '',
        source_url: '',
        read_time: 5,
        is_live: false,
        is_featured: false,
        slug: '',
        article_type: 'platform',
      });
    } catch (error) {
      console.error('Chyba při odesílání formuláře:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const categories = [
    'Technologie',
    'Umělá inteligence',
    'Machine Learning',
    'Robotika',
    'Automatizace',
    'Blockchain',
    'Cloud Computing',
    'Data Science',
    'Kybernetická bezpečnost',
    'Internet věcí'
  ];

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="w-[95vw] max-w-3xl h-auto max-h-[85vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>
            {article ? 'Upravit článek' : 'Nový článek'}
          </DialogTitle>
        </DialogHeader>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="title">Titulek *</Label>
              <Input
                id="title"
                value={formData.title}
                onChange={(e) => setFormData({...formData, title: e.target.value})}
                required
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="category">Kategorie</Label>
              <Select 
                value={formData.category} 
                onValueChange={(value) => setFormData({...formData, category: value})}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Vyberte kategorii" />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((cat) => (
                    <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="article_type">Typ článku *</Label>
              <Select 
                value={formData.article_type} 
                onValueChange={(value) => setFormData({...formData, article_type: value})}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Vyberte typ" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="platform">O platformě Mai.cz</SelectItem>
                  <SelectItem value="world">Ze světa AI</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="excerpt">Perex</Label>
            <Textarea
              id="excerpt"
              value={formData.excerpt}
              onChange={(e) => setFormData({...formData, excerpt: e.target.value})}
              rows={3}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="content">Obsah článku</Label>
            <Textarea
              id="content"
              value={formData.content}
              onChange={(e) => setFormData({...formData, content: e.target.value})}
              rows={10}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="author">Autor</Label>
              <Input
                id="author"
                value={formData.author}
                onChange={(e) => setFormData({...formData, author: e.target.value})}
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="read_time">Doba čtení (minuty)</Label>
              <Input
                id="read_time"
                type="number"
                value={formData.read_time}
                onChange={(e) => setFormData({...formData, read_time: parseInt(e.target.value) || 5})}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="image_url">URL obrázku</Label>
              <Input
                id="image_url"
                value={formData.image_url}
                onChange={(e) => setFormData({...formData, image_url: e.target.value})}
                placeholder="https://..."
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="source_url">Zdrojový URL</Label>
              <Input
                id="source_url"
                value={formData.source_url}
                onChange={(e) => setFormData({...formData, source_url: e.target.value})}
                placeholder="https://..."
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="slug">URL slug</Label>
            <Input
              id="slug"
              value={formData.slug}
              onChange={(e) => setFormData({...formData, slug: e.target.value})}
              placeholder="automaticky-generovano-z-titulku"
            />
          </div>

          <div className="flex gap-6">
            <div className="flex items-center space-x-2">
              <Switch
                id="is_live"
                checked={formData.is_live}
                onCheckedChange={(checked) => setFormData({...formData, is_live: checked})}
              />
              <Label htmlFor="is_live">LIVE článek</Label>
            </div>
            
            <div className="flex items-center space-x-2">
              <Switch
                id="is_featured"
                checked={formData.is_featured}
                onCheckedChange={(checked) => setFormData({...formData, is_featured: checked})}
              />
              <Label htmlFor="is_featured">Doporučený článek</Label>
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-4">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Zrušit
            </Button>
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? 'Ukládám...' : (article ? 'Aktualizovat' : 'Vytvořit')}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};
