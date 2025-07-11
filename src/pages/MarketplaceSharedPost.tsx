import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Separator } from '@/components/ui/separator';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { useToast } from '@/hooks/use-toast';
import { useAuth } from '@/hooks/use-auth';
import { MarketplacePost, GeneratedAd } from '@/types/marketplace-prodejce';
import PlatformPreview from '@/components/dashboard/marketplace/PlatformPreview';
import { 
  getMarketplacePost, 
  incrementViewCount,
  incrementShareCount,
  updateMarketplacePost,
  publishMarketplacePost,
  unpublishMarketplacePost
} from '@/utils/marketplaceSharedPosts';
import { 
  shareOnPlatform, 
  prepareSharingData, 
  getAvailablePlatforms,
  getPlatformConfig,
  copyToClipboard,
  SOCIAL_PLATFORMS 
} from '@/utils/marketplaceSharing';
import { markdownToHtml } from '@/utils/markdown';
import { 
  Share2, 
  Eye, 
  Calendar, 
  Tag, 
  MapPin, 
  DollarSign,
  ArrowLeft,
  Copy,
  ExternalLink,
  Heart,
  Edit3,
  Save,
  X,
  Globe,
  Lock,
  Users,
  TrendingUp,
  MessageSquare,
  MoreHorizontal,
  Download,
  Upload,
  CheckCircle,
  AlertCircle,
  FileText
} from 'lucide-react';

