import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { 
  Heart, MessageCircle, Share, Phone, Mail, MapPin, 
  Calendar, Star, ImageIcon, Globe, Car, ExternalLink
} from 'lucide-react';
import { markdownToHtml } from '@/utils/markdown';

interface VehicleListing {
  platform: string;
  content: string;
  metadata: {
    charCount: number;
    maxChars: number;
    audience: string;
    tone: string;
  };
}

interface VehicleInfo {
  brand: string;
  model: string;
  year?: string;
  price: string;
  condition: string;
  vehicleType: string;
}

interface VehiclePlatformPreviewProps {
  listing: VehicleListing;
  vehicleInfo: VehicleInfo;
  vehicleImages?: string[];
  onImageClick?: (imageUrl: string) => void;
}

const VehiclePlatformPreview: React.FC<VehiclePlatformPreviewProps> = ({ 
  listing, 
  vehicleInfo,
  vehicleImages = [],
  onImageClick 
}) => {
  const platform = listing.platform.toLowerCase();

  // Helper function to convert content to HTML
  const getContentHtml = () => {
    return markdownToHtml(listing.content);
  };

  // Sauto.cz preview
  const renderSautoPreview = () => (
    <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg overflow-hidden shadow-sm max-w-4xl">
      {/* Sauto Header */}
      <div className="bg-blue-600 text-white p-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Car className="w-6 h-6" />
            <span className="font-bold text-lg">Sauto.cz</span>
            <span className="text-sm opacity-80">— největší autobazar</span>
          </div>
          <div className="text-sm">Inzerát č. 12345678</div>
        </div>
      </div>
      
      {/* Content */}
      <div className="p-6">
        <div className="flex gap-6">
          {/* Vehicle Image */}
          <div className="w-80">
            {vehicleImages.length > 0 ? (
              <div>
                {/* Main image */}
                <div className="mb-3">
                  <img
                    src={vehicleImages[0]}
                    alt="Vozidlo"
                    className="w-full h-64 object-cover rounded-lg cursor-pointer hover:opacity-90 transition-opacity"
                    onClick={() => onImageClick?.(vehicleImages[0])}
                  />
                </div>
                
                {/* Thumbnail gallery */}
                {vehicleImages.length > 1 && (
                  <div className="grid grid-cols-4 gap-2">
                    {vehicleImages.slice(1, 5).map((image, index) => (
                      <img
                        key={index}
                        src={image}
                        alt={`Thumbnail ${index + 2}`}
                        className="w-full h-16 object-cover rounded cursor-pointer hover:opacity-80 transition-opacity"
                        onClick={() => onImageClick?.(image)}
                      />
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <div className="w-full h-64 bg-gray-100 rounded-lg flex items-center justify-center">
                <div className="text-center p-8">
                  <Car className="w-16 h-16 text-gray-400 mx-auto mb-2" />
                  <p className="text-sm text-gray-500">Foto vozidla</p>
                </div>
              </div>
            )}
          </div>
          
          {/* Details */}
          <div className="flex-1">
                         <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">
               {vehicleInfo.brand} {vehicleInfo.model} {vehicleInfo.year}
             </h1>
             
             <div className="grid grid-cols-2 gap-4 mb-6">
               <div>
                 <span className="text-sm text-gray-600 dark:text-gray-400">Cena:</span>
                 <p className="font-bold text-xl text-green-600 dark:text-green-400">{vehicleInfo.price}</p>
               </div>
               <div>
                 <span className="text-sm text-gray-600 dark:text-gray-400">Stav:</span>
                 <p className="font-semibold text-gray-900 dark:text-gray-100">{vehicleInfo.condition}</p>
               </div>
             </div>
             
             <div 
               className="prose prose-sm max-w-none text-gray-700 dark:text-gray-300 dark:prose-invert"
               dangerouslySetInnerHTML={{ __html: getContentHtml() }}
             />
            
            <div className="flex gap-3 mt-6">
              <Button className="bg-blue-600 hover:bg-blue-700">
                <Phone className="w-4 h-4 mr-2" />
                Zavolat
              </Button>
              <Button variant="outline">
                <Mail className="w-4 h-4 mr-2" />
                Napsat
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  // TipCars.cz preview
  const renderTipCarsPreview = () => (
    <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg overflow-hidden shadow-sm max-w-4xl">
      {/* TipCars Header */}
      <div className="bg-orange-500 text-white p-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-white rounded text-orange-500 flex items-center justify-center font-bold">
              T
            </div>
            <span className="font-bold text-lg">TipCars.cz</span>
            <span className="text-sm opacity-80">— prémiové vozy</span>
          </div>
          <div className="text-sm">ID: TC789456</div>
        </div>
      </div>
      
      <div className="p-6">
                 <div className="flex gap-6">
           <div className="w-72">
             {vehicleImages.length > 0 ? (
               <div>
                 <img
                   src={vehicleImages[0]}
                   alt="Vozidlo"
                   className="w-full h-48 object-cover rounded-lg cursor-pointer hover:opacity-90 transition-opacity mb-3"
                   onClick={() => onImageClick?.(vehicleImages[0])}
                 />
                 {vehicleImages.length > 1 && (
                   <div className="grid grid-cols-3 gap-2">
                     {vehicleImages.slice(1, 4).map((image, index) => (
                       <img
                         key={index}
                         src={image}
                         alt={`Foto ${index + 2}`}
                         className="w-full h-16 object-cover rounded cursor-pointer hover:opacity-80 transition-opacity"
                         onClick={() => onImageClick?.(image)}
                       />
                     ))}
                   </div>
                 )}
               </div>
             ) : (
               <div className="w-full h-48 bg-gray-100 rounded-lg flex items-center justify-center">
                 <div className="text-center p-6">
                   <Car className="w-12 h-12 text-gray-400 mx-auto mb-2" />
                   <p className="text-xs text-gray-500">Galerie fotek</p>
                 </div>
               </div>
             )}
           </div>
          
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <Badge variant="secondary" className="bg-orange-100 text-orange-700">Prémiové</Badge>
              <Badge variant="outline">Ověřeno</Badge>
            </div>
            
                         <h1 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-3">
               {vehicleInfo.brand} {vehicleInfo.model} {vehicleInfo.year}
             </h1>
             
             <div className="bg-orange-50 dark:bg-orange-950/20 p-4 rounded-lg mb-4">
               <div className="font-bold text-2xl text-orange-600 dark:text-orange-400 mb-1">{vehicleInfo.price}</div>
               <div className="text-sm text-gray-600 dark:text-gray-400">Včetně DPH</div>
             </div>
             
             <div 
               className="prose prose-sm max-w-none text-gray-700 dark:text-gray-300 dark:prose-invert mb-4"
               dangerouslySetInnerHTML={{ __html: getContentHtml() }}
             />
            
            <div className="flex gap-2">
              <Button className="bg-orange-500 hover:bg-orange-600 flex-1">
                Kontaktovat prodejce
              </Button>
              <Button variant="outline">
                <Heart className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  // Facebook Marketplace preview
  const renderFacebookPreview = () => (
    <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg overflow-hidden shadow-sm max-w-lg">
      {/* Facebook header */}
      <div className="p-3 border-b">
        <div className="flex items-center gap-3">
          <Avatar className="w-10 h-10">
            <AvatarFallback className="bg-blue-600 text-white font-bold">
              U
            </AvatarFallback>
          </Avatar>
          <div className="flex-1">
            <div className="font-semibold text-gray-800">Uživatel</div>
            <div className="text-xs text-gray-500 flex items-center gap-1">
              <span>2 h</span>
              <div className="w-1 h-1 bg-gray-400 rounded-full"></div>
              <Globe className="w-3 h-3" />
              <span>Marketplace</span>
            </div>
          </div>
        </div>
      </div>
      
             {/* Image */}
       {vehicleImages.length > 0 ? (
         <div className="aspect-square bg-gray-100 relative">
           <img
             src={vehicleImages[0]}
             alt="Vozidlo"
             className="w-full h-full object-cover cursor-pointer hover:opacity-95 transition-opacity"
             onClick={() => onImageClick?.(vehicleImages[0])}
           />
           {vehicleImages.length > 1 && (
             <div className="absolute top-2 right-2 bg-black/60 text-white text-xs px-2 py-1 rounded">
               1/{vehicleImages.length}
             </div>
           )}
         </div>
       ) : (
         <div className="aspect-square bg-gray-100 flex items-center justify-center">
           <div className="text-center">
             <Car className="w-16 h-16 text-gray-400 mx-auto mb-2" />
             <p className="text-sm text-gray-500">Foto vozidla</p>
           </div>
         </div>
       )}
      
      {/* Content */}
      <div className="p-4">
        <div className="font-bold text-xl text-green-600 mb-2">{vehicleInfo.price}</div>
        <h3 className="font-semibold text-gray-900 mb-2">
          {vehicleInfo.brand} {vehicleInfo.model} {vehicleInfo.year}
        </h3>
        
        <div 
          className="text-sm text-gray-700 mb-3 line-clamp-3"
          dangerouslySetInnerHTML={{ __html: getContentHtml() }}
        />
        
        <div className="flex items-center gap-2 text-xs text-gray-500 mb-3">
          <MapPin className="w-3 h-3" />
          <span>Praha, Česká republika</span>
        </div>
        
        <Button className="w-full bg-blue-600 hover:bg-blue-700">
          Napsat zprávu
        </Button>
      </div>
      
      {/* Engagement */}
      <div className="border-t p-3">
        <div className="flex justify-between text-xs text-gray-500">
          <div className="flex items-center gap-4">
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

  // Bazoš.cz preview
  const renderBazosPreview = () => (
    <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg overflow-hidden shadow-sm max-w-5xl">
      {/* Bazoš Header */}
      <div className="bg-orange-500 text-white p-2 text-sm">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-xl font-bold">@</span>
            <span className="font-bold">Bazoš.cz</span>
            <span className="text-xs">— bazar pro každého</span>
          </div>
          <div className="text-xs">Auto-moto › Osobní auta</div>
        </div>
      </div>
      
      {/* Navigation */}
      <div className="bg-gray-50 p-2 text-xs text-gray-600 border-b">
        <span>Hlavní stránka › Auto-moto › Osobní auta › {vehicleInfo.brand}</span>
      </div>
      
      {/* Content */}
      <div className="p-4">
                 <div className="flex gap-4">
           {/* Image */}
           {vehicleImages.length > 0 ? (
             <img
               src={vehicleImages[0]}
               alt="Vozidlo"
               className="w-32 h-24 object-cover rounded border cursor-pointer hover:opacity-90 transition-opacity"
               onClick={() => onImageClick?.(vehicleImages[0])}
             />
           ) : (
             <div className="w-32 h-24 bg-gray-100 rounded flex items-center justify-center border">
               <Car className="w-8 h-8 text-gray-400" />
             </div>
           )}
          
          {/* Details */}
          <div className="flex-1">
            <h3 className="font-semibold text-blue-600 hover:underline cursor-pointer text-sm mb-1">
              {vehicleInfo.brand} {vehicleInfo.model} {vehicleInfo.year}
            </h3>
            
            <div 
              className="text-xs text-gray-600 line-clamp-2 mb-2"
              dangerouslySetInnerHTML={{ __html: getContentHtml() }}
            />
            
            <div className="flex items-center gap-4 text-xs text-gray-500">
              <span>[{new Date().getDate()}.{(new Date().getMonth() + 1).toString().padStart(2, '0')}.{new Date().getFullYear()}]</span>
              <span>Praha</span>
            </div>
          </div>
          
          {/* Price */}
          <div className="text-right">
            <div className="font-bold text-green-600">{vehicleInfo.price}</div>
            <div className="text-xs text-gray-500">tel: 777 888 999</div>
          </div>
        </div>
      </div>
    </div>
  );

  // Auto.cz preview
  const renderAutoCzPreview = () => (
    <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg overflow-hidden shadow-sm max-w-4xl">
      {/* Auto.cz Header */}
      <div className="bg-red-600 text-white p-3">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-white rounded text-red-600 flex items-center justify-center font-bold">
            A
          </div>
          <span className="font-bold text-lg">Auto.cz</span>
        </div>
      </div>
      
             <div className="p-4">
         <div className="flex gap-4">
           {vehicleImages.length > 0 ? (
             <img
               src={vehicleImages[0]}
               alt="Vozidlo"
               className="w-48 h-36 object-cover rounded cursor-pointer hover:opacity-90 transition-opacity"
               onClick={() => onImageClick?.(vehicleImages[0])}
             />
           ) : (
             <div className="w-48 h-36 bg-gray-100 rounded flex items-center justify-center">
               <div className="text-center p-4">
                 <Car className="w-10 h-10 text-gray-400 mx-auto mb-1" />
                 <p className="text-xs text-gray-500">Auto foto</p>
               </div>
             </div>
           )}
          
          <div className="flex-1">
            <h2 className="text-lg font-bold text-gray-900 mb-2">
              {vehicleInfo.brand} {vehicleInfo.model} {vehicleInfo.year}
            </h2>
            
            <div className="text-lg font-bold text-green-600 mb-3">{vehicleInfo.price}</div>
            
            <div 
              className="prose prose-sm max-w-none text-gray-700 mb-4"
              dangerouslySetInnerHTML={{ __html: getContentHtml() }}
            />
            
            <Button className="bg-red-600 hover:bg-red-700">
              Kontaktovat inzerenta
            </Button>
          </div>
        </div>
      </div>
    </div>
  );

  // Instagram preview
  const renderInstagramPreview = () => (
    <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg overflow-hidden shadow-sm max-w-sm">
      {/* Instagram header */}
      <div className="p-3 flex items-center justify-between border-b">
        <div className="flex items-center gap-3">
          <Avatar className="w-8 h-8">
            <AvatarFallback className="bg-gradient-to-r from-purple-400 to-pink-400 text-white text-xs">
              U
            </AvatarFallback>
          </Avatar>
          <span className="font-semibold text-sm">uživatel_auto</span>
        </div>
        <button className="text-gray-500">⋯</button>
      </div>
      
             {/* Image */}
       {vehicleImages.length > 0 ? (
         <div className="aspect-square bg-gray-100 relative">
           <img
             src={vehicleImages[0]}
             alt="Vozidlo"
             className="w-full h-full object-cover cursor-pointer hover:opacity-95 transition-opacity"
             onClick={() => onImageClick?.(vehicleImages[0])}
           />
           {vehicleImages.length > 1 && (
             <div className="absolute top-2 right-2 bg-black/60 text-white text-xs px-1.5 py-0.5 rounded">
               1/{vehicleImages.length}
             </div>
           )}
         </div>
       ) : (
         <div className="aspect-square bg-gray-100 flex items-center justify-center">
           <Car className="w-16 h-16 text-gray-400" />
         </div>
       )}
      
      {/* Content */}
      <div className="p-3">
        <div className="flex justify-between mb-3">
          <div className="flex gap-4">
            <Heart className="w-6 h-6" />
            <MessageCircle className="w-6 h-6" />
            <Share className="w-6 h-6" />
          </div>
        </div>
        
        <div className="text-sm">
          <span className="font-semibold">uživatel_auto</span>{' '}
          <div 
            className="inline"
            dangerouslySetInnerHTML={{ __html: getContentHtml() }}
          />
        </div>
        
        <div className="text-xs text-gray-500 mt-2">
          2 hodiny
        </div>
      </div>
    </div>
  );

  // Choose preview based on platform
  const getPlatformPreview = () => {
    switch (platform) {
      case 'sauto.cz':
      case 'sauto':
        return renderSautoPreview();
      case 'tipcars.cz':
      case 'tipcars':
        return renderTipCarsPreview();
      case 'facebook marketplace':
      case 'facebook':
        return renderFacebookPreview();
      case 'bazoš.cz':
      case 'bazos':
        return renderBazosPreview();
      case 'auto.cz':
      case 'auto_cz':
        return renderAutoCzPreview();
      case 'instagram':
        return renderInstagramPreview();
      default:
        return renderSautoPreview();
    }
  };

  return (
    <div className="vehicle-platform-preview">
      {getPlatformPreview()}
    </div>
  );
};

export default VehiclePlatformPreview; 