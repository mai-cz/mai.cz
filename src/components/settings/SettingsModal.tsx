import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { 
  User, 
  Shield, 
  CreditCard, 
  FileText, 
  Users, 
  Eye, 
  EyeOff,
  Crown,
  Coins,
  Receipt,
  UserPlus,
  Settings
} from "lucide-react";
import { useAuth } from "@/hooks/use-auth";
import { useSubscription } from "@/hooks/useSubscription";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";

interface SettingsModalProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
}

export const SettingsModal = ({ isOpen, onOpenChange }: SettingsModalProps) => {
  const { user } = useAuth();
  const { subscription, getCurrentPlan, createStripeCheckout, isLoading: subscriptionLoading } = useSubscription();
  const { toast } = useToast();

  // Mock data for credits (zatím není implementováno)
  const mockCredits = {
    balance: 250000, // 2500 Kč
    user_id: "mock-user",
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  };

  const mockTransactions = [
    {
      id: "1",
      amount: 50000,
      type: "purchase" as const,
      description: "Nabití kreditů - 500 Kč",
      status: "completed" as const,
      created_at: new Date(Date.now() - 86400000).toISOString()
    }
  ];

  const currentPlan = getCurrentPlan();

  // User profile state
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [company, setCompany] = useState("");

  // Password state
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPasswords, setShowPasswords] = useState(false);

  // Team invitation state
  const [inviteEmail, setInviteEmail] = useState("");

  // Loading states
  const [isUpdatingProfile, setIsUpdatingProfile] = useState(false);
  const [isUpdatingPassword, setIsUpdatingPassword] = useState(false);
  const [isSendingInvite, setIsSendingInvite] = useState(false);

  useEffect(() => {
    if (user) {
      setFirstName(user.user_metadata?.first_name || "");
      setLastName(user.user_metadata?.last_name || "");
      setEmail(user.email || "");
      setPhone(user.user_metadata?.phone || "");
      setCompany(user.user_metadata?.company || "");
    }
  }, [user]);

  const handleUpdateProfile = async () => {
    if (!user) return;

    setIsUpdatingProfile(true);
    try {
      const { error } = await supabase.auth.updateUser({
        data: {
          first_name: firstName,
          last_name: lastName,
          phone: phone,
          company: company
        }
      });

      if (error) throw error;

      toast({
        title: "Profil aktualizován",
        description: "Vaše údaje byly úspěšně aktualizovány."
      });
    } catch (error: any) {
      toast({
        title: "Chyba",
        description: error.message || "Nepodařilo se aktualizovat profil.",
        variant: "destructive"
      });
    } finally {
      setIsUpdatingProfile(false);
    }
  };

  const handleUpdatePassword = async () => {
    if (newPassword !== confirmPassword) {
      toast({
        title: "Chyba",
        description: "Hesla se neshodují.",
        variant: "destructive"
      });
      return;
    }

    if (newPassword.length < 6) {
      toast({
        title: "Chyba",
        description: "Heslo musí mít alespoň 6 znaků.",
        variant: "destructive"
      });
      return;
    }

    setIsUpdatingPassword(true);
    try {
      // Use Supabase auth to update password
      const { error } = await supabase.auth.updateUser({
        password: newPassword
      });

      if (error) throw error;

      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");

      toast({
        title: "Heslo změněno",
        description: "Vaše heslo bylo úspěšně změněno."
      });
    } catch (error: any) {
      toast({
        title: "Chyba",
        description: error.message || "Nepodařilo se změnit heslo.",
        variant: "destructive"
      });
    } finally {
      setIsUpdatingPassword(false);
    }
  };

  const handleSendInvite = async () => {
    if (!inviteEmail) {
      toast({
        title: "Chyba",
        description: "Zadejte e-mailovou adresu.",
        variant: "destructive"
      });
      return;
    }

    // Validace emailu
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(inviteEmail)) {
      toast({
        title: "Chyba",
        description: "Zadejte platnou e-mailovou adresu.",
        variant: "destructive"
      });
      return;
    }

    setIsSendingInvite(true);
    try {
      const { data, error } = await supabase.functions.invoke('send-team-invitation', {
        body: {
          email: inviteEmail,
          message: "Přidejte se k našemu týmu na platformě MAI.cz!"
        }
      });

      if (error) {
        throw error;
      }

      toast({
        title: "Pozvánka odeslána",
        description: `Pozvánka byla úspěšně odeslána na ${inviteEmail}.`
      });
      setInviteEmail("");
    } catch (error: any) {
      console.error('Team invitation error:', error);
      toast({
        title: "Chyba",
        description: error.message || "Nepodařilo se odeslat pozvánku.",
        variant: "destructive"
      });
    } finally {
      setIsSendingInvite(false);
    }
  };

  const handleMockPurchase = () => {
    toast({
      title: "Platební funkcionalita nedostupná",
      description: "Pracujeme na nové implementaci plateb.",
      variant: "default"
    });
  };

  const handleUpgrade = async () => {
    if (subscription?.plan_id === 'pro') {
      toast({
        title: "Již máte nejvyšší plán",
        description: "Pro firemní řešení nás kontaktujte.",
        variant: "default"
      });
      return;
    }

    // Přesměruj na předplatné stránku
    onOpenChange(false);
    window.location.href = '/dashboard/predplatne';
  };

  const getUserInitials = () => {
    if (!user) return "U";
    const first = user.user_metadata?.first_name || "";
    const last = user.user_metadata?.last_name || "";
    if (first && last) return (first[0] + last[0]).toUpperCase();
    if (first) return first[0].toUpperCase();
    if (user.email) return user.email[0].toUpperCase();
    return "U";
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="w-[95vw] max-w-4xl h-auto max-h-[85vh] flex flex-col overflow-hidden">
        <DialogHeader className="flex-shrink-0">
          <DialogTitle className="flex items-center gap-2 text-xl">
            <Settings className="h-6 w-6 text-stone-600 dark:text-stone-300" />
            Nastavení účtu
          </DialogTitle>
        </DialogHeader>

        <div className="flex-1 overflow-hidden">
          <Tabs defaultValue="profile" className="h-full flex flex-col">
            <TabsList className="flex-shrink-0 grid w-full grid-cols-6 bg-stone-100/60 dark:bg-stone-800/50">
              <TabsTrigger value="profile" className="flex items-center gap-1 text-xs sm:text-sm">
                <User className="h-4 w-4" />
                <span className="hidden sm:inline">Můj profil</span>
              </TabsTrigger>
              <TabsTrigger value="security" className="flex items-center gap-1 text-xs sm:text-sm">
                <Shield className="h-4 w-4" />
                <span className="hidden sm:inline">Bezpečnost</span>
              </TabsTrigger>
              <TabsTrigger value="credits" className="flex items-center gap-1 text-xs sm:text-sm">
                <Coins className="h-4 w-4" />
                <span className="hidden sm:inline">Kredit</span>
              </TabsTrigger>
              <TabsTrigger value="subscription" className="flex items-center gap-1 text-xs sm:text-sm">
                <Crown className="h-4 w-4" />
                <span className="hidden sm:inline">Předplatné</span>
              </TabsTrigger>
              <TabsTrigger value="billing" className="flex items-center gap-1 text-xs sm:text-sm">
                <Receipt className="h-4 w-4" />
                <span className="hidden sm:inline">Faktury</span>
              </TabsTrigger>
              <TabsTrigger value="team" className="flex items-center gap-1 text-xs sm:text-sm">
                <Users className="h-4 w-4" />
                <span className="hidden sm:inline">Tým</span>
              </TabsTrigger>
            </TabsList>

            <div className="flex-1 overflow-y-auto mt-4">
              {/* Můj profil */}
              <TabsContent value="profile" className="h-full space-y-6 data-[state=active]:flex data-[state=active]:flex-col">
                <Card className="border-stone-200/50 dark:border-stone-700">
                  <CardHeader className="bg-stone-50/30 dark:bg-stone-800/30">
                    <CardTitle className="text-stone-700 dark:text-stone-200">Osobní údaje</CardTitle>
                    <CardDescription>
                      Upravte své osobní informace a kontaktní údaje.
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6 p-6">
                    <div className="flex items-center gap-4">
                      <Avatar className="h-20 w-20 border-2 border-stone-200 dark:border-stone-600">
                        <AvatarImage src={user?.user_metadata?.avatar_url} />
                        <AvatarFallback className="text-lg bg-stone-100 text-stone-600 dark:bg-stone-700 dark:text-stone-300">{getUserInitials()}</AvatarFallback>
                      </Avatar>
                      <div>
                        <h3 className="font-medium text-gray-900">{firstName} {lastName}</h3>
                        <p className="text-sm text-muted-foreground">{email}</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="firstName">Jméno</Label>
                        <Input
                          id="firstName"
                          value={firstName}
                          onChange={(e) => setFirstName(e.target.value)}
                          placeholder="Vaše jméno"
                          className="focus-visible:ring-stone-400 dark:focus-visible:ring-stone-500"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="lastName">Příjmení</Label>
                        <Input
                          id="lastName"
                          value={lastName}
                          onChange={(e) => setLastName(e.target.value)}
                          placeholder="Vaše příjmení"
                          className="focus-visible:ring-stone-400 dark:focus-visible:ring-stone-500"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="email">E-mail</Label>
                      <Input
                        id="email"
                        type="email"
                        value={email}
                        disabled
                        placeholder="vas@email.com"
                        className="bg-gray-50 dark:bg-stone-800"
                      />
                      <p className="text-xs text-muted-foreground">
                        E-mail nelze změnit. Pro změnu kontaktujte podporu.
                      </p>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="phone">Telefon</Label>
                        <Input
                          id="phone"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="+420 123 456 789"
                          className="focus-visible:ring-stone-400 dark:focus-visible:ring-stone-500"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="company">Společnost</Label>
                        <Input
                          id="company"
                          value={company}
                          onChange={(e) => setCompany(e.target.value)}
                          placeholder="Název společnosti"
                          className="focus-visible:ring-stone-400 dark:focus-visible:ring-stone-500"
                        />
                      </div>
                    </div>

                    <Button 
                      onClick={handleUpdateProfile} 
                      disabled={isUpdatingProfile}
                      className="bg-stone-600 hover:bg-stone-700 dark:bg-stone-700 dark:hover:bg-stone-600"
                    >
                      {isUpdatingProfile ? "Ukládám..." : "Uložit změny"}
                    </Button>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Heslo a zabezpečení */}
              <TabsContent value="security" className="h-full space-y-6 data-[state=active]:flex data-[state=active]:flex-col">
                <Card className="border-stone-200/50 dark:border-stone-700">
                  <CardHeader className="bg-stone-50/30 dark:bg-stone-800/30">
                    <CardTitle className="text-stone-700 dark:text-stone-200 flex items-center gap-2">
                      <Shield className="h-5 w-5" />
                      Změna hesla
                    </CardTitle>
                    <CardDescription>
                      Aktualizujte své heslo pro zvýšení bezpečnosti účtu.
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4 p-6">
                    <div className="space-y-2">
                      <Label htmlFor="currentPassword">Současné heslo</Label>
                      <div className="relative">
                        <Input
                          id="currentPassword"
                          type={showPasswords ? "text" : "password"}
                          value={currentPassword}
                          onChange={(e) => setCurrentPassword(e.target.value)}
                          placeholder="Zadejte současné heslo"
                          className="focus-visible:ring-stone-400 dark:focus-visible:ring-stone-500"
                        />
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                          onClick={() => setShowPasswords(!showPasswords)}
                        >
                          {showPasswords ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                        </Button>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="newPassword">Nové heslo</Label>
                                              <Input
                          id="newPassword"
                          type={showPasswords ? "text" : "password"}
                          value={newPassword}
                          onChange={(e) => setNewPassword(e.target.value)}
                          placeholder="Zadejte nové heslo"
                          className="focus-visible:ring-stone-400 dark:focus-visible:ring-stone-500"
                        />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="confirmPassword">Potvrdit nové heslo</Label>
                                              <Input
                          id="confirmPassword"
                          type={showPasswords ? "text" : "password"}
                          value={confirmPassword}
                          onChange={(e) => setConfirmPassword(e.target.value)}
                          placeholder="Potvrďte nové heslo"
                          className="focus-visible:ring-stone-400 dark:focus-visible:ring-stone-500"
                        />
                    </div>

                    <Button 
                      onClick={handleUpdatePassword} 
                      disabled={isUpdatingPassword}
                      className="bg-stone-600 hover:bg-stone-700 dark:bg-stone-700 dark:hover:bg-stone-600"
                    >
                      {isUpdatingPassword ? "Měním heslo..." : "Změnit heslo"}
                    </Button>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Kredit */}
              <TabsContent value="credits" className="h-full space-y-6 data-[state=active]:flex data-[state=active]:flex-col">
                <Card className="border-stone-200/50 dark:border-stone-700">
                  <CardHeader className="bg-stone-50/30 dark:bg-stone-800/30">
                    <CardTitle className="flex items-center gap-2 text-stone-700 dark:text-stone-200">
                      <Coins className="h-5 w-5" />
                      Stav kreditů
                    </CardTitle>
                    <CardDescription>
                      Přehled vašich kreditů a možnosti nákupu.
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between p-6 bg-stone-50 border border-stone-200 rounded-lg dark:bg-stone-800/50 dark:border-stone-600">
                      <div>
                        <p className="text-sm text-stone-600 font-medium dark:text-stone-300">Dostupné kredity</p>
                        <p className="text-3xl font-bold text-stone-800 dark:text-stone-200">
                          {mockCredits ? (mockCredits.balance / 100).toFixed(0) + " Kč" : "0 Kč"}
                        </p>
                      </div>
                      <Button 
                        variant="outline" 
                        className="border-stone-300 text-stone-600 hover:bg-stone-100 dark:border-stone-600 dark:text-stone-300 dark:hover:bg-stone-700/20"
                        onClick={handleMockPurchase}
                      >
                        <CreditCard className="mr-2 h-4 w-4" />
                        Koupit kredity
                      </Button>
                    </div>

                    <Separator className="my-6" />

                    <div>
                      <h3 className="font-medium mb-4 text-gray-900 dark:text-stone-200">Historie kreditů</h3>
                      {mockTransactions.length > 0 ? (
                        <div className="space-y-3">
                          {mockTransactions.map((transaction) => (
                            <div key={transaction.id} className="flex justify-between items-center py-3 px-4 bg-stone-50 dark:bg-stone-800/50 rounded-lg border border-stone-200 dark:border-stone-700">
                              <div>
                                <p className="font-medium text-sm text-stone-900 dark:text-stone-200">{transaction.type || 'Transakce'}</p>
                                <p className="text-xs text-stone-500 dark:text-stone-400">
                                  {new Date(transaction.created_at).toLocaleDateString('cs-CZ', { 
                                    day: '2-digit', 
                                    month: '2-digit', 
                                    year: 'numeric',
                                    hour: '2-digit',
                                    minute: '2-digit'
                                  })}
                                </p>
                              </div>
                              <p className={`font-semibold ${transaction.amount > 0 ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
                                {transaction.amount > 0 ? '+' : ''}{(transaction.amount / 100).toFixed(0)} Kč
                              </p>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <div className="text-center py-8 text-muted-foreground">
                          <Coins className="h-12 w-12 mx-auto mb-2 opacity-50" />
                          <p>Zatím nemáte žádnou historii kreditů</p>
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Předplatné */}
              <TabsContent value="subscription" className="h-full space-y-6 data-[state=active]:flex data-[state=active]:flex-col">
                <Card className="border-stone-200/50 dark:border-stone-700">
                  <CardHeader className="bg-stone-50/30 dark:bg-stone-800/30">
                    <CardTitle className="flex items-center gap-2 text-stone-700 dark:text-stone-200">
                      <Crown className="h-5 w-5" />
                      Předplatné
                    </CardTitle>
                    <CardDescription>
                      Spravujte své předplatné a proveďte upgrade.
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between p-6 bg-stone-50 border border-stone-200 rounded-lg dark:bg-stone-800/50 dark:border-stone-600">
                      <div>
                        <p className="text-sm text-stone-600 font-medium dark:text-stone-300">Aktuální plán</p>
                        <p className="text-2xl font-bold text-stone-800 dark:text-stone-200">
                          {subscriptionLoading ? "..." : currentPlan.name}
                        </p>
                        <p className="text-sm text-stone-600 dark:text-stone-300">
                          {subscription ? 
                            `${subscription.subscription_type === 'yearly' ? 'Roční' : 'Měsíční'} platba` : 
                            "Bez omezení času"
                          }
                        </p>
                      </div>
                      <Button 
                        className="bg-stone-600 hover:bg-stone-700 dark:bg-stone-700 dark:hover:bg-stone-600"
                        onClick={handleUpgrade}
                        disabled={subscriptionLoading}
                      >
                        <Crown className="mr-2 h-4 w-4" />
                        {subscription?.plan_id === 'pro' ? 'Kontakt' : 'Upgrade'}
                      </Button>
                    </div>

                    <Separator className="my-6" />

                    <div className="text-center py-8 text-muted-foreground">
                      <Crown className="h-12 w-12 mx-auto mb-2 opacity-50" />
                      <p>Dostupné plány budou zobrazeny brzy</p>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Faktury */}
              <TabsContent value="billing" className="h-full space-y-6 data-[state=active]:flex data-[state=active]:flex-col">
                <Card className="border-stone-200/50 dark:border-stone-700">
                  <CardHeader className="bg-stone-50/30 dark:bg-stone-800/30">
                    <CardTitle className="flex items-center gap-2 text-stone-700 dark:text-stone-200">
                      <Receipt className="h-5 w-5" />
                      Faktury a platby
                    </CardTitle>
                    <CardDescription>
                      Historie vašich plateb a faktur.
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="p-6">
                    <div className="text-center py-8 text-muted-foreground">
                      <Receipt className="h-12 w-12 mx-auto mb-2 opacity-50" />
                      <p>Zatím nemáte žádné faktury</p>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Tým */}
              <TabsContent value="team" className="h-full space-y-6 data-[state=active]:flex data-[state=active]:flex-col">
                <Card className="border-stone-200/50 dark:border-stone-700">
                  <CardHeader className="bg-stone-50/30 dark:bg-stone-800/30">
                    <CardTitle className="flex items-center gap-2 text-stone-700 dark:text-stone-200">
                      <Users className="h-5 w-5" />
                      Správa týmu
                    </CardTitle>
                    <CardDescription>
                      Pozvěte další členy do vašeho týmu a spravujte přístupy.
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6 p-6">
                    <div className="flex gap-4">
                      <Input
                        placeholder="E-mail nového člena týmu"
                        value={inviteEmail}
                        onChange={(e) => setInviteEmail(e.target.value)}
                        type="email"
                        className="focus-visible:ring-stone-400 dark:focus-visible:ring-stone-500"
                      />
                      <Button 
                        onClick={handleSendInvite} 
                        disabled={isSendingInvite}
                        className="bg-stone-600 hover:bg-stone-700 dark:bg-stone-700 dark:hover:bg-stone-600"
                      >
                        <UserPlus className="mr-2 h-4 w-4" />
                        {isSendingInvite ? "Odesílám..." : "Pozvat"}
                      </Button>
                    </div>

                    <Separator />

                    <div>
                      <h3 className="font-medium mb-4 text-gray-900 dark:text-stone-200">Členové týmu</h3>
                      <div className="space-y-3">
                                                  <div className="flex items-center justify-between p-4 border border-stone-200 rounded-lg bg-stone-50/30 dark:bg-stone-800/30 dark:border-stone-600">
                          <div className="flex items-center gap-3">
                                                          <Avatar className="border-2 border-stone-200 dark:border-stone-600">
                                <AvatarFallback className="bg-stone-100 text-stone-700 dark:bg-stone-700 dark:text-stone-300">{getUserInitials()}</AvatarFallback>
                            </Avatar>
                            <div>
                                                              <p className="font-medium text-gray-900 dark:text-stone-200">{firstName} {lastName}</p>
                              <p className="text-sm text-muted-foreground">{email}</p>
                            </div>
                          </div>
                                                      <Badge className="bg-stone-100 text-stone-700 border-stone-200 dark:bg-stone-700 dark:text-stone-300 dark:border-stone-600">Vlastník</Badge>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </div>
          </Tabs>
        </div>
      </DialogContent>
    </Dialog>
  );
}; 