const MarketplaceSharedPost: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { toast } = useToast();
  const { user } = useAuth();
  
  const [post, setPost] = useState<MarketplacePost | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isSharing, setIsSharing] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [isSaving, setSaving] = useState(false);
  const [isPublishing, setIsPublishing] = useState(false);

  // Edit state
  const [editedPost, setEditedPost] = useState<Partial<MarketplacePost>>({});
  
  // Track if view has been incremented for this page load
  const viewIncrementedRef = useRef(false);

  // Load post data
  useEffect(() => {
    // Reset view increment tracking when ID changes
    viewIncrementedRef.current = false;
    
    const loadPost = async () => {
      if (!id) {
        setError('Neplatné ID příspěvku');
        setIsLoading(false);
        return;
      }

      try {
        setIsLoading(true);
        const postData = await getMarketplacePost(id);
        
        if (!postData) {
          setError('Příspěvek nebyl nalezen v databázi');
          return;
        }

        // Enhanced access logic: Allow viewing if published OR if user owns it
        const canView = postData.is_published || (user && postData.user_id === user.id);
        
        if (!canView) {
          setError('Nemáte oprávnění k zobrazení tohoto příspěvku');
          return;
        }

        setPost(postData);
        setEditedPost(postData);
        
        // Increment view count only for published posts or external views
        // Only increment once per page load
        if ((postData.is_published || (user && postData.user_id !== user.id)) && !viewIncrementedRef.current) {
          await incrementViewCount(id);
          viewIncrementedRef.current = true;
        }
        
      } catch (err) {
        console.error('Error loading post:', err);
        setError('Chyba při načítání příspěvku');
      } finally {
        setIsLoading(false);
      }
    };

    loadPost();
  }, [id, user]);

  // Set document title and meta tags
  useEffect(() => {
    if (post) {
      // Set title
      document.title = `${post.title} - Mai.cz Marketplace`;
      
      // Create meta tags for Open Graph and Twitter Card
      const metaTags = [
        { property: 'og:title', content: post.title },
        { property: 'og:description', content: post.description },
        { property: 'og:type', content: 'product' },
        { property: 'og:url', content: window.location.href },
        { property: 'og:site_name', content: 'Mai.cz Marketplace' },
        { name: 'twitter:card', content: 'summary_large_image' },
        { name: 'twitter:title', content: post.title },
        { name: 'twitter:description', content: post.description },
        { name: 'description', content: post.description }
      ];

      // Add image if available
      if (post.images && post.images.length > 0) {
        metaTags.push(
          { property: 'og:image', content: post.images[0] },
          { name: 'twitter:image', content: post.images[0] }
        );
      }

      // Add price if available
      if (post.price) {
        metaTags.push(
          { property: 'product:price:amount', content: post.price.toString() },
          { property: 'product:price:currency', content: 'CZK' }
        );
      }

      // Remove existing meta tags with same property/name
      const existingTags = document.querySelectorAll('meta[property^="og:"], meta[name^="twitter:"], meta[name="description"], meta[property^="product:"]');
      existingTags.forEach(tag => tag.remove());

      // Add new meta tags
      metaTags.forEach(({ property, name, content }) => {
        const meta = document.createElement('meta');
        if (property) meta.setAttribute('property', property);
        if (name) meta.setAttribute('name', name);
        meta.setAttribute('content', content);
        document.head.appendChild(meta);
      });

      // Cleanup function to remove meta tags when component unmounts
      return () => {
        const addedTags = document.querySelectorAll('meta[property^="og:"], meta[name^="twitter:"], meta[property^="product:"]');
        addedTags.forEach(tag => tag.remove());
      };
    }
  }, [post]);

  // Check if current user owns this post
  const isOwner = user && post && post.user_id === user.id;

  // Handle saving edits
  const handleSaveEdits = async () => {
    if (!post || !editedPost) return;

    setSaving(true);
    try {
      const updates = {
        title: editedPost.title,
        description: editedPost.description,
        content: editedPost.content,
        price: editedPost.price,
        category: editedPost.category,
        call_to_action: editedPost.call_to_action,
        hashtags: editedPost.hashtags
      };

      const success = await updateMarketplacePost(post.id, updates);
      
      if (success) {
        setPost({ ...post, ...updates });
        setIsEditing(false);
        toast({
          title: "Úspěch",
          description: "Příspěvek byl úspěšně upraven"
        });
      } else {
        throw new Error('Nepodařilo se uložit změny');
      }
    } catch (error) {
      toast({
        title: "Chyba při ukládání",
        description: error instanceof Error ? error.message : 'Neznámá chyba',
        variant: "destructive"
      });
    } finally {
      setSaving(false);
    }
  };

  // Handle publishing toggle
  const handleTogglePublish = async () => {
    if (!post) return;

    setIsPublishing(true);
    try {
      let success;
      if (post.is_published) {
        success = await unpublishMarketplacePost(post.id);
      } else {
        success = await publishMarketplacePost(post.id);
      }

      if (success) {
        setPost({ ...post, is_published: !post.is_published });
        toast({
          title: "Úspěch",
          description: post.is_published ? "Příspěvek byl skryt" : "Příspěvek byl publikován"
        });
      } else {
        throw new Error('Nepodařilo se změnit stav publikování');
      }
    } catch (error) {
      toast({
        title: "Chyba",
        description: error instanceof Error ? error.message : 'Neznámá chyba',
        variant: "destructive"
      });
    } finally {
      setIsPublishing(false);
    }
  };

  // Handle sharing
  const handleShare = async (platform: string) => {
    if (!post) return;

    setIsSharing(true);
    
    try {
      const sharingData = prepareSharingData(
        post.id,
        post.title,
        post.description,
        post.price || undefined,
        post.images,
        post.hashtags || undefined
      );

      const result = shareOnPlatform(platform, sharingData);
      
      if (result.success) {
        // Increment share count
        await incrementShareCount(post.id);
        setPost(prev => prev ? { ...prev, shared_count: (prev.shared_count || 0) + 1 } : null);
        
        toast({
          title: "Úspěch",
          description: `Příspěvek byl sdílen na ${getPlatformConfig(platform)?.name}`
        });
      } else {
        throw new Error(result.error);
      }
    } catch (error) {
      toast({
        title: "Chyba při sdílení",
        description: error instanceof Error ? error.message : 'Neznámá chyba',
        variant: "destructive"
      });
    } finally {
      setIsSharing(false);
    }
  };

  // Handle copy link
  const handleCopyLink = async () => {
    if (!post) return;

    const success = await copyToClipboard(post.id);
    
    if (success) {
      toast({
        title: "Odkaz zkopírován",
        description: "Odkaz na příspěvek byl zkopírován do schránky"
      });
    } else {
      toast({
        title: "Chyba",
        description: "Nepodařilo se zkopírovat odkaz",
        variant: "destructive"
      });
    }
  };

  // Format price
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('cs-CZ', {
      style: 'currency',
      currency: 'CZK'
    }).format(price);
  };

  // Format date
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('cs-CZ', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  // Convert MarketplacePost to GeneratedAd format for PlatformPreview
  const convertToGeneratedAd = (post: MarketplacePost): GeneratedAd => {
    return {
      platform: post.platform,
      title: post.title,
      description: post.description,
      price: post.price || 0,
      hashtags: post.hashtags || [],
      category: post.category,
      images: post.images || [],
      seoOptimized: post.seo_optimized,
      callToAction: post.call_to_action || '',
      engagement: {
        hooks: post.engagement_data?.hooks || [],
        urgency: post.engagement_data?.urgency || '',
        benefits: post.engagement_data?.benefits || []
      },
      postId: post.id
    };
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background to-muted/20 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground text-lg">Načítání příspěvku...</p>
        </div>
      </div>
    );
  }

  if (error || !post) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background to-muted/20 flex items-center justify-center">
        <div className="text-center max-w-md mx-auto px-4">
          <div className="mb-6">
            <AlertCircle className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
            <h1 className="text-3xl font-bold text-foreground mb-4">
              Příspěvek nenalezen
            </h1>
            <p className="text-muted-foreground text-lg">
              {error || 'Požadovaný příspěvek neexistuje nebo není dostupný.'}
            </p>
          </div>
          <div className="space-y-3">
            <Button onClick={() => navigate('/')} className="gap-2">
              <ArrowLeft className="h-4 w-4" />
              Zpět na hlavní stránku
            </Button>
            {user && (
              <Button 
                onClick={() => navigate('/dashboard')} 
                variant="outline" 
                className="gap-2 ml-2"
              >
                Dashboard
              </Button>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-muted/20">
      {/* Enhanced Header */}
      <div className="border-b bg-card/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button
                variant="ghost"
                onClick={() => navigate('/dashboard/monstera')}
                className="gap-2"
              >
                <ArrowLeft className="h-4 w-4" />
                Zpět do Monstera Agenta
              </Button>
              
              {/* Publication status */}
              <div className="flex items-center gap-2">
                {post.is_published ? (
                  <Badge variant="default" className="gap-1">
                    <Globe className="h-3 w-3" />
                    Publikováno
                  </Badge>
                ) : (
                  <Badge variant="secondary" className="gap-1">
                    <Lock className="h-3 w-3" />
                    Koncepta
                  </Badge>
                )}
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              {/* Stats */}
              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-1">
                  <Eye className="h-4 w-4" />
                  <span>{post.view_count || 0}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Share2 className="h-4 w-4" />
                  <span>{post.shared_count || 0}</span>
                </div>
              </div>

              {/* Owner actions */}
              {isOwner && (
                <div className="flex items-center gap-2">
                  {!isEditing ? (
                    <>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setIsEditing(true)}
                        className="gap-2"
                      >
                        <Edit3 className="h-4 w-4" />
                        Upravit
                      </Button>
                      
                      <Button
                        variant={post.is_published ? "secondary" : "default"}
                        size="sm"
                        onClick={handleTogglePublish}
                        disabled={isPublishing}
                        className="gap-2"
                      >
                        {post.is_published ? (
                          <>
                            <Lock className="h-4 w-4" />
                            Skrýt
                          </>
                        ) : (
                          <>
                            <Globe className="h-4 w-4" />
                            Publikovat
                          </>
                        )}
                      </Button>
                    </>
                  ) : (
                    <>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => {
                          setIsEditing(false);
                          setEditedPost(post);
                        }}
                        className="gap-2"
                      >
                        <X className="h-4 w-4" />
                        Zrušit
                      </Button>
                      
                      <Button
                        size="sm"
                        onClick={handleSaveEdits}
                        disabled={isSaving}
                        className="gap-2"
                      >
                        {isSaving ? (
                          <>
                            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-current" />
                            Ukládá se...
                          </>
                        ) : (
                          <>
                            <Save className="h-4 w-4" />
                            Uložit
                          </>
                        )}
                      </Button>
                    </>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main content */}
            <div className="lg:col-span-2 space-y-6">
              {/* Images Carousel */}
              {post.images && post.images.length > 0 && (
                <Card className="overflow-hidden shadow-lg">
                  <CardContent className="p-0">
                    {post.images.length === 1 ? (
                      // Single image
                      <div className="relative group">
                        <img
                          src={post.images[0]}
                          alt={`${post.title} - hlavní obrázek`}
                          className="w-full h-80 object-cover"
                        />
                        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity" />
                      </div>
                    ) : (
                      // Multiple images - carousel
                      <div className="relative">
                        <div className="flex overflow-x-auto snap-x snap-mandatory hide-scrollbar">
                          {post.images.map((image, index) => (
                            <div key={index} className="flex-none w-full snap-start relative group">
                              <img
                                src={image}
                                alt={`${post.title} - obrázek ${index + 1}`}
                                className="w-full h-80 object-cover"
                              />
                              <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity" />
                              {/* Image counter */}
                              <div className="absolute bottom-4 right-4 bg-black/50 text-white px-2 py-1 rounded-full text-sm">
                                {index + 1} / {post.images.length}
                              </div>
                            </div>
                          ))}
                        </div>
                        
                        {/* Thumbnail navigation */}
                        {post.images.length > 1 && (
                          <div className="flex gap-2 p-4 bg-muted/30 overflow-x-auto">
                            {post.images.map((image, index) => (
                              <button
                                key={index}
                                className="flex-none w-16 h-16 rounded-lg overflow-hidden border-2 border-transparent hover:border-primary transition-colors"
                                onClick={() => {
                                  const carousel = document.querySelector('.hide-scrollbar');
                                  if (carousel) {
                                    carousel.scrollTo({ 
                                      left: index * carousel.clientWidth, 
                                      behavior: 'smooth' 
                                    });
                                  }
                                }}
                              >
                                <img
                                  src={image}
                                  alt={`Náhled ${index + 1}`}
                                  className="w-full h-full object-cover"
                                />
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                    )}
                  </CardContent>
                </Card>
              )}

              {/* Product details */}
              <Card className="shadow-lg">
                <CardHeader className="pb-4">
                  <div className="flex items-start justify-between">
                    <div className="space-y-3 flex-1">
                      {isEditing ? (
                        <Input
                          value={editedPost.title || ''}
                          onChange={(e) => setEditedPost(prev => ({...prev, title: e.target.value}))}
                          className="text-2xl font-bold border-0 px-0 focus:ring-0 bg-transparent"
                          placeholder="Název produktu"
                        />
                      ) : (
                        <CardTitle className="text-3xl leading-tight">{post.title}</CardTitle>
                      )}
                      
                      {(post.price || isEditing) && (
                        <div className="flex items-center gap-3">
                          <span className="text-2xl">💰</span>
                          {isEditing ? (
                            <Input
                              type="number"
                              value={editedPost.price || ''}
                              onChange={(e) => setEditedPost(prev => ({...prev, price: Number(e.target.value)}))}
                              className="text-2xl font-bold text-primary max-w-xs"
                              placeholder="Cena v Kč"
                            />
                          ) : (
                            <span className="text-2xl font-bold text-primary">
                              {formatPrice(post.price!)} Kč
                            </span>
                          )}
                        </div>
                      )}
                    </div>
                    
                    <Badge variant="secondary" className="text-sm px-3 py-1">
                      {post.platform}
                    </Badge>
                  </div>
                </CardHeader>
                
                <CardContent className="space-y-6">
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="font-semibold text-lg">Popis produktu</h3>
                      {!isEditing && (
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => {
                            navigator.clipboard.writeText(post.description || '');
                            toast({
                              title: "Zkopírováno!",
                              description: "Popis produktu byl zkopírován do schránky",
                            });
                          }}
                          className="gap-2"
                        >
                          <Copy className="h-3 w-3" />
                          Kopírovat popis
                        </Button>
                      )}
                    </div>
                    {isEditing ? (
                      <Textarea
                        value={editedPost.description || ''}
                        onChange={(e) => setEditedPost(prev => ({...prev, description: e.target.value}))}
                        className="min-h-[100px] resize-none"
                        placeholder="Popis produktu"
                      />
                    ) : (
                      <div 
                        className="prose prose-gray dark:prose-invert max-w-none prose-slate dark:prose-slate-invert [&>*]:text-gray-800 dark:[&>*]:text-gray-100 [&>p]:leading-relaxed [&>p]:text-base dark:[&>p]:text-gray-200"
                        dangerouslySetInnerHTML={{ 
                          __html: markdownToHtml(post.description || '') 
                        }}
                      />
                    )}
                  </div>

                  {isEditing && (
                    <div>
                      <h3 className="font-semibold mb-3 text-lg">Detailní obsah</h3>
                      <Textarea
                        value={editedPost.content || ''}
                        onChange={(e) => setEditedPost(prev => ({...prev, content: e.target.value}))}
                        className="min-h-[150px] resize-none"
                        placeholder="Detailní popis a obsah příspěvku"
                      />
                    </div>
                  )}

                  {(post.call_to_action || isEditing) && (
                    <div>
                      <h3 className="font-semibold mb-3 text-lg">Výzva k akci</h3>
                      {isEditing ? (
                        <Input
                          value={editedPost.call_to_action || ''}
                          onChange={(e) => setEditedPost(prev => ({...prev, call_to_action: e.target.value}))}
                          placeholder="Výzva k akci (např. 'Kontaktujte mě')"
                        />
                      ) : (
                        <div className="p-4 bg-primary/5 rounded-lg border border-primary/20">
                          <p className="text-primary font-medium">{post.call_to_action}</p>
                        </div>
                      )}
                    </div>
                  )}

                  {/* Metadata */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t">
                    <div className="space-y-3">
                      <div className="flex items-center gap-3">
                        <Tag className="h-5 w-5 text-gray-500 dark:text-gray-400" />
                        <span className="text-gray-600 dark:text-gray-300 font-medium">Kategorie:</span>
                        {isEditing ? (
                          <Input
                            value={editedPost.category || ''}
                            onChange={(e) => setEditedPost(prev => ({...prev, category: e.target.value}))}
                            className="flex-1"
                            placeholder="Kategorie"
                          />
                        ) : (
                          <Badge variant="outline">{post.category}</Badge>
                        )}
                      </div>
                    </div>
                    
                    <div className="space-y-3">
                      <div className="flex items-center gap-3">
                        <Calendar className="h-5 w-5 text-gray-500 dark:text-gray-400" />
                        <span className="text-gray-600 dark:text-gray-300 font-medium">Vytvořeno:</span>
                        <span className="text-sm text-gray-800 dark:text-gray-200">{formatDate(post.created_at)}</span>
                      </div>
                    </div>
                  </div>

                  {/* Hashtags */}
                  {(post.hashtags?.length || isEditing) && (
                    <div className="pt-4 border-t">
                      <h3 className="font-semibold mb-3 text-lg">Hashtags</h3>
                      {isEditing ? (
                        <Input
                          value={editedPost.hashtags?.join(', ') || ''}
                          onChange={(e) => setEditedPost(prev => ({
                            ...prev, 
                            hashtags: e.target.value.split(',').map(tag => tag.trim()).filter(Boolean)
                          }))}
                          placeholder="Hashtags oddělené čárkou"
                        />
                      ) : (
                        <div className="flex flex-wrap gap-2">
                          {post.hashtags?.map((hashtag, index) => (
                            <Badge key={index} variant="secondary" className="text-xs">
                              #{hashtag}
                            </Badge>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>

            {/* Enhanced Sidebar */}
            <div className="space-y-6">
              {/* Quick actions */}
              {post.is_published && (
                <Card className="shadow-lg">
                  <CardHeader className="pb-4">
                    <CardTitle className="flex items-center gap-2 text-lg">
                      <Share2 className="h-5 w-5 text-primary" />
                      Sdílet příspěvek
                    </CardTitle>
                  </CardHeader>
                  
                  <CardContent className="space-y-3">
                    {/* Copy link */}
                    <Button
                      variant="outline"
                      className="w-full justify-start gap-3 h-12"
                      onClick={handleCopyLink}
                    >
                      <Copy className="h-4 w-4" />
                      <span>Zkopírovat odkaz</span>
                    </Button>

                    {/* Social platforms */}
                    <div className="space-y-2">
                      {getAvailablePlatforms().slice(0, 6).map((platform) => {
                        const config = getPlatformConfig(platform);
                        if (!config) return null;

                        return (
                          <Button
                            key={platform}
                            variant="outline"
                            className="w-full justify-between gap-3 h-12 hover:scale-105 transition-transform"
                            onClick={() => handleShare(platform)}
                            disabled={isSharing}
                            style={{ 
                              borderColor: `${config.color}20`,
                              color: config.color 
                            }}
                          >
                            <div className="flex items-center gap-3">
                              <span className="text-lg">{config.icon}</span>
                              <span>{config.name}</span>
                            </div>
                            <ExternalLink className="h-4 w-4" />
                          </Button>
                        );
                      })}
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Export Options */}
              <Card className="shadow-lg">
                <CardHeader className="pb-4">
                  <CardTitle className="flex items-center gap-2 text-lg">
                    <Download className="h-5 w-5 text-primary" />
                    Export obsahu
                  </CardTitle>
                </CardHeader>
                
                <CardContent className="space-y-3">
                  {/* Export all content */}
                  <Button
                    variant="outline"
                    className="w-full justify-start gap-3 h-12"
                    onClick={() => {
                      const exportData = {
                        title: post.title,
                        description: post.description,
                        content: post.content,
                        price: post.price,
                        category: post.category,
                        hashtags: post.hashtags,
                        platform: post.platform,
                        call_to_action: post.call_to_action,
                        language: post.language,
                        tone: post.tone,
                        created_at: post.created_at
                      };
                      
                      const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: 'application/json' });
                      const url = URL.createObjectURL(blob);
                      const a = document.createElement('a');
                      a.href = url;
                      a.download = `marketplace-post-${post.title.replace(/[^a-z0-9]/gi, '_').toLowerCase()}.json`;
                      document.body.appendChild(a);
                      a.click();
                      document.body.removeChild(a);
                      URL.revokeObjectURL(url);
                      
                      toast({
                        title: "Export dokončen!",
                        description: "Data byla exportována do JSON souboru",
                      });
                    }}
                  >
                    <Upload className="h-4 w-4" />
                    <span>Exportovat jako JSON</span>
                  </Button>

                  {/* Export text only */}
                  <Button
                    variant="outline"
                    className="w-full justify-start gap-3 h-12"
                    onClick={() => {
                      const textContent = `${post.title}\n\n${post.description}\n\n${post.content || ''}\n\nCena: ${post.price ? formatPrice(post.price) + ' Kč' : 'N/A'}\nKategorie: ${post.category}\nHashtags: ${post.hashtags?.map(h => '#' + h).join(' ') || 'N/A'}${post.call_to_action ? '\n\nVýzva k akci: ' + post.call_to_action : ''}`;
                      
                      const blob = new Blob([textContent], { type: 'text/plain' });
                      const url = URL.createObjectURL(blob);
                      const a = document.createElement('a');
                      a.href = url;
                      a.download = `marketplace-post-${post.title.replace(/[^a-z0-9]/gi, '_').toLowerCase()}.txt`;
                      document.body.appendChild(a);
                      a.click();
                      document.body.removeChild(a);
                      URL.revokeObjectURL(url);
                      
                      toast({
                        title: "Export dokončen!",
                        description: "Text byl exportován do TXT souboru",
                      });
                    }}
                  >
                    <FileText className="h-4 w-4" />
                    <span>Exportovat jako TXT</span>
                  </Button>

                  {/* Copy all content */}
                  <Button
                    variant="outline"
                    className="w-full justify-start gap-3 h-12"
                    onClick={() => {
                      const allContent = `${post.title}\n\n${post.description}\n\n${post.content || ''}\n\nCena: ${post.price ? formatPrice(post.price) + ' Kč' : 'N/A'}\nKategorie: ${post.category}\nHashtags: ${post.hashtags?.map(h => '#' + h).join(' ') || 'N/A'}${post.call_to_action ? '\n\nVýzva k akci: ' + post.call_to_action : ''}`;
                      
                      navigator.clipboard.writeText(allContent);
                      toast({
                        title: "Zkopírováno!",
                        description: "Veškerý obsah byl zkopírován do schránky",
                      });
                    }}
                  >
                    <Copy className="h-4 w-4" />
                    <span>Kopírovat vše</span>
                  </Button>
                </CardContent>
              </Card>

              {/* Analytics & Info */}
              <Card className="shadow-lg">
                <CardHeader className="pb-4">
                  <CardTitle className="flex items-center gap-2 text-lg">
                    <TrendingUp className="h-5 w-5 text-primary" />
                    Statistiky
                  </CardTitle>
                </CardHeader>
                
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center p-3 bg-primary/5 rounded-lg">
                      <div className="text-2xl font-bold text-primary">{post.view_count || 0}</div>
                      <div className="text-xs text-muted-foreground">Zobrazení</div>
                    </div>
                    <div className="text-center p-3 bg-secondary/5 rounded-lg">
                      <div className="text-2xl font-bold text-secondary-foreground">{post.shared_count || 0}</div>
                      <div className="text-xs text-muted-foreground">Sdílení</div>
                    </div>
                  </div>
                  
                  <Separator />
                  
                                      <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-gray-600 dark:text-gray-300 text-sm">Platforma:</span>
                        <Badge variant="outline">{post.platform}</Badge>
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <span className="text-gray-600 dark:text-gray-300 text-sm">Formát:</span>
                        <span className="text-sm font-medium text-gray-800 dark:text-gray-200">{post.output_format}</span>
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <span className="text-gray-600 dark:text-gray-300 text-sm">Jazyk:</span>
                        <span className="text-sm font-medium text-gray-800 dark:text-gray-200">{post.language?.toUpperCase()}</span>
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <span className="text-gray-600 dark:text-gray-300 text-sm">Tón:</span>
                        <span className="text-sm font-medium capitalize text-gray-800 dark:text-gray-200">{post.tone}</span>
                      </div>

                    {post.seo_optimized && (
                      <div className="flex items-center gap-2 text-sm text-green-600 bg-green-50 dark:bg-green-950/20 p-2 rounded-lg">
                        <CheckCircle className="h-4 w-4" />
                        <span>SEO optimalizováno</span>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>

              {/* Platform info */}
              {post.platform && (
                <Card className="shadow-lg">
                  <CardHeader className="pb-4">
                    <CardTitle className="text-lg">Informace o platformě</CardTitle>
                  </CardHeader>
                  
                  <CardContent className="space-y-3">
                    <div className="text-sm text-gray-600 dark:text-gray-300">
                      Tento příspěvek byl optimalizován pro platformu <strong className="text-gray-800 dark:text-gray-100">{post.platform}</strong> 
                      s ohledem na specifické požadavky a nejlepší praktiky této platformy.
                    </div>
                    
                    {post.engagement_data && (
                      <div className="pt-3 border-t">
                        <div className="text-sm font-medium mb-2 text-gray-800 dark:text-gray-200">Engagement data:</div>
                        <div className="text-xs text-gray-600 dark:text-gray-300">
                          Data o interakcích a optimalizaci pro lepší dosah
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>
              )}
            </div>
          </div>

          {/* Platform Preview Section */}
          <div className="mt-12">
            <Card className="shadow-lg">
              <CardHeader className="pb-4">
                <CardTitle className="flex items-center gap-3 text-xl">
                  <Eye className="h-6 w-6 text-primary" />
                  Náhled na platformách
                </CardTitle>
                <p className="text-muted-foreground">
                  Podívejte se, jak bude váš obsah vypadat na různých platformách
                </p>
              </CardHeader>
              
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                  {/* Bazoš List */}
                  <Dialog>
                    <DialogTrigger asChild>
                      <Card className="cursor-pointer hover:shadow-md transition-shadow group">
                        <CardContent className="p-4 text-center">
                          <div className="w-12 h-12 mx-auto mb-3 bg-orange-100 rounded-lg flex items-center justify-center group-hover:bg-orange-200 transition-colors">
                            <div className="w-8 h-8 bg-orange-500 rounded text-white flex items-center justify-center font-bold text-sm">
                              @
                            </div>
                          </div>
                          <h3 className="font-semibold text-sm mb-1">Bazoš</h3>
                          <p className="text-xs text-muted-foreground">Seznam inzerátů</p>
                        </CardContent>
                      </Card>
                    </DialogTrigger>
                    <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
                      <DialogHeader>
                        <DialogTitle className="flex items-center gap-2">
                          <div className="w-6 h-6 bg-orange-500 rounded text-white flex items-center justify-center font-bold text-xs">@</div>
                          Náhled na Bazoš.cz - Seznam inzerátů
                        </DialogTitle>
                      </DialogHeader>
                      <div className="mt-4">
                        <PlatformPreview 
                          ad={{...convertToGeneratedAd(post), platform: 'bazos-listing'}}
                          onImageClick={(imageUrl) => window.open(imageUrl, '_blank')}
                          onShare={(platform, content) => handleShare(platform)}
                        />
                      </div>
                    </DialogContent>
                  </Dialog>

                  {/* Bazoš Detail */}
                  <Dialog>
                    <DialogTrigger asChild>
                      <Card className="cursor-pointer hover:shadow-md transition-shadow group">
                        <CardContent className="p-4 text-center">
                          <div className="w-12 h-12 mx-auto mb-3 bg-orange-100 rounded-lg flex items-center justify-center group-hover:bg-orange-200 transition-colors">
                            <div className="w-8 h-8 bg-orange-600 rounded text-white flex items-center justify-center font-bold text-xs">
                              B
                            </div>
                          </div>
                          <h3 className="font-semibold text-sm mb-1">Bazoš Detail</h3>
                          <p className="text-xs text-muted-foreground">Detail inzerátu</p>
                        </CardContent>
                      </Card>
                    </DialogTrigger>
                                         <DialogContent className="max-w-[95vw] w-full max-h-[95vh] overflow-y-auto p-0">
                       <DialogHeader className="px-6 py-4 border-b">
                         <DialogTitle className="flex items-center gap-2">
                           <div className="w-6 h-6 bg-orange-600 rounded text-white flex items-center justify-center font-bold text-xs">B</div>
                           Náhled na Bazoš.cz - Detail inzerátu
                         </DialogTitle>
                       </DialogHeader>
                       <div className="p-6">
                         <div className="flex justify-center">
                           <PlatformPreview 
                             ad={{...convertToGeneratedAd(post), platform: 'bazos-detail'}}
                             onImageClick={(imageUrl) => window.open(imageUrl, '_blank')}
                             onShare={(platform, content) => handleShare(platform)}
                           />
                         </div>
                       </div>
                     </DialogContent>
                  </Dialog>

                  {/* Sbazar */}
                  <Dialog>
                    <DialogTrigger asChild>
                      <Card className="cursor-pointer hover:shadow-md transition-shadow group">
                        <CardContent className="p-4 text-center">
                          <div className="w-12 h-12 mx-auto mb-3 bg-red-100 rounded-lg flex items-center justify-center group-hover:bg-red-200 transition-colors">
                            <div className="w-8 h-8 bg-red-600 rounded text-white flex items-center justify-center font-bold text-xs">
                              S
                            </div>
                          </div>
                          <h3 className="font-semibold text-sm mb-1">Sbazar</h3>
                          <p className="text-xs text-muted-foreground">Detail inzerátu</p>
                        </CardContent>
                      </Card>
                    </DialogTrigger>
                    <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
                      <DialogHeader>
                        <DialogTitle className="flex items-center gap-2">
                          <div className="w-6 h-6 bg-red-600 rounded text-white flex items-center justify-center font-bold text-xs">S</div>
                          Náhled na Sbazar.cz
                        </DialogTitle>
                      </DialogHeader>
                      <div className="mt-4">
                        <PlatformPreview 
                          ad={{...convertToGeneratedAd(post), platform: 'sbazar-listing'}}
                          onImageClick={(imageUrl) => window.open(imageUrl, '_blank')}
                          onShare={(platform, content) => handleShare(platform)}
                        />
                      </div>
                    </DialogContent>
                  </Dialog>

                  {/* Facebook */}
                  <Dialog>
                    <DialogTrigger asChild>
                      <Card className="cursor-pointer hover:shadow-md transition-shadow group">
                        <CardContent className="p-4 text-center">
                          <div className="w-12 h-12 mx-auto mb-3 bg-blue-100 rounded-lg flex items-center justify-center group-hover:bg-blue-200 transition-colors">
                            <div className="w-8 h-8 bg-blue-600 rounded text-white flex items-center justify-center font-bold text-xs">
                              f
                            </div>
                          </div>
                          <h3 className="font-semibold text-sm mb-1">Facebook</h3>
                          <p className="text-xs text-muted-foreground">Post na stránce</p>
                        </CardContent>
                      </Card>
                    </DialogTrigger>
                    <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                      <DialogHeader>
                        <DialogTitle className="flex items-center gap-2">
                          <div className="w-6 h-6 bg-blue-600 rounded text-white flex items-center justify-center font-bold text-xs">f</div>
                          Náhled na Facebook
                        </DialogTitle>
                      </DialogHeader>
                      <div className="mt-4 flex justify-center">
                        <PlatformPreview 
                          ad={{...convertToGeneratedAd(post), platform: 'facebook-post'}}
                          onImageClick={(imageUrl) => window.open(imageUrl, '_blank')}
                          onShare={(platform, content) => handleShare(platform)}
                        />
                      </div>
                    </DialogContent>
                  </Dialog>

                  {/* Instagram */}
                  <Dialog>
                    <DialogTrigger asChild>
                      <Card className="cursor-pointer hover:shadow-md transition-shadow group">
                        <CardContent className="p-4 text-center">
                          <div className="w-12 h-12 mx-auto mb-3 bg-gradient-to-br from-purple-100 to-pink-100 rounded-lg flex items-center justify-center group-hover:from-purple-200 group-hover:to-pink-200 transition-colors">
                            <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-pink-500 rounded text-white flex items-center justify-center font-bold text-xs">
                              📷
                            </div>
                          </div>
                          <h3 className="font-semibold text-sm mb-1">Instagram</h3>
                          <p className="text-xs text-muted-foreground">Post s fotografií</p>
                        </CardContent>
                      </Card>
                    </DialogTrigger>
                    <DialogContent className="max-w-xl max-h-[90vh] overflow-y-auto">
                      <DialogHeader>
                        <DialogTitle className="flex items-center gap-2">
                          <div className="w-6 h-6 bg-gradient-to-br from-purple-500 to-pink-500 rounded text-white flex items-center justify-center text-xs">📷</div>
                          Náhled na Instagram
                        </DialogTitle>
                      </DialogHeader>
                      <div className="mt-4 flex justify-center">
                        <PlatformPreview 
                          ad={{...convertToGeneratedAd(post), platform: 'instagram-post'}}
                          onImageClick={(imageUrl) => window.open(imageUrl, '_blank')}
                          onShare={(platform, content) => handleShare(platform)}
                        />
                      </div>
                    </DialogContent>
                  </Dialog>

                  {/* LinkedIn */}
                  <Dialog>
                    <DialogTrigger asChild>
                      <Card className="cursor-pointer hover:shadow-md transition-shadow group">
                        <CardContent className="p-4 text-center">
                          <div className="w-12 h-12 mx-auto mb-3 bg-blue-100 rounded-lg flex items-center justify-center group-hover:bg-blue-200 transition-colors">
                            <div className="w-8 h-8 bg-blue-700 rounded text-white flex items-center justify-center font-bold text-xs">
                              in
                            </div>
                          </div>
                          <h3 className="font-semibold text-sm mb-1">LinkedIn</h3>
                          <p className="text-xs text-muted-foreground">Profesionální post</p>
                        </CardContent>
                      </Card>
                    </DialogTrigger>
                    <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                      <DialogHeader>
                        <DialogTitle className="flex items-center gap-2">
                          <div className="w-6 h-6 bg-blue-700 rounded text-white flex items-center justify-center text-xs font-bold">in</div>
                          Náhled na LinkedIn
                        </DialogTitle>
                      </DialogHeader>
                      <div className="mt-4 flex justify-center">
                        <PlatformPreview 
                          ad={{...convertToGeneratedAd(post), platform: 'linkedin-post'}}
                          onImageClick={(imageUrl) => window.open(imageUrl, '_blank')}
                          onShare={(platform, content) => handleShare(platform)}
                        />
                      </div>
                    </DialogContent>
                  </Dialog>

                  {/* Pinterest */}
                  <Dialog>
                    <DialogTrigger asChild>
                      <Card className="cursor-pointer hover:shadow-md transition-shadow group">
                        <CardContent className="p-4 text-center">
                          <div className="w-12 h-12 mx-auto mb-3 bg-red-100 rounded-lg flex items-center justify-center group-hover:bg-red-200 transition-colors">
                            <div className="w-8 h-8 bg-red-500 rounded text-white flex items-center justify-center font-bold text-xs">
                              P
                            </div>
                          </div>
                          <h3 className="font-semibold text-sm mb-1">Pinterest</h3>
                          <p className="text-xs text-muted-foreground">Pin s obrázkem</p>
                        </CardContent>
                      </Card>
                    </DialogTrigger>
                    <DialogContent className="max-w-md max-h-[90vh] overflow-y-auto">
                      <DialogHeader>
                        <DialogTitle className="flex items-center gap-2">
                          <div className="w-6 h-6 bg-red-500 rounded text-white flex items-center justify-center font-bold text-xs">P</div>
                          Náhled na Pinterest
                        </DialogTitle>
                      </DialogHeader>
                      <div className="mt-4 flex justify-center">
                        <PlatformPreview 
                          ad={{...convertToGeneratedAd(post), platform: 'pinterest-post'}}
                          onImageClick={(imageUrl) => window.open(imageUrl, '_blank')}
                          onShare={(platform, content) => handleShare(platform)}
                        />
                      </div>
                    </DialogContent>
                  </Dialog>

                  {/* Twitter */}
                  <Dialog>
                    <DialogTrigger asChild>
                      <Card className="cursor-pointer hover:shadow-md transition-shadow group">
                        <CardContent className="p-4 text-center">
                          <div className="w-12 h-12 mx-auto mb-3 bg-gray-100 rounded-lg flex items-center justify-center group-hover:bg-gray-200 transition-colors">
                            <div className="w-8 h-8 bg-black rounded text-white flex items-center justify-center font-bold text-xs">
                              X
                            </div>
                          </div>
                          <h3 className="font-semibold text-sm mb-1">X (Twitter)</h3>
                          <p className="text-xs text-muted-foreground">Tweet s médii</p>
                        </CardContent>
                      </Card>
                    </DialogTrigger>
                    <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                      <DialogHeader>
                        <DialogTitle className="flex items-center gap-2">
                          <div className="w-6 h-6 bg-black rounded text-white flex items-center justify-center font-bold text-xs">X</div>
                          Náhled na X (Twitter)
                        </DialogTitle>
                      </DialogHeader>
                      <div className="mt-4 flex justify-center">
                        <PlatformPreview 
                          ad={{...convertToGeneratedAd(post), platform: 'twitter-post'}}
                          onImageClick={(imageUrl) => window.open(imageUrl, '_blank')}
                          onShare={(platform, content) => handleShare(platform)}
                        />
                      </div>
                    </DialogContent>
                  </Dialog>

                  {/* Google Ads */}
                  <Dialog>
                    <DialogTrigger asChild>
                      <Card className="cursor-pointer hover:shadow-md transition-shadow group">
                        <CardContent className="p-4 text-center">
                          <div className="w-12 h-12 mx-auto mb-3 bg-green-100 rounded-lg flex items-center justify-center group-hover:bg-green-200 transition-colors">
                            <div className="w-8 h-8 bg-green-600 rounded text-white flex items-center justify-center font-bold text-xs">
                              G
                            </div>
                          </div>
                          <h3 className="font-semibold text-sm mb-1">Google Ads</h3>
                          <p className="text-xs text-muted-foreground">Textová reklama</p>
                        </CardContent>
                      </Card>
                    </DialogTrigger>
                    <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                      <DialogHeader>
                        <DialogTitle className="flex items-center gap-2">
                          <div className="w-6 h-6 bg-green-600 rounded text-white flex items-center justify-center font-bold text-xs">G</div>
                          Náhled v Google Ads
                        </DialogTitle>
                      </DialogHeader>
                      <div className="mt-4 flex justify-center">
                        <PlatformPreview 
                          ad={{...convertToGeneratedAd(post), platform: 'google-ads-post'}}
                          onImageClick={(imageUrl) => window.open(imageUrl, '_blank')}
                          onShare={(platform, content) => handleShare(platform)}
                        />
                      </div>
                    </DialogContent>
                  </Dialog>
                </div>

                <div className="mt-6 text-center">
                  <p className="text-sm text-muted-foreground">
                    Klikněte na libovolnou platformu pro zobrazení detailního náhledu
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MarketplaceSharedPost; 