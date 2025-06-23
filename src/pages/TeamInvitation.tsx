import { useState, useEffect } from "react";
import { useSearchParams, Navigate } from "react-router-dom";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/hooks/use-auth";
import { supabase } from "@/integrations/supabase/client";
import { 
  Users, 
  CheckCircle, 
  AlertCircle, 
  Timer,
  Mail,
  UserPlus
} from "lucide-react";

interface TeamInvitation {
  id: string;
  invited_by: string;
  email: string;
  status: string;
  expires_at: string;
  invited_at: string;
  message: string;
  inviter_name: string;
}

export const TeamInvitation = () => {
  const { user, signIn } = useAuth();
  const { toast } = useToast();
  const [searchParams] = useSearchParams();
  const [invitation, setInvitation] = useState<TeamInvitation | null>(null);
  const [loading, setLoading] = useState(true);
  const [accepting, setAccepting] = useState(false);
  const [loginData, setLoginData] = useState({ email: "", password: "" });
  const [showLogin, setShowLogin] = useState(false);

  const inviteEmail = searchParams.get("email");

  useEffect(() => {
    if (inviteEmail) {
      fetchInvitation();
    } else {
      setLoading(false);
    }
  }, [inviteEmail]);

  const fetchInvitation = async () => {
    if (!inviteEmail) return;

    try {
      // Získání pozvánky včetně jména pozívajícího
      const { data, error } = await supabase
        .from('team_invitations')
        .select(`
          *,
          invited_by_user:invited_by (
            user_metadata
          )
        `)
        .eq('email', inviteEmail)
        .eq('status', 'pending')
        .gte('expires_at', new Date().toISOString())
        .single();

      if (error) {
        if (error.code === 'PGRST116') {
          toast({
            title: "Pozvánka nenalezena",
            description: "Tato pozvánka neexistuje, byla již použita nebo vypršela.",
            variant: "destructive"
          });
        } else {
          throw error;
        }
        return;
      }

      // Sestavení jména pozívajícího
      const inviterData = data.invited_by_user as any;
      const inviterName = inviterData?.user_metadata?.first_name && inviterData?.user_metadata?.last_name
        ? `${inviterData.user_metadata.first_name} ${inviterData.user_metadata.last_name}`
        : inviteEmail;

      setInvitation({
        ...data,
        inviter_name: inviterName
      });

    } catch (error: any) {
      console.error('Error fetching invitation:', error);
      toast({
        title: "Chyba",
        description: "Nepodařilo se načíst pozvánku.",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  const handleAcceptInvitation = async () => {
    if (!invitation || !user) return;

    // Ověříme, že současný uživatel má stejný email jako pozvaný
    if (user.email !== invitation.email) {
      toast({
        title: "Neplatný uživatel",
        description: "Můžete přijmout pouze pozvánky určené pro váš email.",
        variant: "destructive"
      });
      return;
    }

    setAccepting(true);
    try {
      // Aktualizace statusu pozvánky
      const { error } = await supabase
        .from('team_invitations')
        .update({
          status: 'accepted',
          accepted_at: new Date().toISOString()
        })
        .eq('id', invitation.id);

      if (error) throw error;

      toast({
        title: "Pozvánka přijata",
        description: "Úspěšně jste se připojili k týmu!"
      });

      // Přesměrování na dashboard
      setTimeout(() => {
        window.location.href = '/dashboard';
      }, 2000);

    } catch (error: any) {
      console.error('Error accepting invitation:', error);
      toast({
        title: "Chyba",
        description: "Nepodařilo se přijmout pozvánku.",
        variant: "destructive"
      });
    } finally {
      setAccepting(false);
    }
  };

  const handleLogin = async () => {
    try {
      await signIn(loginData.email, loginData.password);
      toast({
        title: "Přihlášení úspěšné",
        description: "Nyní můžete přijmout pozvánku."
      });
    } catch (error: any) {
      toast({
        title: "Chyba přihlášení",
        description: error.message || "Nepodařilo se přihlásit.",
        variant: "destructive"
      });
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('cs-CZ', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'pending':
        return <Badge variant="outline" className="text-amber-600 border-amber-200"><Timer className="h-3 w-3 mr-1" />Čeká na přijetí</Badge>;
      case 'accepted':
        return <Badge variant="outline" className="text-green-600 border-green-200"><CheckCircle className="h-3 w-3 mr-1" />Přijato</Badge>;
      case 'expired':
        return <Badge variant="outline" className="text-red-600 border-red-200"><AlertCircle className="h-3 w-3 mr-1" />Vypršelo</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-stone-50 to-stone-100 dark:from-stone-900 dark:to-stone-800 flex items-center justify-center">
        <Card className="w-full max-w-md">
          <CardContent className="flex items-center justify-center p-8">
            <div className="text-center">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-stone-600 mx-auto mb-4"></div>
              <p className="text-stone-600 dark:text-stone-300">Načítám pozvánku...</p>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (!inviteEmail || !invitation) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-stone-50 to-stone-100 dark:from-stone-900 dark:to-stone-800 flex items-center justify-center">
        <Card className="w-full max-w-md">
          <CardHeader className="text-center">
            <AlertCircle className="h-12 w-12 text-red-500 mx-auto mb-4" />
            <CardTitle>Pozvánka nenalezena</CardTitle>
            <CardDescription>
              Tato pozvánka neexistuje, byla již použita nebo vypršela.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button 
              onClick={() => window.location.href = '/'}
              className="w-full"
            >
              Zpět na hlavní stránku
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-stone-50 to-stone-100 dark:from-stone-900 dark:to-stone-800 flex items-center justify-center p-4">
      <Card className="w-full max-w-lg">
        <CardHeader className="text-center">
          <Users className="h-12 w-12 text-stone-600 dark:text-stone-300 mx-auto mb-4" />
          <CardTitle className="text-2xl">Pozvánka do týmu</CardTitle>
          <CardDescription>
            Byli jste pozváni ke spolupráci na platformě MAI.cz
          </CardDescription>
        </CardHeader>
        
        <CardContent className="space-y-6">
          {/* Informace o pozvánce */}
          <div className="bg-stone-50 dark:bg-stone-800 rounded-lg p-4 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-stone-700 dark:text-stone-300">Status:</span>
              {getStatusBadge(invitation.status)}
            </div>
            
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-stone-700 dark:text-stone-300">Pozval:</span>
              <span className="text-sm text-stone-600 dark:text-stone-400">{invitation.inviter_name}</span>
            </div>
            
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-stone-700 dark:text-stone-300">Email:</span>
              <span className="text-sm text-stone-600 dark:text-stone-400 flex items-center">
                <Mail className="h-3 w-3 mr-1" />
                {invitation.email}
              </span>
            </div>
            
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-stone-700 dark:text-stone-300">Vyprší:</span>
              <span className="text-sm text-stone-600 dark:text-stone-400">{formatDate(invitation.expires_at)}</span>
            </div>
          </div>

          {/* Zpráva */}
          {invitation.message && (
            <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
              <h4 className="text-sm font-medium text-blue-900 dark:text-blue-100 mb-2">Zpráva od pozívajícího:</h4>
              <p className="text-sm text-blue-700 dark:text-blue-200">{invitation.message}</p>
            </div>
          )}

          {/* Akce */}
          {!user ? (
            <div className="space-y-4">
              <p className="text-sm text-stone-600 dark:text-stone-400 text-center">
                Pro přijetí pozvánky se musíte nejdříve přihlásit nebo zaregistrovat.
              </p>
              
              {!showLogin ? (
                <div className="space-y-2">
                  <Button 
                    onClick={() => window.location.href = `/auth?email=${encodeURIComponent(invitation.email)}&mode=signup`}
                    className="w-full"
                  >
                    <UserPlus className="h-4 w-4 mr-2" />
                    Zaregistrovat se
                  </Button>
                  <Button 
                    onClick={() => setShowLogin(true)}
                    variant="outline"
                    className="w-full"
                  >
                    Již mám účet - Přihlásit se
                  </Button>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      value={loginData.email}
                      onChange={(e) => setLoginData({...loginData, email: e.target.value})}
                      placeholder="váš@email.com"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="password">Heslo</Label>
                    <Input
                      id="password"
                      type="password"
                      value={loginData.password}
                      onChange={(e) => setLoginData({...loginData, password: e.target.value})}
                      placeholder="••••••••"
                    />
                  </div>
                  <div className="space-y-2">
                    <Button onClick={handleLogin} className="w-full">
                      Přihlásit se
                    </Button>
                    <Button 
                      onClick={() => setShowLogin(false)}
                      variant="outline"
                      className="w-full"
                    >
                      Zpět
                    </Button>
                  </div>
                </div>
              )}
            </div>
          ) : user.email === invitation.email ? (
            <div className="space-y-4">
              <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg p-4 text-center">
                <CheckCircle className="h-8 w-8 text-green-600 dark:text-green-400 mx-auto mb-2" />
                <p className="text-sm text-green-700 dark:text-green-300">
                  Jste přihlášeni jako {user.email}
                </p>
              </div>
              
              <Button 
                onClick={handleAcceptInvitation}
                disabled={accepting}
                className="w-full"
              >
                {accepting ? "Přijímám..." : "Přijmout pozvánku"}
              </Button>
            </div>
          ) : (
            <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4 text-center">
              <AlertCircle className="h-8 w-8 text-red-600 dark:text-red-400 mx-auto mb-2" />
              <p className="text-sm text-red-700 dark:text-red-300">
                Jste přihlášeni jako {user.email}, ale tato pozvánka je určena pro {invitation.email}.
              </p>
              <Button 
                onClick={() => window.location.href = '/auth?mode=logout'}
                variant="outline"
                className="mt-3"
              >
                Odhlásit se
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}; 