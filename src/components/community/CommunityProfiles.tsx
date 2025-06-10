import { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Edit, MapPin, Building, User, Plus } from "lucide-react";
import { toast } from "sonner";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";

const CommunityProfiles = () => {
  const [profiles, setProfiles] = useState<any[]>([]);
  const [currentUser, setCurrentUser] = useState<any>(null);
  const [userProfile, setUserProfile] = useState<any>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedProfile, setSelectedProfile] = useState<any>(null);
  const [isViewDialogOpen, setIsViewDialogOpen] = useState(false);
  
  // Form state
  const [name, setName] = useState("");
  const [bio, setBio] = useState("");
  const [company, setCompany] = useState("");
  const [location, setLocation] = useState("");
  const [specialization, setSpecialization] = useState("");

  useEffect(() => {
    // Mock data for now - will be connected to actual database later
    const mockProfiles = [
      {
        id: "1",
        name: "Jan Novák",
        bio: "AI Developer s 5 lety zkušeností v machine learningu a deep learningu. Zaměřuji se na NLP a computer vision projekty.",
        company: "TechCorp s.r.o.",
        location: "Praha",
        specialization: "AI Developer",
        created_at: new Date().toISOString()
      },
      {
        id: "2", 
        name: "Marie Svobodová",
        bio: "Product Manager se specializací na AI produkty. Pomáhám firmám implementovat AI řešení do jejich businessu.",
        company: "InnovateLab",
        location: "Brno",
        specialization: "Product Manager",
        created_at: new Date().toISOString()
      },
      {
        id: "3",
        name: "Tomáš Kraus",
        bio: "Data Scientist a ML Engineer. Vytvářím prediktivní modely a pracuji s big data analytics.",
        company: "DataForge",
        location: "Ostrava", 
        specialization: "Data Scientist",
        created_at: new Date().toISOString()
      }
    ];
    
    setProfiles(mockProfiles);
    
    // Set mock current user
    setCurrentUser({ id: "user123", email: "user@example.com" });
  }, []);

  const handleSaveProfile = async () => {
    if (!currentUser) return;
    
    setIsLoading(true);
    
    const profileData = {
      id: userProfile?.id || Date.now().toString(),
      user_id: currentUser.id,
      name: name.trim(),
      bio: bio.trim() || null,
      company: company.trim() || null,
      location: location.trim() || null,
      specialization: specialization.trim() || null,
      created_at: new Date().toISOString()
    };

    try {
      if (userProfile) {
        // Update existing profile
        setUserProfile(profileData);
        setProfiles(prev => prev.map(p => p.id === userProfile.id ? profileData : p));
        toast.success("Profil byl úspěšně aktualizován");
      } else {
        // Create new profile
        setUserProfile(profileData);
        setProfiles(prev => [profileData, ...prev]);
        toast.success("Profil byl úspěšně vytvořen");
      }
      
      setIsDialogOpen(false);
    } catch (error) {
      console.error("Error saving profile:", error);
      toast.error("Nepodařilo se uložit profil");
    } finally {
      setIsLoading(false);
    }
  };

  const openEditDialog = () => {
    setIsDialogOpen(true);
  };

  const openProfileView = (profile: any) => {
    setSelectedProfile(profile);
    setIsViewDialogOpen(true);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-xl font-bold text-gray-900">Představte se</h3>
          <p className="text-gray-600">Poznejte ostatní členy komunity a představte se sami</p>
        </div>
        {currentUser && (
          <Button onClick={openEditDialog} className="bg-gradient-to-r from-blue-500 to-purple-600 text-white">
            {userProfile ? <Edit className="h-4 w-4 mr-2" /> : <Plus className="h-4 w-4 mr-2" />}
            {userProfile ? "Upravit profil" : "Přidat profil"}
          </Button>
        )}
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {profiles.map((profile) => (
          <Card 
            key={profile.id} 
            className="hover:shadow-md transition-shadow cursor-pointer border-2 hover:border-blue-200"
            onClick={() => openProfileView(profile)}
          >
            <CardContent className="pt-6">
              <div className="flex items-center gap-3 mb-4">
                <Avatar className="h-12 w-12">
                  <AvatarFallback className="bg-gradient-to-r from-blue-500 to-purple-600 text-white font-bold">
                    {profile.name.charAt(0).toUpperCase()}
                  </AvatarFallback>
                  <AvatarImage src={`https://api.dicebear.com/7.x/personas/svg?seed=${profile.name}`} />
                </Avatar>
                <div className="flex-1">
                  <h4 className="font-semibold text-gray-900">{profile.name}</h4>
                  {profile.specialization && (
                    <Badge variant="secondary" className="text-xs">
                      {profile.specialization}
                    </Badge>
                  )}
                </div>
              </div>
              
              {profile.bio && (
                <p className="text-sm text-gray-600 mb-3 line-clamp-3">{profile.bio}</p>
              )}
              
              <div className="space-y-1">
                {profile.company && (
                  <div className="flex items-center gap-2 text-xs text-gray-500">
                    <Building className="h-3 w-3" />
                    <span>{profile.company}</span>
                  </div>
                )}
                {profile.location && (
                  <div className="flex items-center gap-2 text-xs text-gray-500">
                    <MapPin className="h-3 w-3" />
                    <span>{profile.location}</span>
                  </div>
                )}
              </div>
              
              <div className="mt-3 text-xs text-blue-600 hover:text-blue-800 transition-colors">
                Klikněte pro více informací →
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {profiles.length === 0 && (
        <div className="text-center py-8">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <User className="h-8 w-8 text-gray-400" />
          </div>
          <h4 className="text-lg font-semibold text-gray-900 mb-2">Zatím zde nejsou žádné profily</h4>
          <p className="text-gray-600 mb-4">Buďte první, kdo se představí komunitě!</p>
          {currentUser && (
            <Button onClick={openEditDialog} className="bg-gradient-to-r from-blue-500 to-purple-600 text-white">
              <Plus className="h-4 w-4 mr-2" />
              Vytvořit profil
            </Button>
          )}
        </div>
      )}

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>{userProfile ? "Upravit profil" : "Vytvořit profil"}</DialogTitle>
          </DialogHeader>
          
          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium text-gray-700 mb-1 block">Jméno *</label>
              <Input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Vaše jméno"
                required
              />
            </div>
            
            <div>
              <label className="text-sm font-medium text-gray-700 mb-1 block">O sobě</label>
              <Textarea
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                placeholder="Napište něco o sobě, vašich zkušenostech s AI, zájmech..."
                className="min-h-[80px]"
              />
            </div>
            
            <div>
              <label className="text-sm font-medium text-gray-700 mb-1 block">Specializace</label>
              <Input
                value={specialization}
                onChange={(e) => setSpecialization(e.target.value)}
                placeholder="AI Developer, Data Scientist, Product Manager..."
              />
            </div>
            
            <div>
              <label className="text-sm font-medium text-gray-700 mb-1 block">Společnost</label>
              <Input
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                placeholder="Název společnosti"
              />
            </div>
            
            <div>
              <label className="text-sm font-medium text-gray-700 mb-1 block">Lokace</label>
              <Input
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="Praha, Brno, Bratislava..."
              />
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
              Zrušit
            </Button>
            <Button 
              onClick={handleSaveProfile} 
              disabled={!name.trim() || isLoading}
              className="bg-gradient-to-r from-blue-500 to-purple-600 text-white"
            >
              {isLoading ? "Ukládám..." : "Uložit"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Dialog pro zobrazení detailů profilu */}
      <Dialog open={isViewDialogOpen} onOpenChange={setIsViewDialogOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Detail profilu</DialogTitle>
          </DialogHeader>
          
          {selectedProfile && (
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <Avatar className="h-16 w-16">
                  <AvatarFallback className="bg-gradient-to-r from-blue-500 to-purple-600 text-white font-bold text-xl">
                    {selectedProfile.name.charAt(0).toUpperCase()}
                  </AvatarFallback>
                  <AvatarImage src={`https://api.dicebear.com/7.x/personas/svg?seed=${selectedProfile.name}`} />
                </Avatar>
                <div>
                  <h3 className="text-xl font-bold text-gray-900">{selectedProfile.name}</h3>
                  {selectedProfile.specialization && (
                    <Badge variant="secondary" className="text-sm">
                      {selectedProfile.specialization}
                    </Badge>
                  )}
                </div>
              </div>
              
              {selectedProfile.bio && (
                <div>
                  <label className="text-sm font-medium text-gray-700 block mb-1">O sobě</label>
                  <p className="text-gray-700 text-sm leading-relaxed">{selectedProfile.bio}</p>
                </div>
              )}
              
              {selectedProfile.company && (
                <div>
                  <label className="text-sm font-medium text-gray-700 block mb-1">Společnost</label>
                  <div className="flex items-center gap-2 text-gray-700">
                    <Building className="h-4 w-4" />
                    <span>{selectedProfile.company}</span>
                  </div>
                </div>
              )}
              
              {selectedProfile.location && (
                <div>
                  <label className="text-sm font-medium text-gray-700 block mb-1">Lokace</label>
                  <div className="flex items-center gap-2 text-gray-700">
                    <MapPin className="h-4 w-4" />
                    <span>{selectedProfile.location}</span>
                  </div>
                </div>
              )}
              
              <div className="pt-3 border-t border-gray-200">
                <p className="text-xs text-gray-500">
                  Člen od {new Date(selectedProfile.created_at).toLocaleDateString('cs-CZ')}
                </p>
              </div>
            </div>
          )}

          <DialogFooter>
            <Button variant="outline" onClick={() => setIsViewDialogOpen(false)}>
              Zavřít
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default CommunityProfiles; 