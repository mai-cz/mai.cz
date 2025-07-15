import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { 
  Heart, MessageCircle, Share, Eye, Phone, Mail,
  ShoppingBag, MapPin, Calendar, Star, ExternalLink, Copy, ImageIcon, Globe, MoreHorizontal
} from 'lucide-react';
import { markdownToHtml } from '@/utils/markdown';
import { 
  shareOnPlatform, 
  prepareSharingData, 
  getPlatformConfig,
  copyToClipboard as copyPostToClipboard
} from '@/utils/marketplaceSharing';
import { useToast } from '@/hooks/use-toast';
import { supabase } from '@/integrations/supabase/client';
import { getDisplayName } from '@/utils/userUtils';

interface GeneratedAd {
  platform: string;
  title: string;
  description: string;
  price: number;
  hashtags?: string[];
  category: string;
  images: string[];
  seoOptimized: boolean;
  callToAction: string;
  engagement: {
    hooks: string[];
    urgency: string;
    benefits: string[];
  };
  postId?: string; // ID of the individual post for sharing
}

interface PlatformPreviewProps {
  ad: GeneratedAd;
  onImageClick?: (imageUrl: string) => void;
  onShare?: (platform: string, content: string) => void;
  showAllPreviews?: boolean; // New prop to show all preview types
}

