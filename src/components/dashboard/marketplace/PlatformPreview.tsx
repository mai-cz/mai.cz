import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  Heart, MessageCircle, Share, Eye, Phone, Mail,
  ShoppingBag, MapPin, Calendar, Star, ExternalLink, Copy
} from 'lucide-react';
import { markdownToHtml } from '@/utils/markdown';
import { 
  shareOnPlatform, 
  prepareSharingData, 
  getPlatformConfig,
  copyToClipboard as copyPostToClipboard
} from '@/utils/marketplaceSharing';
import { useToast } from '@/hooks/use-toast';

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
}

const PlatformPreview: React.FC<PlatformPreviewProps> = ({ ad, onImageClick, onShare }) => {
  const { toast } = useToast();
  const navigate = useNavigate();
  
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

  const handleViewDetail = () => {
    if (ad.postId) {
      navigate(`/marketplace/post/${ad.postId}`);
    } else {
      toast({
        title: "Nedostupné",
        description: "Detail příspěvku není k dispozici",
        variant: "destructive",
      });
    }
  };

  const renderBazosPreview = () => (
    <div className="bg-white border rounded-lg overflow-hidden shadow-sm max-w-md">
      {/* Bazoš Header */}
      <div className="bg-orange-500 text-white p-2 text-sm font-medium">
        <div className="flex items-center justify-between">
          <span>Bazoš.cz</span>
          <Badge variant="secondary" className="bg-orange-600 text-white text-xs">
            {ad.category}
          </Badge>
        </div>
      </div>
      
      {/* Main Content */}
      <div className="p-3">
        <h3 className="font-bold text-lg mb-2 text-gray-800">{ad.title}</h3>
        
        {/* Price */}
        <div className="text-xl font-bold text-orange-600 mb-3">
          {ad.price.toLocaleString()} Kč
        </div>
        
        {/* Image */}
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
        
        {/* Description */}
        <div 
          className="text-sm text-gray-600 mb-3 line-clamp-3 prose prose-sm max-w-none"
          dangerouslySetInnerHTML={{ __html: markdownToHtml(ad.description) }}
        />
        
        {/* Meta info */}
        <div className="flex items-center justify-between text-xs text-gray-500 mb-3">
          <div className="flex items-center gap-1">
            <MapPin className="w-3 h-3" />
            <span>Praha</span>
          </div>
          <div className="flex items-center gap-1">
            <Calendar className="w-3 h-3" />
            <span>Dnes</span>
          </div>
        </div>
        
        {/* Action Buttons */}
        <div className="space-y-2">
          <div className="flex gap-2">
            <Button size="sm" className="bg-orange-500 hover:bg-orange-600 text-white flex-1">
              <Phone className="w-3 h-3 mr-1" />
              Zavolat
            </Button>
            <Button size="sm" variant="outline" className="flex-1">
              <Mail className="w-3 h-3 mr-1" />
              Email
            </Button>
          </div>
          
          {/* Detail button only */}
          <div className="pt-2 border-t">
            {ad.postId && (
              <Button 
                size="sm" 
                className="w-full bg-blue-600 hover:bg-blue-700 text-white"
                onClick={handleViewDetail}
              >
                <ExternalLink className="w-3 h-3 mr-2" />
                Zobrazit detail
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );

  const renderFacebookPreview = () => (
    <div className="bg-white border rounded-lg overflow-hidden shadow-sm max-w-md">
      {/* Facebook Post Header */}
      <div className="p-3 border-b">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold">
            U
          </div>
          <div>
            <div className="font-semibold text-gray-800">Uživatel</div>
            <div className="text-xs text-gray-500">Marketplace • Dnes</div>
          </div>
        </div>
      </div>
      
      {/* Post Content */}
      <div className="p-3">
        <h3 className="font-bold text-lg mb-2 text-gray-800">{ad.title}</h3>
        <div 
          className="text-sm text-gray-600 mb-3 prose prose-sm max-w-none"
          dangerouslySetInnerHTML={{ __html: markdownToHtml(ad.description) }}
        />
        
        {/* Hashtags */}
        {ad.hashtags && ad.hashtags.length > 0 && (
          <div className="mb-3">
            {ad.hashtags.slice(0, 3).map((tag, index) => (
              <span key={index} className="text-blue-600 text-sm mr-2">
                #{tag}
              </span>
            ))}
          </div>
        )}
      </div>
      
      {/* Image */}
      {ad.images && ad.images.length > 0 && (
        <div className="relative">
          <img
            src={ad.images[0]}
            alt="Produkt"
            className="w-full h-40 object-cover cursor-pointer hover:opacity-95 transition-opacity"
            onClick={() => onImageClick?.(ad.images[0])}
          />
        </div>
      )}
      
      {/* Price and CTA */}
      <div className="p-3 bg-gray-50 border-t">
        <div className="flex items-center justify-between mb-3">
          <div className="text-xl font-bold text-green-600">
            {ad.price.toLocaleString()} Kč
          </div>
          <Button size="sm" className="bg-blue-600 hover:bg-blue-700 text-white">
            <MessageCircle className="w-3 h-3 mr-1" />
            Napsat zprávu
          </Button>
        </div>
        
        {/* Detail button only */}
        <div>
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
      
      {/* Engagement */}
      <div className="px-3 py-2 border-t">
        <div className="flex items-center justify-between text-gray-500">
          <div className="flex items-center gap-4 text-sm">
            <button className="flex items-center gap-1 hover:text-blue-600">
              <Heart className="w-4 h-4" />
              <span>Líbí se mi</span>
            </button>
            <button className="flex items-center gap-1 hover:text-blue-600">
              <MessageCircle className="w-4 h-4" />
              <span>Komentář</span>
            </button>
            <button className="flex items-center gap-1 hover:text-blue-600">
              <Share className="w-4 h-4" />
              <span>Sdílet</span>
            </button>
          </div>
        </div>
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
              <div className="w-full h-full bg-white rounded-full flex items-center justify-center text-xs font-bold">
                U
              </div>
            </div>
            <div>
              <div className="font-semibold text-sm text-gray-800">uzivatel</div>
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
          {ad.price.toLocaleString()} Kč
        </div>
        
        {/* Caption */}
        <div className="text-sm">
          <span className="font-semibold text-gray-800">uzivatel</span>{' '}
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
            {ad.price.toLocaleString()} Kč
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
    
    if (platform.includes('bazos') || platform === 'bazos-listing') {
      return renderBazosPreview();
    }
    
    if (platform.includes('facebook') || platform === 'facebook-post') {
      return renderFacebookPreview();
    }
    
    if (platform.includes('instagram') || platform === 'instagram-post') {
      return renderInstagramPreview();
    }
    
    return renderDefaultPreview();
  };

  return (
    <div className="platform-preview">
      {getPlatformPreview()}
    </div>
  );
};

export default PlatformPreview; 