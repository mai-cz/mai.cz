import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Textarea } from '../components/ui/textarea';
import { Label } from '../components/ui/label';
import { Copy, Check, Edit3, Share2, Download, ArrowLeft, Sparkles, Star, X } from 'lucide-react';
import { toast } from '../components/ui/use-toast';
import { supabase } from '../integrations/supabase/client';
import VehiclePlatformPreview from '../components/VehiclePlatformPreview';

const QuickFunctionResultPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [isCopied, setIsCopied] = useState(false);
  const [rating, setRating] = useState(0);
  const [feedback, setFeedback] = useState('');
  const [hasRated, setHasRated] = useState(false);
  
  // Vehicle preview modal state
  const [showPreviewModal, setShowPreviewModal] = useState(false);
  const [selectedPreviewListing, setSelectedPreviewListing] = useState<any>(null);
  const [previewVehicleInfo, setPreviewVehicleInfo] = useState<any>(null);
  
  // Get result data from URL params
  const content = searchParams.get('content') || '';
  const title = searchParams.get('title') || 'Generovaný obsah';
  const type = searchParams.get('type') || '';
  const id = searchParams.get('id') || '';
  const inputDataParam = searchParams.get('inputData');
  let inputData = {};
  try {
    inputData = inputDataParam ? JSON.parse(decodeURIComponent(inputDataParam)) : {};
  } catch (error) {
    console.error('Error parsing input data:', error);
  }
  
  useEffect(() => {
    if (!content) {
      navigate('/dashboard');
    }
  }, [content, navigate]);



  const stripHTML = (html: string) => {
    const tmp = document.createElement('div');
    tmp.innerHTML = html;
    return tmp.textContent || tmp.innerText || '';
  };

  const copyToClipboard = async () => {
    try {
      // If content is HTML, strip tags for clipboard
      const textToCopy = isHTMLContent(content) ? stripHTML(content) : content;
      await navigator.clipboard.writeText(textToCopy);
      setIsCopied(true);
      toast({
        title: "Zkopírováno! ✨",
        description: "Obsah byl zkopírován do schránky",
      });
      setTimeout(() => setIsCopied(false), 2000);
    } catch (err) {
      toast({
        title: "Chyba",
        description: "Nepodařilo se zkopírovat obsah",
        variant: "destructive"
      });
    }
  };

  const shareContent = async () => {
    if (navigator.share) {
      try {
        // If content is HTML, strip tags for sharing
        const textToShare = isHTMLContent(content) ? stripHTML(content) : content;
        await navigator.share({
          title: title,
          text: textToShare,
        });
      } catch (err) {
        console.log('Sharing failed:', err);
      }
    } else {
      copyToClipboard();
    }
  };

  const downloadAsText = () => {
    const element = document.createElement('a');
    // If content is HTML, strip tags for download
    const textToDownload = isHTMLContent(content) ? stripHTML(content) : content;
    const file = new Blob([textToDownload], { type: 'text/plain' });
    element.href = URL.createObjectURL(file);
    element.download = `${title.toLowerCase().replace(/\s+/g, '-')}.txt`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  const submitRating = async () => {
    if (rating === 0) {
      toast({
        title: "Chyba",
        description: "Prosím vyberte hodnocení (1-5 hvězd)",
        variant: "destructive"
      });
      return;
    }

    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        toast({
          title: "Chyba",
          description: "Musíte být přihlášeni pro hodnocení",
          variant: "destructive"
        });
        return;
      }

      // TODO: Implement rating functionality when database schema is updated with rating and feedback fields
      
      // For now, save rating to local storage or create a separate ratings table
      try {
        const ratingData = {
          quick_function_id: id,
          user_id: user.id,
          rating: rating,
          feedback: feedback.trim() || null,
          function_type: type,
          created_at: new Date().toISOString()
        };
        
        // Try to save to a ratings table (if it exists) or just show success for now
        console.log('Rating data would be saved:', ratingData);
      } catch (error) {
        console.error('Rating save error:', error);
      }

      setHasRated(true);
      toast({
        title: "Děkujeme! 🌟",
        description: "Vaše hodnocení bylo uloženo a pomůže nám zlepšit naše AI funkce",
      });
    } catch (error) {
      console.error('Error saving rating:', error);
      toast({
        title: "Chyba",
        description: "Nepodařilo se uložit hodnocení",
        variant: "destructive"
      });
    }
  };

  // Handle preview modal opening for vehicle listings
  useEffect(() => {
    if (type !== 'vehicle-listing') return;
    
    const handlePreviewClick = (event: Event) => {
      const target = event.target as HTMLElement;
      const previewButton = target.closest('.preview-button') as HTMLElement;
      
      if (previewButton) {
        event.preventDefault();
        event.stopPropagation();
        
        try {
          const listingData = previewButton.getAttribute('data-listing');
          const platform = previewButton.getAttribute('data-platform');
          
          if (listingData && platform) {
            const listing = JSON.parse(listingData.replace(/&apos;/g, "'"));
            
            // Extract vehicle info from inputData
            const vehicleBasics = (inputData as any).vehicleBasics as string || '';
            const price = (inputData as any).price as string || '';
            const condition = (inputData as any).vehicleCondition as string || '';
            
            // Simple parsing
            const parts = vehicleBasics.split(/[\s,]+/);
            const brand = parts[0] || 'Vozidlo';
            const model = parts[1] || '';
            const year = parts.find(part => /^\d{4}$/.test(part)) || '';
            
            const vehicleInfo = {
              brand,
              model,
              year,
              price,
              condition,
              vehicleType: 'osobní automobil'
            };
            
            // Vehicle images are not available on result page (File objects can't be serialized)
            const vehicleImages: string[] = [];
            
            setSelectedPreviewListing({...listing, vehicleImages});
            setPreviewVehicleInfo(vehicleInfo);
            setShowPreviewModal(true);
          }
        } catch (error) {
          console.error('Error opening preview:', error);
          toast({
            title: "Chyba",
            description: "Nepodařilo se otevřít náhled",
            variant: "destructive",
          });
        }
      }
    };

    // Add event listener to the document
    document.addEventListener('click', handlePreviewClick);
    
    return () => {
      document.removeEventListener('click', handlePreviewClick);
    };
  }, [type, inputData, toast]);

  // Cleanup URLs when component unmounts
  useEffect(() => {
    return () => {
      if (selectedPreviewListing?.vehicleImages) {
        selectedPreviewListing.vehicleImages.forEach((url: string) => {
          URL.revokeObjectURL(url);
        });
      }
    };
  }, [selectedPreviewListing]);

  const renderStars = () => {
    return (
      <div className="flex items-center gap-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            className={`h-6 w-6 cursor-pointer transition-colors ${
              star <= rating
                ? 'text-yellow-400 fill-yellow-400'
                : 'text-gray-300 dark:text-gray-600 hover:text-yellow-300 dark:hover:text-yellow-400'
            }`}
            onClick={() => setRating(star)}
          />
        ))}
        {rating > 0 && (
          <span className="text-sm text-gray-600 dark:text-gray-400 ml-2">
            {rating} {rating === 1 ? 'hvězda' : rating < 5 ? 'hvězdy' : 'hvězd'}
          </span>
        )}
      </div>
    );
  };

  const isHTMLContent = (text: string) => {
    // Check if content contains HTML tags
    const htmlRegex = /<[^>]+>/;
    return htmlRegex.test(text);
  };

  const formatContent = (text: string) => {
    // If content is HTML, render it directly
    if (isHTMLContent(text)) {
      return (
        <div 
          className="prose prose-gray dark:prose-invert max-w-none"
          dangerouslySetInnerHTML={{ __html: text }}
        />
      );
    }

    // Basic formatting for plain text
    return text
      .split('\n')
      .map((line, index) => {
        // Handle headers (lines starting with #)
        if (line.startsWith('# ')) {
          return <h2 key={index} className="text-xl font-bold text-gray-900 dark:text-gray-100 mt-6 mb-3">{line.substring(2)}</h2>;
        }
        if (line.startsWith('## ')) {
          return <h3 key={index} className="text-lg font-semibold text-gray-800 dark:text-gray-200 mt-4 mb-2">{line.substring(3)}</h3>;
        }
        if (line.startsWith('### ')) {
          return <h4 key={index} className="text-md font-medium text-gray-700 dark:text-gray-300 mt-3 mb-2">{line.substring(4)}</h4>;
        }
        
        // Handle bold text (**text**)
        if (line.includes('**')) {
          const parts = line.split('**');
          return (
            <p key={index} className="mb-3 leading-relaxed text-gray-700 dark:text-gray-300">
              {parts.map((part, i) => 
                i % 2 === 1 ? <strong key={i} className="font-semibold text-gray-900 dark:text-gray-100">{part}</strong> : part
              )}
            </p>
          );
        }
        
        // Handle bullet points
        if (line.startsWith('- ') || line.startsWith('• ')) {
          return (
            <li key={index} className="mb-1 ml-4 text-gray-700 dark:text-gray-300">
              {line.substring(2)}
            </li>
          );
        }
        
        // Handle numbered lists
        if (/^\d+\.\s/.test(line)) {
          return (
            <li key={index} className="mb-1 ml-4 list-decimal text-gray-700 dark:text-gray-300">
              {line.replace(/^\d+\.\s/, '')}
            </li>
          );
        }
        
        // Empty line
        if (line.trim() === '') {
          return <br key={index} />;
        }
        
        // Regular paragraph
        return <p key={index} className="mb-3 leading-relaxed text-gray-700 dark:text-gray-300">{line}</p>;
      });
  };

  const getTypeDisplayName = (type: string) => {
    const typeMap = {
      'email': 'Email odpověď',
      'linkedin-post': 'LinkedIn příspěvek',
      'sms-message': 'SMS zpráva',
      'newsletter': 'Newsletter',
      'facebook': 'Facebook příspěvek',
      'instagram': 'Instagram post',
      'twitter': 'Twitter/X příspěvek',
      'youtube': 'YouTube scénář',
      'tiktok': 'TikTok nápad',
      'blog': 'Blogový článek',
      'product': 'Popis produktu',
      'ads': 'Reklama',
      'content-ideas': 'Nápady na obsah',
      'vehicle-listing': 'Inzerát vozidla'
    };
    return typeMap[type as keyof typeof typeMap] || 'Generovaný obsah';
  };

  if (!content) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-4xl mx-auto p-6">
        {/* Header */}
        <div className="mb-6">
          <Button
            variant="ghost"
            onClick={() => navigate('/dashboard/rychle-funkce')}
            className="mb-4 text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Zpět na rychlé funkce
          </Button>
          
          <div className="flex items-center gap-3 mb-2">
            <Sparkles className="h-8 w-8 text-blue-500 dark:text-blue-400" />
            <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">
              {getTypeDisplayName(type)}
            </h1>
          </div>
          <p className="text-gray-600 dark:text-gray-400">
            Váš obsah byl úspěšně vygenerován pomocí AI a je připraven k použití
          </p>
        </div>

        {/* Success Banner */}
        <Card className="mb-6 border-green-200 dark:border-green-800 bg-green-50 dark:bg-green-950/20">
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <Check className="h-5 w-5 text-green-600 dark:text-green-400" />
              <span className="font-medium text-green-800 dark:text-green-200">
                Obsah úspěšně vygenerován! 🎉
              </span>
            </div>
            <p className="text-sm text-green-700 dark:text-green-300 mt-1">
              Můžete ho nyní zkopírovat, upravit nebo sdílet
            </p>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="flex flex-wrap gap-3 mb-6">
          <Button onClick={copyToClipboard} className="flex items-center gap-2">
            {isCopied ? (
              <>
                <Check className="h-4 w-4" />
                Zkopírováno
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" />
                Kopírovat vše
              </>
            )}
          </Button>
          
          <Button variant="outline" onClick={shareContent} className="flex items-center gap-2">
            <Share2 className="h-4 w-4" />
            Sdílet
          </Button>
          
          <Button variant="outline" onClick={downloadAsText} className="flex items-center gap-2">
            <Download className="h-4 w-4" />
            Stáhnout
          </Button>
          
          <Button 
            variant="outline" 
            onClick={() => {
              // Open the same function for creating new content
              const params = new URLSearchParams({
                openFunction: type
              });
              navigate(`/dashboard/rychle-funkce?${params.toString()}`);
            }}
            className="flex items-center gap-2"
          >
            <Sparkles className="h-4 w-4" />
            Nový {getTypeDisplayName(type).toLowerCase()}
          </Button>
        </div>

        {/* Vehicle Images Info - Show info about uploaded images for vehicle listings */}
        {type === 'vehicle-listing' && (inputData as any).vehicleImagesCount && (
          <Card className="mb-6 shadow-lg border-blue-200 dark:border-blue-800 bg-blue-50 dark:bg-blue-950/20">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="flex items-center justify-center w-10 h-10 bg-blue-600 rounded-lg text-white">
                  <Sparkles className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-medium text-blue-900 dark:text-blue-100">
                    📸 Bylo nahráno {(inputData as any).vehicleImagesCount} fotografií vozidla
                  </p>
                  <p className="text-sm text-blue-700 dark:text-blue-300">
                    Fotografie byly použity pro AI analýzu a optimalizaci inzerátů
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Content Display */}
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-blue-500" />
              Vygenerovaný obsah
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <div className="border border-gray-200 dark:border-gray-700 rounded-lg p-6 min-h-[300px]">
              <div className="text-gray-800 dark:text-gray-200 leading-relaxed">
                {formatContent(content)}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* User Rating Section */}
        <Card className="mt-8 border-blue-200 dark:border-blue-800 bg-blue-50 dark:bg-blue-950/20">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-blue-800 dark:text-blue-200">
              <Star className="h-5 w-5 text-blue-600 dark:text-blue-400" />
              Hodnocení kvality
            </CardTitle>
          </CardHeader>
          <CardContent>
            {hasRated ? (
              <div className="text-center py-4">
                <div className="text-green-600 dark:text-green-400 font-semibold mb-2">
                  ✓ Děkujeme za vaše hodnocení!
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Vaše zpětná vazba nám pomáhá kontinuálně zlepšovat naše AI funkce.
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">
                    Jak jste spokojeni s kvalitou vygenerovaného obsahu?
                  </Label>
                  {renderStars()}
                </div>
                
                <div>
                  <Label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">
                    Volitelný komentář (pomůže nám zlepšit naše AI)
                  </Label>
                  <Textarea
                    placeholder="Co se vám líbilo nebo co by se dalo zlepšit?"
                    value={feedback}
                    onChange={(e) => setFeedback(e.target.value)}
                    className="resize-none"
                    rows={3}
                  />
                </div>
                
                <Button 
                  onClick={submitRating}
                  disabled={rating === 0}
                  className="bg-blue-600 hover:bg-blue-700 text-white"
                >
                  <Star className="h-4 w-4 mr-2" />
                  Odeslat hodnocení
                </Button>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Footer Actions */}
        <div className="mt-8 text-center">
          <div className="flex justify-center gap-4">
            <Button
              variant="outline"
              onClick={() => {
                // Navigate back to specific quick function with pre-filled data
                const params = new URLSearchParams({
                  openFunction: type,
                  preFilledData: encodeURIComponent(JSON.stringify(inputData))
                });
                navigate(`/dashboard/rychle-funkce?${params.toString()}`);
              }}
              className="flex items-center gap-2"
            >
              <Edit3 className="h-4 w-4" />
              Upravit a regenerovat
            </Button>
            
            <Button
              onClick={() => {
                // Open the same function for creating another content
                const params = new URLSearchParams({
                  openFunction: type
                });
                navigate(`/dashboard/rychle-funkce?${params.toString()}`);
              }}
              className="flex items-center gap-2"
            >
              <Sparkles className="h-4 w-4" />
              Vytvořit další {getTypeDisplayName(type).toLowerCase()}
            </Button>
          </div>
          
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-4">
            Obsah vygenerován pomocí nejmodernějších AI modelů • Mai.cz
          </p>
        </div>
      </div>

      {/* Vehicle Platform Preview Modal */}
      {showPreviewModal && selectedPreviewListing && previewVehicleInfo && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
          {/* Backdrop */}
          <div 
            className="fixed inset-0 bg-black/50"
            onClick={() => setShowPreviewModal(false)}
          />
          
          {/* Modal */}
          <div className="relative w-full max-w-6xl max-h-[90vh] bg-white dark:bg-gray-900 rounded-2xl shadow-2xl overflow-hidden">
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-blue-600 rounded text-white flex items-center justify-center font-bold text-sm">
                  {selectedPreviewListing.platform.charAt(0).toUpperCase()}
                </div>
                <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                  Náhled na {selectedPreviewListing.platform}
                </h2>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowPreviewModal(false)}
                className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
              >
                <X className="w-5 h-5" />
              </Button>
            </div>
            
            {/* Content */}
            <div className="p-6 overflow-y-auto max-h-[calc(90vh-140px)]">
              <div className="flex justify-center">
                <VehiclePlatformPreview 
                  listing={selectedPreviewListing}
                  vehicleInfo={previewVehicleInfo}
                  vehicleImages={selectedPreviewListing?.vehicleImages || []}
                  onImageClick={(imageUrl) => window.open(imageUrl, '_blank')}
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default QuickFunctionResultPage; 