const PlatformPreview: React.FC<PlatformPreviewProps> = ({ ad, onImageClick, onShare, showAllPreviews = false }) => {
  const { toast } = useToast();
  const navigate = useNavigate();
  const [currentUser, setCurrentUser] = useState<any>(null);
  const [userName, setUserName] = useState<string>("Uživatel");
  const [userAvatar, setUserAvatar] = useState<string | null>(null);

  // Fetch current user data
  useEffect(() => {
    const fetchCurrentUser = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        setCurrentUser(user);
        const displayName = getDisplayName(user);
        setUserName(displayName);
        setUserAvatar(user.user_metadata?.avatar_url || null);
      }
    };
    
    fetchCurrentUser();
  }, []);
  
  // Generate post URL for sharing
  const getPostUrl = () => {
    if (ad.postId) {
      return `${window.location.origin}/marketplace/post/${ad.postId}`;
    }
    return window.location.href;
  };

  // Prepare sharing data
  const getSharingData = () => {
    return prepareSharingData(
      ad.postId || '',
      ad.title,
      ad.description,
      ad.price,
      ad.images,
      ad.hashtags
    );
  };

  // Sharing functions
  const handleShare = async (platform: string) => {
    try {
      const sharingData = getSharingData();
      const result = await shareOnPlatform(platform, sharingData);
      
      if (result.success) {
        toast({
          title: "Sdílení úspěšné",
          description: `Obsah byl úspěšně sdílen na ${platform}`,
        });
      } else {
        toast({
          title: "Chyba při sdílení",
          description: result.error || "Nepodařilo se sdílet obsah",
          variant: "destructive",
        });
      }
    } catch (error) {
      console.error('Share error:', error);
      toast({
        title: "Chyba při sdílení",
        description: "Nepodařilo se sdílet obsah",
        variant: "destructive",
      });
    }
  };

  const handleCopyLink = async () => {
    try {
      await copyPostToClipboard(getPostUrl());
      toast({
        title: "Odkaz zkopírován",
        description: "Odkaz na post byl zkopírován do schránky",
      });
    } catch (error) {
      console.error('Copy error:', error);
      toast({
        title: "Chyba při kopírování",
        description: "Nepodařilo se zkopírovat odkaz",
        variant: "destructive",
      });
    }
  };

  const handleViewDetail = async () => {
    if (ad.postId) {
      navigate(`/marketplace/post/${ad.postId}`);
    } else {
      // If postId doesn't exist, we need to create the post first
      try {
        const { data: { user } } = await supabase.auth.getUser();
        if (!user) {
          toast({
            title: "Chyba",
            description: "Nejste přihlášeni",
            variant: "destructive",
          });
          return;
        }

        // Create a temporary post for this ad
        const { data: newPost, error } = await supabase
          .from('marketplace_posts')
          .insert({
            user_id: user.id,
            title: ad.title,
            description: ad.description,
            content: ad.description, // Use description as content
            output_format: ad.platform || 'general',
            price: ad.price,
            images: ad.images || [],
            platform: ad.platform,
            category: ad.category || 'Ostatní',
            hashtags: ad.hashtags || [],
            is_published: true,
            published_at: new Date().toISOString(),
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString()
          })
          .select('id')
          .single();

        if (error) {
          console.error('Error creating post:', error);
          toast({
            title: "Chyba",
            description: "Nepodařilo se vytvořit příspěvek",
            variant: "destructive",
          });
          return;
        }

        // Navigate to the newly created post
        navigate(`/marketplace/post/${newPost.id}`);
      } catch (error) {
        console.error('Error creating post for detail view:', error);
        toast({
          title: "Chyba",
          description: "Nepodařilo se otevřít detail příspěvku",
          variant: "destructive",
        });
      }
    }
  };

  const renderBazosPreview = () => (
    <div className="bg-white border rounded-lg overflow-hidden shadow-sm max-w-2xl">
      {/* Bazoš Header */}
      <div className="bg-orange-500 text-white p-3 text-sm font-medium">
        <div className="flex items-center justify-between">
          <span className="font-bold">Bazoš.cz - {ad.category}</span>
          <span className="text-xs">Všechny inzeráty uživatele (2):</span>
        </div>
      </div>
      
      {/* Table Header */}
      <div className="bg-orange-100 border-b border-orange-200">
        <div className="grid grid-cols-[100px_1fr_100px_100px_80px] gap-2 p-2 text-xs font-semibold text-gray-700">
          <div></div>
          <div>Název</div>
          <div className="text-center">Cena</div>
          <div className="text-center">Lokalita</div>
          <div className="text-center">Zobrazeno</div>
        </div>
      </div>
      
      {/* Listing Row */}
      <div className="border-b border-gray-200 hover:bg-gray-50">
        <div className="grid grid-cols-[100px_1fr_100px_100px_80px] gap-2 p-3 items-center">
          {/* Image */}
          <div className="w-20 h-16 bg-gray-100 rounded overflow-hidden">
            {ad.images && ad.images.length > 0 ? (
              <img
                src={ad.images[0]}
                alt="Produkt"
                className="w-full h-full object-cover cursor-pointer hover:opacity-90 transition-opacity"
                onClick={() => onImageClick?.(ad.images[0])}
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-gray-400">
                <ImageIcon className="w-6 h-6" />
              </div>
            )}
          </div>
          
          {/* Title and Description */}
          <div className="min-w-0">
            <h3 className="font-semibold text-blue-600 hover:underline cursor-pointer text-sm mb-1 line-clamp-1">
              {ad.title.replace(/^NADPIS:\s*/i, '').replace(/^TITLE:\s*/i, '')}
            </h3>
            <div 
              className="text-xs text-gray-600 line-clamp-2"
              dangerouslySetInnerHTML={{ 
                __html: markdownToHtml(
                  ad.description
                    .replace(/^POPIS:\s*/i, '')
                    .replace(/^DESCRIPTION:\s*/i, '')
                    .replace(/^NADPIS:\s*/i, '')
                    .replace(/^TITLE:\s*/i, '')
                    .substring(0, 150) + '...'
                ) 
              }}
            />
            <div className="flex items-center gap-4 mt-1 text-xs text-gray-500">
              <span>[{new Date().getDate()}.{(new Date().getMonth() + 1).toString().padStart(2, '0')}.{new Date().getFullYear()}]</span>
            </div>
          </div>
          
          {/* Price */}
          <div className="text-center">
            <div className="font-bold text-orange-600 text-sm">
              {ad.price.toLocaleString('cs-CZ')} Kč
            </div>
          </div>
          
          {/* Location */}
          <div className="text-center">
            <div className="text-sm text-gray-700">Praha</div>
            <div className="text-xs text-gray-500">101 00</div>
          </div>
          
          {/* Views */}
          <div className="text-center">
            <div className="text-sm text-gray-700">86 x</div>
          </div>
        </div>
      </div>
      
      {/* Detail button */}
      <div className="p-3 bg-gray-50 border-t">
        {ad.postId && (
          <Button 
            size="sm" 
            className="w-full bg-blue-600 hover:bg-blue-700 text-white"
            onClick={handleViewDetail}
          >
            <ExternalLink className="w-3 h-3 mr-2" />
            Zobrazit detail inzerátu
          </Button>
        )}
      </div>
    </div>
  );

  const renderBazosDetailPreview = () => (
    <div className="bg-white border rounded-lg overflow-hidden shadow-sm w-full max-w-none">
      {/* Bazoš Header */}
      <div className="bg-orange-500 text-white p-2 text-sm">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-xl font-bold">@</span>
            <span className="font-bold">Bazoš.cz</span>
            <span className="text-xs">— bazar pro každého</span>
          </div>
          <div className="text-xs">Oblíbené inzeráty | Moje inzeráty | Přidat inzerát</div>
        </div>
      </div>
      
      {/* Navigation breadcrumb */}
      <div className="bg-gray-50 p-2 text-xs text-gray-600 border-b">
        <span>Hlavní stránka › PC › Notebooky › Inzerát č. 204924993</span>
      </div>
      
      {/* Main content area */}
      <div className="flex">
        {/* Left sidebar - Categories */}
        <div className="w-32 bg-gray-100 border-r">
          <div className="p-2">
            <div className="text-xs font-bold text-orange-600 mb-2">Kategorie</div>
            <div className="space-y-1 text-xs">
              <div className="text-blue-600 hover:underline cursor-pointer">DVD, Blu-ray mechaniky</div>
              <div className="text-blue-600 hover:underline cursor-pointer">Fotoappataráty</div>
              <div className="text-blue-600 hover:underline cursor-pointer">GPS navigace</div>
              <div className="text-blue-600 hover:underline cursor-pointer">Grafické karty</div>
              <div className="text-blue-600 hover:underline cursor-pointer">Hard disky, SSD</div>
              <div className="text-blue-600 hover:underline cursor-pointer">Herní zařízení</div>
              <div className="text-blue-600 hover:underline cursor-pointer">Herní zařízení</div>
              <div className="text-blue-600 hover:underline cursor-pointer">Hry</div>
              <div className="bg-orange-200 px-1 font-bold text-gray-800">Notebooky</div>
              <div className="text-blue-600 hover:underline cursor-pointer">Ostatní</div>
              <div className="text-blue-600 hover:underline cursor-pointer">Palmtopy</div>
            </div>
          </div>
        </div>
        
        {/* Main content */}
        <div className="flex-1">
          {/* Product title */}
          <div className="p-3 border-b">
            <h1 className="text-lg font-bold text-gray-800 mb-1">
              {ad.title.replace(/^NADPIS:\s*/i, '').replace(/^TITLE:\s*/i, '')} (č. 204924993)
            </h1>
            <div className="text-xs text-gray-500">Stažení/ Uprarit/ Tisknut</div>
          </div>
          
          {/* Content area with image and details */}
          <div className="flex p-3">
            {/* Left - Image gallery */}
            <div className="w-80 mr-4">
              {ad.images && ad.images.length > 0 ? (
                <div>
                  {/* Main image */}
                  <div className="mb-2">
                    <img
                      src={ad.images[0]}
                      alt="Produkt"
                      className="w-full h-64 object-cover border cursor-pointer hover:opacity-90 transition-opacity"
                      onClick={() => onImageClick?.(ad.images[0])}
                    />
                  </div>
                  
                  {/* Thumbnail gallery */}
                  {ad.images.length > 1 && (
                    <div className="grid grid-cols-4 gap-1">
                      {ad.images.slice(0, 8).map((image, index) => (
                        <img
                          key={index}
                          src={image}
                          alt={`Thumbnail ${index + 1}`}
                          className="w-full h-16 object-cover border cursor-pointer hover:opacity-80 transition-opacity"
                          onClick={() => onImageClick?.(image)}
                        />
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <div className="w-full h-64 bg-gray-100 border flex items-center justify-center">
                  <ImageIcon className="w-12 h-12 text-gray-400" />
                </div>
              )}
            </div>
            
            {/* Right - Product details */}
            <div className="flex-1">
              <div className="mb-4">
                <div 
                  className="text-sm text-gray-700 leading-relaxed mb-3"
                  dangerouslySetInnerHTML={{ 
                    __html: markdownToHtml(
                      ad.description
                        .replace(/^POPIS:\s*/i, '')
                        .replace(/^DESCRIPTION:\s*/i, '')
                        .replace(/^NADPIS:\s*/i, '')
                        .replace(/^TITLE:\s*/i, '')
                    ) 
                  }}
                />
                
                <div className="space-y-2 text-sm">
                  <div><strong>Stav zboží:</strong> 100% funkční jak fotoaparát, fotografuje</div>
                  <div><strong>Způsob nabídky:</strong> prodává se použité na př?</div>
                </div>
              </div>
              
              {/* Parameters */}
              <div className="mb-4">
                <div className="text-sm font-bold mb-2">Parametry:</div>
                <div className="text-sm space-y-1">
                  <div><strong>Kategorie:</strong> {ad.category}</div>
                  <div><strong>Cena v korunách (orientačně):</strong> {ad.price.toLocaleString('cs-CZ')} Kč - {(ad.price * 0.04).toFixed(0)} EUR</div>
                </div>
              </div>
            </div>
          </div>
          
          {/* Contact info section */}
          <div className="p-3 border-t bg-gray-50">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm"><strong>Jméno:</strong> {userName}</div>
                <div className="text-sm"><strong>Telefon:</strong> 777 - odkaz pouze registrovaným!</div>
                <div className="text-sm"><strong>Lokalita:</strong> [1711] VR Praha 11</div>
                <div className="text-sm"><strong>Volitelné text:</strong> 86 lidi</div>
              </div>
              
              <div className="text-right">
                <div className="text-sm text-gray-600 mb-2">Vlastní formulář a výdejní schránky</div>
                <div className="flex flex-col gap-1">
                  <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded">✓ Inzerát je ověřený člověk nahodit</span>
                  <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded">✓ Grafická televizní program čočka</span>
                  <span className="text-xs bg-yellow-100 text-yellow-800 px-2 py-1 rounded">⚠ Výkladní navařit</span>
                  <span className="text-xs bg-red-100 text-red-800 px-2 py-1 rounded">✗ Další popisem komorové</span>
                  <span className="text-xs bg-purple-100 text-purple-800 px-2 py-1 rounded">📞 Doporučit kontaktovat</span>
                  <span className="text-xs bg-gray-100 text-gray-800 px-2 py-1 rounded">🕒 Využitost poslední hodnotě</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Detail button */}
      <div className="p-3 bg-gray-50 border-t">
        {ad.postId && (
          <Button 
            size="sm" 
            className="w-full bg-orange-600 hover:bg-orange-700 text-white"
            onClick={handleViewDetail}
          >
            <ExternalLink className="w-3 h-3 mr-2" />
            Zobrazit detail inzerátu
          </Button>
        )}
      </div>
    </div>
  );

  const renderSbazarPreview = () => (
    <div className="bg-white border rounded-lg overflow-hidden shadow-sm max-w-2xl">
      {/* Sbazar Header */}
      <div className="bg-red-600 text-white p-2 text-sm">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-lg font-bold">←</span>
            <span className="font-bold">Zpět</span>
                         <span className="mx-2">Auto-moto</span>
             <span>&gt;</span>
             <span className="mx-2">Ostatní auta</span>
          </div>
        </div>
      </div>
      
      {/* Product title */}
      <div className="p-4">
        <h1 className="text-2xl font-bold text-gray-800 mb-2">
          {ad.title.replace(/^NADPIS:\s*/i, '').replace(/^TITLE:\s*/i, '')}
        </h1>
        <div className="text-sm text-gray-600 mb-4">v {userName === 'Uživatel' ? 'Volyně' : 'Praha'}</div>
      </div>
      
      {/* Main content area */}
      <div className="px-4">
        {/* Image gallery */}
        {ad.images && ad.images.length > 0 && (
          <div className="mb-6">
            {/* Main image */}
            <div className="relative mb-3">
              <img
                src={ad.images[0]}
                alt="Produkt"
                className="w-full h-96 object-cover rounded-lg cursor-pointer hover:opacity-95 transition-opacity"
                onClick={() => onImageClick?.(ad.images[0])}
              />
              <button className="absolute top-4 right-4 bg-black bg-opacity-50 text-white p-2 rounded">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
                </svg>
              </button>
              
              {ad.images.length > 1 && (
                <div className="absolute bottom-4 right-4 bg-black bg-opacity-70 text-white px-3 py-1 rounded-full text-sm">
                  {ad.images.length} fotografií
                </div>
              )}
            </div>
          </div>
        )}
        
        {/* Price and action buttons */}
        <div className="flex justify-between items-start mb-6">
          <div>
            <div className="text-sm text-gray-600 mb-1">Cena nabídky:</div>
            <div className="text-3xl font-bold text-gray-800">{ad.price.toLocaleString('cs-CZ')} Kč</div>
          </div>
          
          <div className="flex flex-col gap-2">
            <Button className="bg-red-600 hover:bg-red-700 text-white px-8">
              Napsat prodejci
            </Button>
            <Button variant="outline" className="border-gray-300 text-gray-700 px-8">
              📞 Zobrazit telefon
            </Button>
          </div>
        </div>
        
        {/* Description */}
        <div className="mb-6">
          <div 
            className="text-gray-700 leading-relaxed prose prose-sm max-w-none"
            dangerouslySetInnerHTML={{ 
              __html: markdownToHtml(
                ad.description
                  .replace(/^POPIS:\s*/i, '')
                  .replace(/^DESCRIPTION:\s*/i, '')
                  .replace(/^NADPIS:\s*/i, '')
                  .replace(/^TITLE:\s*/i, '')
              ) 
            }}
          />
        </div>
        
        {/* Action buttons */}
        <div className="flex gap-3 mb-6">
          <Button variant="outline" size="sm" className="flex items-center gap-2">
            <Heart className="w-4 h-4" />
            Uložit nabídku
          </Button>
          <Button variant="outline" size="sm" className="flex items-center gap-2">
            <Share className="w-4 h-4" />
            Sdílet
          </Button>
          <Button variant="outline" size="sm" className="flex items-center gap-2">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v3m0 0v3m0-3h3m-3 0H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            Nahlásit
          </Button>
        </div>
        
        {/* Seller info */}
        <div className="border-t pt-4 mb-4">
          <div className="text-lg font-semibold mb-2">Prodejce</div>
          <div className="flex items-center gap-3">
            <Avatar className="w-12 h-12">
              <AvatarImage src={userAvatar || undefined} />
              <AvatarFallback className="bg-gray-200 text-gray-700">
                {userName.substring(0, 2).toUpperCase()}
              </AvatarFallback>
            </Avatar>
            <div>
              <div className="font-semibold text-gray-800">{userName}</div>
              <div className="text-sm text-gray-600">Na Seznamu od července 2008</div>
            </div>
          </div>
          
          <div className="text-sm text-gray-600 mt-2">
            Změněno {new Date().toLocaleDateString('cs-CZ')}
          </div>
        </div>
      </div>
      
      {/* Detail button */}
      <div className="p-3 bg-gray-50 border-t">
        {ad.postId && (
          <Button 
            size="sm" 
            className="w-full bg-red-600 hover:bg-red-700 text-white"
            onClick={handleViewDetail}
          >
            <ExternalLink className="w-3 h-3 mr-2" />
            Zobrazit detail inzerátu
          </Button>
        )}
      </div>
    </div>
  );

  const renderFacebookPreview = () => (
    <div className="bg-white border rounded-lg overflow-hidden shadow-sm max-w-lg">
      {/* Facebook Post Header */}
      <div className="p-3 border-b">
        <div className="flex items-center gap-3">
          <Avatar className="w-10 h-10">
            <AvatarImage src={userAvatar || undefined} />
            <AvatarFallback className="bg-blue-600 text-white font-bold">
              {userName.charAt(0).toUpperCase()}
            </AvatarFallback>
          </Avatar>
          <div className="flex-1">
            <div className="font-semibold text-gray-800">{userName}</div>
            <div className="text-xs text-gray-500 flex items-center gap-1">
              <span>6 h</span>
              <div className="w-1 h-1 bg-gray-400 rounded-full"></div>
              <Globe className="w-3 h-3" />
            </div>
          </div>
          <button className="text-gray-500 hover:bg-gray-100 rounded-full p-1">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <circle cx="12" cy="5" r="1.5"/>
              <circle cx="12" cy="12" r="1.5"/>
              <circle cx="12" cy="19" r="1.5"/>
            </svg>
          </button>
        </div>
      </div>
      
      {/* Post Content */}
      <div className="p-3">
        <div className="text-sm text-gray-800 mb-3 leading-relaxed">
          <div 
            dangerouslySetInnerHTML={{ 
              __html: markdownToHtml(
                ad.description
                  .replace(/^POPIS:\s*/i, '')
                  .replace(/^DESCRIPTION:\s*/i, '')
                  .replace(/^NADPIS:\s*/i, '')
                  .replace(/^TITLE:\s*/i, '')
              ) 
            }}
          />
          {ad.price > 0 && (
            <p className="font-semibold text-blue-600 mt-2">
              Cena {ad.price.toLocaleString('cs-CZ')} Kč
            </p>
          )}
        </div>
      </div>
      
      {/* Image Gallery */}
      {ad.images && ad.images.length > 0 && (
        <div className="relative mb-3">
          {ad.images.length === 1 ? (
            <img
              src={ad.images[0]}
              alt="Produkt"
              className="w-full h-80 object-cover cursor-pointer hover:opacity-95 transition-opacity"
              onClick={() => onImageClick?.(ad.images[0])}
            />
          ) : (
            <div className="grid grid-cols-2 gap-1">
              {/* Main large image */}
              <div className="col-span-1 row-span-2">
                <img
                  src={ad.images[0]}
                  alt="Produkt hlavní"
                  className="w-full h-full object-cover cursor-pointer hover:opacity-95 transition-opacity"
                  onClick={() => onImageClick?.(ad.images[0])}
                />
              </div>
              
              {/* Side images */}
              <div className="grid gap-1">
                {ad.images.slice(1, 3).map((image, index) => (
                  <img
                    key={index}
                    src={image}
                    alt={`Produkt ${index + 2}`}
                    className="w-full h-32 object-cover cursor-pointer hover:opacity-95 transition-opacity"
                    onClick={() => onImageClick?.(image)}
                  />
                ))}
                
                {/* More images indicator */}
                {ad.images.length > 3 && (
                  <div className="relative">
                    <img
                      src={ad.images[3]}
                      alt="Více obrázků"
                      className="w-full h-32 object-cover cursor-pointer"
                      onClick={() => onImageClick?.(ad.images[3])}
                    />
                    <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center text-white font-bold text-xl">
                      +{ad.images.length - 3}
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      )}
      
      {/* Engagement bar */}
      <div className="px-3 py-2 border-t border-gray-200">
        <div className="flex items-center justify-between text-sm text-gray-500 mb-2">
          <div className="flex items-center gap-1">
            <div className="flex -space-x-1">
              <div className="w-5 h-5 bg-blue-500 rounded-full flex items-center justify-center">
                <Heart className="w-3 h-3 text-white fill-current" />
              </div>
            </div>
            <span>6</span>
          </div>
          <div className="text-sm">11 komentářů</div>
        </div>
        
        <div className="flex items-center justify-between pt-2 border-t border-gray-100">
          <button className="flex items-center gap-2 flex-1 justify-center py-2 hover:bg-gray-50 rounded text-gray-600 hover:text-blue-600">
            <Heart className="w-5 h-5" />
            <span>To se mi líbí</span>
          </button>
          <button className="flex items-center gap-2 flex-1 justify-center py-2 hover:bg-gray-50 rounded text-gray-600 hover:text-blue-600">
            <MessageCircle className="w-5 h-5" />
            <span>Okomentovat</span>
          </button>
          <button className="flex items-center gap-2 flex-1 justify-center py-2 hover:bg-gray-50 rounded text-gray-600 hover:text-blue-600">
            <Share className="w-5 h-5" />
            <span>Poslat</span>
          </button>
          <button className="flex items-center gap-2 flex-1 justify-center py-2 hover:bg-gray-50 rounded text-gray-600 hover:text-blue-600">
            <Share className="w-5 h-5" />
            <span>Sdílet</span>
          </button>
        </div>
      </div>
      
      {/* Detail button */}
      <div className="p-3 bg-gray-50 border-t">
        {ad.postId && (
          <Button 
            size="sm" 
            className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
            onClick={handleViewDetail}
          >
            <ExternalLink className="w-3 h-3 mr-2" />
            Zobrazit detail příspěvku
          </Button>
        )}
      </div>
    </div>
  );

  const renderInstagramPreview = () => (
    <div className="bg-white border rounded-lg overflow-hidden shadow-sm max-w-md">
      {/* Instagram Post Header */}
      <div className="p-3 border-b">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-gradient-to-tr from-yellow-400 via-red-500 to-purple-600 rounded-full p-0.5">
              <Avatar className="w-full h-full">
                <AvatarImage src={userAvatar || undefined} />
                <AvatarFallback className="bg-white text-gray-800 text-xs font-bold">
                  {userName.charAt(0).toUpperCase()}
                </AvatarFallback>
              </Avatar>
            </div>
            <div>
              <div className="font-semibold text-sm text-gray-800">{userName.toLowerCase().replace(/\s+/g, '')}</div>
              <div className="text-xs text-gray-500">Praha</div>
            </div>
          </div>
          <button className="text-gray-500">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <circle cx="12" cy="5" r="1.5"/>
              <circle cx="12" cy="12" r="1.5"/>
              <circle cx="12" cy="19" r="1.5"/>
            </svg>
          </button>
        </div>
      </div>
      
      {/* Image */}
      {ad.images && ad.images.length > 0 && (
        <div className="relative">
          <img
            src={ad.images[0]}
            alt="Produkt"
            className="w-full h-60 object-cover cursor-pointer"
            onClick={() => onImageClick?.(ad.images[0])}
          />
        </div>
      )}
      
      {/* Post Actions */}
      <div className="p-3">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-4">
            <Heart className="w-6 h-6 text-gray-700 hover:text-red-500 cursor-pointer" />
            <MessageCircle className="w-6 h-6 text-gray-700 hover:text-gray-900 cursor-pointer" />
            <Share className="w-6 h-6 text-gray-700 hover:text-gray-900 cursor-pointer" />
          </div>
          <ShoppingBag className="w-6 h-6 text-gray-700 cursor-pointer" />
        </div>
        
        {/* Price */}
        <div className="font-bold text-gray-800 mb-2">
          {ad.price.toLocaleString('cs-CZ')} Kč
        </div>
        
        {/* Caption */}
        <div className="text-sm">
          <span className="font-semibold text-gray-800">{userName.toLowerCase().replace(/\s+/g, '')}</span>{' '}
          <span className="text-gray-800">{ad.title}</span>
        </div>
        
        {/* Hashtags */}
        {ad.hashtags && ad.hashtags.length > 0 && (
          <div className="mt-2">
            {ad.hashtags.slice(0, 5).map((tag, index) => (
              <span key={index} className="text-blue-900 text-sm mr-1">
                #{tag}
              </span>
            ))}
          </div>
        )}
        
        {/* Timestamp */}
        <div className="text-xs text-gray-500 mt-2">
          před 1 hodinou
        </div>
        
        {/* Detail button only */}
        <div className="mt-3 pt-3 border-t">
          {ad.postId && (
            <Button 
              size="sm" 
              className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
              onClick={handleViewDetail}
            >
              <ExternalLink className="w-3 h-3 mr-2" />
              Zobrazit detail
            </Button>
          )}
        </div>
      </div>
    </div>
  );

  const renderLinkedInPreview = () => (
    <div className="bg-white border border-gray-200 rounded-lg overflow-hidden shadow-sm max-w-lg">
      {/* LinkedIn Post Header */}
      <div className="p-4 border-b">
        <div className="flex items-center gap-3">
          <Avatar className="w-12 h-12">
            <AvatarImage src={userAvatar || undefined} />
            <AvatarFallback className="bg-blue-600 text-white font-bold">
              {userName.charAt(0).toUpperCase()}
            </AvatarFallback>
          </Avatar>
          <div className="flex-1">
            <div className="font-semibold text-gray-900">{userName}</div>
            <div className="text-sm text-gray-600">Majitel firmy · Business Development</div>
            <div className="text-xs text-gray-500 flex items-center gap-1">
              <span>2h</span>
              <div className="w-1 h-1 bg-gray-400 rounded-full"></div>
              <Globe className="w-3 h-3" />
            </div>
          </div>
          <button className="text-gray-500 hover:bg-gray-100 rounded-full p-1">
            <MoreHorizontal className="w-5 h-5" />
          </button>
        </div>
      </div>
      
      {/* Post Content */}
      <div className="p-4">
        <div className="text-sm text-gray-800 mb-4 leading-relaxed whitespace-pre-line">
          <div 
            dangerouslySetInnerHTML={{ 
              __html: markdownToHtml(
                ad.description
                  .replace(/^NADPIS:\s*/i, '')
                  .replace(/^TITLE:\s*/i, '')
                  .replace(/\[.*?\]/g, '') // Remove structured format parts
                  .replace(/HEADLINE.*?:/gi, '')
                  .replace(/DESCRIPTION.*?:/gi, '')
              ) 
            }}
          />
          {ad.price > 0 && (
            <div className="font-semibold text-blue-600 mt-3">
              💼 Cena: {ad.price.toLocaleString('cs-CZ')} Kč
            </div>
          )}
        </div>
      </div>
      
      {/* Image */}
      {ad.images && ad.images.length > 0 && (
        <div className="relative">
          <img
            src={ad.images[0]}
            alt="Produkt"
            className="w-full h-64 object-cover cursor-pointer hover:opacity-95 transition-opacity"
            onClick={() => onImageClick?.(ad.images[0])}
          />
        </div>
      )}
      
      {/* Engagement bar */}
      <div className="px-4 py-3 border-t border-gray-100">
        <div className="flex items-center justify-between text-sm text-gray-500 mb-3">
          <div className="flex items-center gap-1">
            <div className="flex -space-x-1">
              <div className="w-4 h-4 bg-blue-600 rounded-full flex items-center justify-center">
                <svg className="w-2 h-2 text-white fill-current" viewBox="0 0 24 24">
                  <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.29 1.51 4.04 3 5.5Z"/>
                </svg>
              </div>
            </div>
            <span>24</span>
          </div>
          <div className="text-sm">8 komentářů</div>
        </div>
        
        <div className="flex items-center justify-between pt-2 border-t border-gray-100">
          <button className="flex items-center gap-2 flex-1 justify-center py-2 hover:bg-gray-50 rounded text-gray-600 hover:text-blue-600">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6.633 10.5c.806 0 1.533-.446 2.031-1.08a9.041 9.041 0 012.861-2.4c.723-.384 1.35-.956 1.653-1.715a4.498 4.498 0 00.322-1.672V3a.75.75 0 01.75-.75A2.25 2.25 0 0116.5 4.5c0 1.152-.26 2.243-.723 3.218-.266.558.107 1.282.725 1.282h3.126c1.026 0 1.945.694 2.054 1.715.045.422.068.85.068 1.285a11.95 11.95 0 01-2.649 7.521c-.388.482-.987.729-1.605.729H13.48c-.483 0-.964-.078-1.423-.23l-3.114-1.04a4.501 4.501 0 00-1.423-.23H5.904M14.25 9h2.25M5.904 18.75c.083.205.173.405.27.602.197.4-.078.898-.523.898h-.908c-.889 0-1.713-.518-1.972-1.368a12 12 0 01-.521-3.507c0-1.553.295-3.036.831-4.398C3.387 10.203 4.167 9.75 5 9.75h1.053c.472 0 .745.556.5.96a8.958 8.958 0 00-1.302 4.665c0 1.194.232 2.333.654 3.375z" />
            </svg>
            <span className="text-sm">Líbí se mi</span>
          </button>
          <button className="flex items-center gap-2 flex-1 justify-center py-2 hover:bg-gray-50 rounded text-gray-600 hover:text-blue-600">
            <MessageCircle className="w-5 h-5" />
            <span className="text-sm">Komentovat</span>
          </button>
          <button className="flex items-center gap-2 flex-1 justify-center py-2 hover:bg-gray-50 rounded text-gray-600 hover:text-blue-600">
            <Share className="w-5 h-5" />
            <span className="text-sm">Sdílet</span>
          </button>
        </div>
      </div>
      
      {/* Detail button */}
      <div className="p-3 bg-gray-50 border-t">
        {ad.postId && (
          <Button 
            size="sm" 
            className="w-full bg-blue-600 hover:bg-blue-700 text-white"
            onClick={handleViewDetail}
          >
            <ExternalLink className="w-3 h-3 mr-2" />
            Zobrazit detail na LinkedIn
          </Button>
        )}
      </div>
    </div>
  );

  const renderPinterestPreview = () => (
    <div className="bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow max-w-xs">
      {/* Pinterest Pin Image */}
      {ad.images && ad.images.length > 0 && (
        <div className="relative group">
          <img
            src={ad.images[0]}
            alt="Produkt"
            className="w-full h-64 object-cover cursor-pointer hover:opacity-95 transition-opacity"
            onClick={() => onImageClick?.(ad.images[0])}
          />
          {/* Pinterest overlay buttons */}
          <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-all duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
            <div className="flex gap-2">
              <button className="bg-red-600 text-white rounded-full px-4 py-2 text-sm font-semibold hover:bg-red-700 transition-colors">
                Uložit
              </button>
              <button className="bg-white text-gray-800 rounded-full p-2 hover:bg-gray-100 transition-colors">
                <Share className="w-4 h-4" />
              </button>
            </div>
          </div>
          
          {/* Save button in corner */}
          <button className="absolute top-3 right-3 bg-red-600 text-white rounded-full px-3 py-1 text-sm font-semibold opacity-0 group-hover:opacity-100 transition-opacity">
            Uložit
          </button>
        </div>
      )}
      
      {/* Pin Content */}
      <div className="p-3">
        {/* Title */}
        <h3 className="font-semibold text-gray-900 text-base mb-2 line-clamp-2 leading-tight">
          {ad.title.replace(/^TITLE:\s*/i, '').replace(/^NADPIS:\s*/i, '')}
        </h3>
        
        {/* Description */}
        <div className="text-sm text-gray-700 mb-3 line-clamp-3">
          <div 
            dangerouslySetInnerHTML={{ 
              __html: markdownToHtml(
                ad.description
                  .replace(/^DESCRIPTION:\s*/i, '')
                  .replace(/^POPIS:\s*/i, '')
                  .replace(/^TITLE:\s*/i, '')
                  .replace(/^NADPIS:\s*/i, '')
                  .substring(0, 120) + '...'
              ) 
            }}
          />
        </div>
        
        {/* Price */}
        {ad.price > 0 && (
          <div className="font-bold text-gray-900 mb-2">
            {ad.price.toLocaleString('cs-CZ')} Kč
          </div>
        )}
        
        {/* User info */}
        <div className="flex items-center gap-2 mb-3">
          <Avatar className="w-6 h-6">
            <AvatarImage src={userAvatar || undefined} />
            <AvatarFallback className="bg-gray-300 text-gray-700 text-xs">
              {userName.charAt(0).toUpperCase()}
            </AvatarFallback>
          </Avatar>
          <span className="text-sm text-gray-600">{userName}</span>
        </div>
        
        {/* Hashtags as Pinterest style */}
        {ad.hashtags && ad.hashtags.length > 0 && (
          <div className="flex flex-wrap gap-1 mb-3">
            {ad.hashtags.slice(0, 4).map((tag, index) => (
              <span key={index} className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded-full">
                #{tag}
              </span>
            ))}
          </div>
        )}
        
        {/* Detail button */}
        {ad.postId && (
          <Button 
            size="sm" 
            className="w-full bg-red-600 hover:bg-red-700 text-white mt-2"
            onClick={handleViewDetail}
          >
            <ExternalLink className="w-3 h-3 mr-2" />
            Zobrazit na Pinterest
          </Button>
        )}
      </div>
    </div>
  );

  const renderTwitterPreview = () => (
    <div className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm max-w-lg hover:bg-gray-50 transition-colors cursor-pointer">
      {/* Tweet Header */}
      <div className="p-4">
        <div className="flex items-start gap-3">
          <Avatar className="w-10 h-10">
            <AvatarImage src={userAvatar || undefined} />
            <AvatarFallback className="bg-gray-600 text-white font-bold">
              {userName.charAt(0).toUpperCase()}
            </AvatarFallback>
          </Avatar>
          
          <div className="flex-1 min-w-0">
            {/* User info line */}
            <div className="flex items-center gap-1 flex-wrap">
              <span className="font-bold text-gray-900 text-sm">{userName}</span>
              <span className="text-gray-500 text-sm">@{userName.toLowerCase().replace(/\s+/g, '')}</span>
              <span className="text-gray-500">·</span>
              <span className="text-gray-500 text-sm">2h</span>
              <button className="ml-auto text-gray-500 hover:bg-gray-100 rounded-full p-1">
                <MoreHorizontal className="w-4 h-4" />
              </button>
            </div>
            
            {/* Tweet Content */}
            <div className="mt-2 text-gray-900 text-sm leading-relaxed">
              <div 
                dangerouslySetInnerHTML={{ 
                  __html: markdownToHtml(
                    ad.description
                      .replace(/^NADPIS:\s*/i, '')
                      .replace(/^TITLE:\s*/i, '')
                      .substring(0, 220) + '...' // Twitter character limit
                  ) 
                }}
              />
              {ad.price > 0 && (
                <div className="font-semibold text-green-600 mt-1">
                  💰 {ad.price.toLocaleString('cs-CZ')} Kč
                </div>
              )}
              
              {/* Hashtags */}
              {ad.hashtags && ad.hashtags.length > 0 && (
                <div className="mt-2">
                  {ad.hashtags.slice(0, 3).map((tag, index) => (
                    <span key={index} className="text-blue-500 hover:underline text-sm mr-1">
                      #{tag}
                    </span>
                  ))}
                </div>
              )}
            </div>
            
            {/* Tweet Image */}
            {ad.images && ad.images.length > 0 && (
              <div className="mt-3 rounded-2xl overflow-hidden border border-gray-200">
                <img
                  src={ad.images[0]}
                  alt="Produkt"
                  className="w-full h-64 object-cover cursor-pointer hover:opacity-95 transition-opacity"
                  onClick={() => onImageClick?.(ad.images[0])}
                />
              </div>
            )}
            
            {/* Tweet Actions */}
            <div className="flex items-center justify-between mt-3 max-w-md text-gray-500">
              <button className="flex items-center gap-2 hover:text-blue-500 group">
                <div className="p-2 rounded-full group-hover:bg-blue-50 transition-colors">
                  <MessageCircle className="w-4 h-4" />
                </div>
                <span className="text-sm">12</span>
              </button>
              
              <button className="flex items-center gap-2 hover:text-green-500 group">
                <div className="p-2 rounded-full group-hover:bg-green-50 transition-colors">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                  </svg>
                </div>
                <span className="text-sm">3</span>
              </button>
              
              <button className="flex items-center gap-2 hover:text-red-500 group">
                <div className="p-2 rounded-full group-hover:bg-red-50 transition-colors">
                  <Heart className="w-4 h-4" />
                </div>
                <span className="text-sm">24</span>
              </button>
              
              <button className="flex items-center gap-2 hover:text-blue-500 group">
                <div className="p-2 rounded-full group-hover:bg-blue-50 transition-colors">
                  <Share className="w-4 h-4" />
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>
      
      {/* Detail button */}
      <div className="px-4 pb-4">
        {ad.postId && (
          <Button 
            size="sm" 
            className="w-full bg-black hover:bg-gray-800 text-white"
            onClick={handleViewDetail}
          >
            <ExternalLink className="w-3 h-3 mr-2" />
            Zobrazit na X (Twitter)
          </Button>
        )}
      </div>
    </div>
  );

  const renderGoogleAdsPreview = () => {
    // Parse Google Ads structured content
    const parseGoogleAdsContent = (content: string) => {
      const lines = content.split('\n').filter(line => line.trim());
      const parsed: Record<string, string> = {};
      
      lines.forEach(line => {
        const [key, ...valueParts] = line.split(':');
        if (key && valueParts.length > 0) {
          const cleanKey = key.trim().toLowerCase().replace(/[^a-z0-9_]/g, '_');
          parsed[cleanKey] = valueParts.join(':').trim();
        }
      });
      
      return {
        headline1: parsed.headline_1 || ad.title.substring(0, 30),
        headline2: parsed.headline_2 || ad.category,
        headline3: parsed.headline_3 || `${ad.price.toLocaleString('cs-CZ')} Kč`,
        description1: parsed.description_1 || ad.description.substring(0, 90),
        description2: parsed.description_2 || `Kvalitní ${ad.category.toLowerCase()}`,
        path1: parsed.path_1 || ad.category.toLowerCase(),
        path2: parsed.path_2 || 'prodej',
        keywords: parsed.keywords?.split(',').map(k => k.trim()) || ad.hashtags || []
      };
    };

    const adData = parseGoogleAdsContent(ad.description);

    return (
      <div className="bg-white border border-gray-200 rounded-lg overflow-hidden shadow-sm max-w-lg">
        {/* Google Ads Header */}
        <div className="bg-yellow-50 border-b border-yellow-200 px-4 py-2">
          <div className="flex items-center gap-2">
            <div className="text-xs font-semibold text-green-700 bg-green-100 px-2 py-1 rounded">
              Reklama
            </div>
            <span className="text-xs text-gray-600">Google Ads</span>
          </div>
        </div>
        
        {/* Ad Content */}
        <div className="p-4">
          {/* URL Display */}
          <div className="flex items-center gap-1 text-green-700 text-sm mb-2">
            <Globe className="w-3 h-3" />
            <span>www.example.cz</span>
            <span className="text-gray-400">›</span>
            <span className="text-gray-600">{adData.path1}</span>
            <span className="text-gray-400">›</span>
            <span className="text-gray-600">{adData.path2}</span>
          </div>
          
          {/* Headlines */}
          <div className="mb-3">
            <h3 className="text-blue-600 text-lg font-normal hover:underline cursor-pointer leading-tight">
              {adData.headline1} | {adData.headline2} | {adData.headline3}
            </h3>
          </div>
          
          {/* Descriptions */}
          <div className="text-gray-700 text-sm leading-relaxed mb-3">
            <p className="mb-1">{adData.description1}</p>
            <p>{adData.description2}</p>
          </div>
          
          {/* Ad Image */}
          {ad.images && ad.images.length > 0 && (
            <div className="mb-3 rounded overflow-hidden">
              <img
                src={ad.images[0]}
                alt="Produkt"
                className="w-full h-32 object-cover cursor-pointer hover:opacity-95 transition-opacity"
                onClick={() => onImageClick?.(ad.images[0])}
              />
            </div>
          )}
          
          {/* Price and Call-to-Action */}
          {ad.price > 0 && (
            <div className="flex items-center justify-between mb-3">
              <div className="text-lg font-semibold text-gray-900">
                {ad.price.toLocaleString('cs-CZ')} Kč
              </div>
              <button className="bg-blue-600 text-white px-4 py-2 rounded text-sm font-medium hover:bg-blue-700 transition-colors">
                Koupit nyní
              </button>
            </div>
          )}
          
          {/* Keywords Preview */}
          {adData.keywords.length > 0 && (
            <div className="border-t pt-3 mt-3">
              <div className="text-xs text-gray-500 mb-2">Relevantní klíčová slova:</div>
              <div className="flex flex-wrap gap-1">
                {adData.keywords.slice(0, 5).map((keyword, index) => (
                  <span key={index} className="text-xs bg-blue-50 text-blue-700 px-2 py-1 rounded">
                    {keyword}
                  </span>
                ))}
              </div>
            </div>
          )}
          
          {/* Performance Metrics Preview */}
          <div className="border-t pt-3 mt-3">
            <div className="grid grid-cols-3 gap-4 text-center">
              <div>
                <div className="text-xs text-gray-500">CTR</div>
                <div className="text-sm font-semibold text-green-600">3.2%</div>
              </div>
              <div>
                <div className="text-xs text-gray-500">CPC</div>
                <div className="text-sm font-semibold text-gray-900">12 Kč</div>
              </div>
              <div>
                <div className="text-xs text-gray-500">Quality Score</div>
                <div className="text-sm font-semibold text-blue-600">8/10</div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Detail button */}
        <div className="px-4 pb-4">
          {ad.postId && (
            <Button 
              size="sm" 
              className="w-full bg-green-600 hover:bg-green-700 text-white"
              onClick={handleViewDetail}
            >
              <ExternalLink className="w-3 h-3 mr-2" />
              Zobrazit v Google Ads
            </Button>
          )}
        </div>
      </div>
    );
  };

  const renderDefaultPreview = () => (
    <div className="bg-white border rounded-lg overflow-hidden shadow-sm max-w-md">
      <div className="p-4">
        <div className="flex items-center justify-between mb-3">
          <Badge variant="default" className="bg-primary">
            {ad.platform}
          </Badge>
          <div className="flex items-center gap-1 text-sm text-gray-500">
            <Eye className="w-4 h-4" />
            <span>Preview</span>
          </div>
        </div>
        
        <h3 className="font-bold text-lg mb-2 text-gray-800">{ad.title}</h3>
        
        {ad.images && ad.images.length > 0 && (
          <div className="mb-3">
            <img
              src={ad.images[0]}
              alt="Produkt"
              className="w-full h-32 object-cover rounded cursor-pointer hover:opacity-90 transition-opacity"
              onClick={() => onImageClick?.(ad.images[0])}
            />
          </div>
        )}
        
        <div 
          className="text-sm text-gray-600 mb-3 prose prose-sm max-w-none"
          dangerouslySetInnerHTML={{ __html: markdownToHtml(ad.description) }}
        />
        
        {ad.price > 0 && (
          <div className="text-xl font-bold text-green-600 mb-3">
            {ad.price.toLocaleString('cs-CZ')} Kč
          </div>
        )}
        
        {ad.hashtags && ad.hashtags.length > 0 && (
          <div className="mb-3">
            {ad.hashtags.slice(0, 3).map((tag, index) => (
              <span key={index} className="text-blue-600 text-sm mr-2">
                #{tag}
              </span>
            ))}
          </div>
        )}
        
        <div className="text-sm font-medium text-blue-600 mb-4">
          {ad.callToAction}
        </div>
        
        {/* Detail button only */}
        <div className="pt-3 border-t">
          {ad.postId && (
            <Button 
              size="sm" 
              className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
              onClick={handleViewDetail}
            >
              <ExternalLink className="w-3 h-3 mr-2" />
              Zobrazit detail
            </Button>
          )}
        </div>
      </div>
    </div>
  );

  // Choose preview based on platform
  const getPlatformPreview = () => {
    const platform = ad.platform.toLowerCase();
    
    if (platform.includes('bazos-detail') || platform === 'bazos-detail') {
      return renderBazosDetailPreview();
    }
    
    if (platform.includes('bazos') || platform === 'bazos-listing') {
      return renderBazosPreview();
    }
    
    if (platform.includes('sbazar') || platform === 'sbazar-listing') {
      return renderSbazarPreview();
    }
    
    if (platform.includes('facebook') || platform === 'facebook-post') {
      return renderFacebookPreview();
    }
    
    if (platform.includes('instagram') || platform === 'instagram-post') {
      return renderInstagramPreview();
    }

    if (platform.includes('linkedin') || platform === 'linkedin-post') {
      return renderLinkedInPreview();
    }

    if (platform.includes('pinterest') || platform === 'pinterest-post') {
      return renderPinterestPreview();
    }

    if (platform.includes('twitter') || platform === 'twitter-post') {
      return renderTwitterPreview();
    }

    if (platform.includes('google-ads') || platform === 'google-ads-post') {
      return renderGoogleAdsPreview();
    }
    
    return renderDefaultPreview();
  };

  // Show all previews if requested
  if (showAllPreviews) {
    return (
      <div className="platform-preview space-y-6">
        <div>
          <h4 className="text-lg font-semibold mb-3 text-gray-800">Bazoš - Seznam inzerátů</h4>
          {renderBazosPreview()}
        </div>
        
        <div>
          <h4 className="text-lg font-semibold mb-3 text-gray-800">Bazoš - Detail inzerátu</h4>
          {renderBazosDetailPreview()}
        </div>
        
        <div>
          <h4 className="text-lg font-semibold mb-3 text-gray-800">Sbazar</h4>
          {renderSbazarPreview()}
        </div>
        
        <div>
          <h4 className="text-lg font-semibold mb-3 text-gray-800">Facebook</h4>
          {renderFacebookPreview()}
        </div>
        
        <div>
          <h4 className="text-lg font-semibold mb-3 text-gray-800">Instagram</h4>
          {renderInstagramPreview()}
        </div>

        <div>
          <h4 className="text-lg font-semibold mb-3 text-gray-800">LinkedIn</h4>
          {renderLinkedInPreview()}
        </div>

        <div>
          <h4 className="text-lg font-semibold mb-3 text-gray-800">Pinterest</h4>
          {renderPinterestPreview()}
        </div>

        <div>
          <h4 className="text-lg font-semibold mb-3 text-gray-800">Twitter</h4>
          {renderTwitterPreview()}
        </div>

        <div>
          <h4 className="text-lg font-semibold mb-3 text-gray-800">Google Ads</h4>
          {renderGoogleAdsPreview()}
        </div>
      </div>
    );
  }

  return (
    <div className="platform-preview">
      {getPlatformPreview()}
    </div>
  );
};

export default PlatformPreview; 