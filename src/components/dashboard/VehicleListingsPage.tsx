import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { toast } from '../ui/use-toast';
import { 
  Car, 
  Calendar, 
  Eye, 
  Edit, 
  Trash2, 
  Share2, 
  Copy, 
  ExternalLink,
  Plus,
  Filter,
  Search,
  MapPin,
  DollarSign
} from 'lucide-react';
import { 
  getUserVehicleListings,
  deleteVehicleListing,
  shareVehicleListing,
  VehicleListing 
} from '../../utils/vehicleListings';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../../integrations/supabase/client';

interface VehicleListingsPageProps {
  onCreateNew?: () => void;
}

const VehicleListingsPage: React.FC<VehicleListingsPageProps> = ({ onCreateNew }) => {
  const [listings, setListings] = useState<VehicleListing[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const navigate = useNavigate();

  // Load vehicle listings on component mount
  useEffect(() => {
    loadVehicleListings();
  }, []);

  const loadVehicleListings = async () => {
    setIsLoading(true);
    try {
      const userListings = await getUserVehicleListings();
      setListings(userListings);
    } catch (error) {
      console.error('Error loading vehicle listings:', error);
      toast({
        title: "Chyba",
        description: "Nepodařilo se načíst vaše inzeráty vozidel",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = async (listingId: string) => {
    if (!confirm('Opravdu chcete smazat tento inzerát vozidla? Tato akce je nevratná.')) {
      return;
    }

    try {
      await deleteVehicleListing(listingId);
      setListings(listings.filter(listing => listing.id !== listingId));
      toast({
        title: "Úspěch",
        description: "Inzerát vozidla byl smazán",
      });
    } catch (error) {
      console.error('Error deleting listing:', error);
      toast({
        title: "Chyba",
        description: "Nepodařilo se smazat inzerát",
        variant: "destructive",
      });
    }
  };

  const handleShare = async (listingId: string) => {
    try {
      const shareToken = await shareVehicleListing(listingId, true);
      const shareUrl = `${window.location.origin}/vehicle-listing/${shareToken}`;
      
      await navigator.clipboard.writeText(shareUrl);
      toast({
        title: "Odkaz zkopírován",
        description: "Odkaz pro sdílení byl zkopírován do schránky",
      });
    } catch (error) {
      console.error('Error sharing listing:', error);
      toast({
        title: "Chyba",
        description: "Nepodařilo se sdílet inzerát",
        variant: "destructive",
      });
    }
  };

  const handleEdit = (listing: VehicleListing) => {
    // Navigate to quick functions page with pre-filled data
    const params = new URLSearchParams({
      openFunction: 'vehicle-listing',
      preFilledData: encodeURIComponent(JSON.stringify({
        vehicleBasics: `${listing.vehicle_brand} ${listing.vehicle_model} ${listing.vehicle_year}`,
        price: listing.price,
        vehicleCondition: listing.condition,
        vehicleHighlights: listing.highlights?.join(', '),
        sellingReason: listing.selling_reason,
        urgency: listing.urgency,
        targetPlatforms: listing.target_platforms.reduce((acc, platform) => {
          acc[platform] = true;
          return acc;
        }, {} as Record<string, boolean>),
        listingId: listing.id
      }))
    });
    navigate(`/dashboard/rychle-funkce?${params.toString()}`);
  };

  const handleView = (listing: VehicleListing) => {
    if (listing.generated_content) {
      navigate(`/quick-function-result/${listing.id}?content=${encodeURIComponent(listing.generated_content)}&title=${encodeURIComponent('Inzerát vozidla')}&type=vehicle-listing&id=${listing.id}`);
    }
  };

  const filteredListings = listings.filter(listing => {
    const matchesSearch = 
      listing.vehicle_brand?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      listing.vehicle_model?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      listing.price.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === 'all' || listing.status === statusFilter;
    
    return matchesSearch && matchesStatus;
  });

  const getStatusBadge = (status: string) => {
    const statusConfig = {
      'draft': { label: 'Koncept', variant: 'secondary' as const },
      'generated': { label: 'Vygenerováno', variant: 'default' as const },
      'shared': { label: 'Sdíleno', variant: 'default' as const },
      'archived': { label: 'Archivováno', variant: 'outline' as const }
    };
    
    const config = statusConfig[status as keyof typeof statusConfig] || statusConfig.draft;
    return <Badge variant={config.variant}>{config.label}</Badge>;
  };

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(6)].map((_, i) => (
            <Card key={i} className="animate-pulse">
              <CardHeader>
                <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-3/4"></div>
                <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-1/2"></div>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded"></div>
                  <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-5/6"></div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-slate-100">
            Inzeráty vozidel
          </h1>
          <p className="text-slate-600 dark:text-slate-400">
            Spravujte své uložené inzeráty vozidel
          </p>
        </div>
        
        <Button onClick={onCreateNew} className="flex items-center gap-2">
          <Plus className="h-4 w-4" />
          Nový inzerát
        </Button>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-6">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <input
                  type="text"
                  placeholder="Hledat podle značky, modelu nebo ceny..."
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-slate-900 dark:text-slate-100"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              <Filter className="h-4 w-4 text-gray-400" />
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-slate-900 dark:text-slate-100"
              >
                <option value="all">Všechny stavy</option>
                <option value="draft">Koncepty</option>
                <option value="generated">Vygenerované</option>
                <option value="shared">Sdílené</option>
                <option value="archived">Archivované</option>
              </select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Listings Grid */}
      {filteredListings.length === 0 ? (
        <Card>
          <CardContent className="p-12 text-center">
            <Car className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100 mb-2">
              {searchTerm || statusFilter !== 'all' ? 'Žádné výsledky' : 'Žádné inzeráty vozidel'}
            </h3>
            <p className="text-slate-600 dark:text-slate-400 mb-4">
              {searchTerm || statusFilter !== 'all' 
                ? 'Zkuste upravit vyhledávání nebo filtry.'
                : 'Zatím nemáte žádné uložené inzeráty vozidel.'
              }
            </p>
            {!searchTerm && statusFilter === 'all' && (
              <Button onClick={onCreateNew} variant="outline">
                <Plus className="h-4 w-4 mr-2" />
                Vytvořit první inzerát
              </Button>
            )}
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredListings.map((listing) => (
            <Card key={listing.id} className="hover:shadow-lg transition-shadow duration-200">
              <CardHeader className="pb-4">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <CardTitle className="text-lg text-slate-900 dark:text-slate-100 mb-1">
                      {listing.vehicle_brand} {listing.vehicle_model}
                    </CardTitle>
                    <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
                      {listing.vehicle_year && (
                        <>
                          <Calendar className="h-3 w-3" />
                          <span>{listing.vehicle_year}</span>
                        </>
                      )}
                      <span>•</span>
                      <span>{listing.vehicle_type}</span>
                    </div>
                  </div>
                  {getStatusBadge(listing.status)}
                </div>
              </CardHeader>
              
              <CardContent className="space-y-4">
                {/* Price and Condition */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1 text-green-600 dark:text-green-400 font-semibold">
                    <DollarSign className="h-4 w-4" />
                    {listing.price}
                  </div>
                  <Badge variant="outline">{listing.condition}</Badge>
                </div>

                {/* Platform Count */}
                <div className="text-sm text-slate-600 dark:text-slate-400">
                  <MapPin className="h-3 w-3 inline mr-1" />
                  {listing.target_platforms.length} platform(y): {listing.target_platforms.join(', ')}
                </div>

                {/* Images Info */}
                {listing.images && listing.images.length > 0 && (
                  <div className="text-sm text-slate-600 dark:text-slate-400">
                    📸 {listing.images.length} fotografií
                  </div>
                )}

                {/* Highlights */}
                {listing.highlights && listing.highlights.length > 0 && (
                  <div className="flex flex-wrap gap-1">
                    {listing.highlights.slice(0, 2).map((highlight, index) => (
                      <Badge key={index} variant="secondary" className="text-xs">
                        {highlight}
                      </Badge>
                    ))}
                    {listing.highlights.length > 2 && (
                      <Badge variant="secondary" className="text-xs">
                        +{listing.highlights.length - 2}
                      </Badge>
                    )}
                  </div>
                )}

                {/* Created Date */}
                <div className="text-xs text-slate-500 dark:text-slate-500">
                  Vytvořeno: {new Date(listing.created_at).toLocaleDateString('cs-CZ')}
                </div>

                {/* Actions */}
                <div className="flex items-center justify-between pt-2 border-t border-gray-200 dark:border-gray-700">
                  <div className="flex items-center gap-2">
                    {listing.status === 'generated' && (
                      <Button 
                        size="sm" 
                        variant="outline"
                        onClick={() => handleView(listing)}
                      >
                        <Eye className="h-3 w-3 mr-1" />
                        Zobrazit
                      </Button>
                    )}
                    
                    <Button 
                      size="sm" 
                      variant="outline"
                      onClick={() => handleEdit(listing)}
                    >
                      <Edit className="h-3 w-3 mr-1" />
                      Upravit
                    </Button>
                  </div>

                  <div className="flex items-center gap-1">
                    {listing.status === 'generated' && (
                      <Button 
                        size="sm" 
                        variant="ghost"
                        onClick={() => handleShare(listing.id)}
                      >
                        <Share2 className="h-3 w-3" />
                      </Button>
                    )}
                    
                    <Button 
                      size="sm" 
                      variant="ghost"
                      onClick={() => handleDelete(listing.id)}
                      className="text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-900/20"
                    >
                      <Trash2 className="h-3 w-3" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};

export default VehicleListingsPage; 