import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { 
  Coins, 
  Plus, 
  Search, 
  User, 
  Calendar,
  TrendingUp,
  Users
} from 'lucide-react';
import { useCredits } from '@/hooks/use-credits';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';

interface UserWithCredits {
  id: string;
  email: string;
  credits?: {
    balance: number;
    updated_at: string;
  };
}

export const CreditsManagement: React.FC = () => {
  const [users, setUsers] = useState<UserWithCredits[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedUserId, setSelectedUserId] = useState<string>('');
  const [creditAmount, setCreditAmount] = useState<number>(10);
  const [isAddingCredits, setIsAddingCredits] = useState(false);
  const [lastRefresh, setLastRefresh] = useState<Date | null>(null);
  
  const { addCredits, formatCreditsAsCurrency } = useCredits();
  const { toast } = useToast();

  // Načti seznam uživatelů s kreditovými zůstatky
  const fetchUsersWithCredits = async () => {
    try {
      setLoading(true);
      
      // Použij admin endpoint pro získání uživatelů
      const { data: adminUsers, error: adminError } = await supabase.functions.invoke('admin-users');
      if (adminError) throw adminError;

      // Získej kreditové zůstatky s aktuálními daty
      const { data: creditsData, error: creditsError } = await supabase
        .from('user_credits')
        .select('user_id, balance, updated_at')
        .order('updated_at', { ascending: false });

      if (creditsError) throw creditsError;

      // Spojuj data
      const usersWithCredits = adminUsers.users.map((user: any) => {
        const userCredits = creditsData?.find(c => c.user_id === user.id);
        return {
          id: user.id,
          email: user.email || 'Bez emailu',
          credits: userCredits ? {
            balance: userCredits.balance,
            updated_at: userCredits.updated_at
          } : undefined
        };
      });

      setUsers(usersWithCredits);
      setLastRefresh(new Date());
    } catch (error) {
      console.error('Error fetching users with credits:', error);
      toast({
        title: 'Chyba',
        description: 'Nepodařilo se načíst seznam uživatelů',
        variant: 'destructive'
      });
    } finally {
      setLoading(false);
    }
  };

  // Přidej kredity uživateli
  const handleAddCredits = async () => {
    if (!selectedUserId || creditAmount <= 0) {
      toast({
        title: 'Chyba',
        description: 'Vyberte uživatele a zadejte platnou částku',
        variant: 'destructive'
      });
      return;
    }

    setIsAddingCredits(true);
    try {
      const result = await addCredits(
        creditAmount,
        selectedUserId,
        `Manuální přidání administrátorem`
      );

      if (result.success) {
        toast({
          title: 'Úspěch',
          description: `Přidáno ${formatCreditsAsCurrency(creditAmount)} uživateli`,
        });
        
        // Ulož userId před resetem
        const userIdToUpdate = selectedUserId;
        const creditsToAdd = creditAmount;
        
        // Resetuj formulář
        setSelectedUserId('');
        setCreditAmount(10);
        
        // Aktualizuj lokálně data pro okamžitou odezvu
        setUsers(prevUsers => 
          prevUsers.map(user => {
            if (user.id === userIdToUpdate) {
              const currentBalance = user.credits?.balance || 0;
              return {
                ...user,
                credits: {
                  balance: currentBalance + creditsToAdd,
                  updated_at: new Date().toISOString()
                }
              };
            }
            return user;
          })
        );
        
        // Po krátké chvíli obnov data z databáze pro konzistenci
        setTimeout(async () => {
          await fetchUsersWithCredits();
        }, 1500);
      } else {
        throw new Error(result.error);
      }
    } catch (error) {
      console.error('Error adding credits:', error);
      toast({
        title: 'Chyba',
        description: 'Nepodařilo se přidat kredity',
        variant: 'destructive'
      });
    } finally {
      setIsAddingCredits(false);
    }
  };

  // Filtruj uživatele podle vyhledávání
  const filteredUsers = users.filter(user =>
    user.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Statistiky
  const totalUsers = users.length;
  const usersWithCredits = users.filter(u => u.credits && u.credits.balance > 0).length;
  const totalCreditsInSystem = users.reduce((sum, user) => {
    return sum + (user.credits?.balance || 0);
  }, 0);

  useEffect(() => {
    fetchUsersWithCredits();
  }, []);

  return (
    <div className="space-y-6">
      {/* Statistiky */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Celkem uživatelů</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalUsers}</div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">S aktivními kredity</CardTitle>
            <Coins className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{usersWithCredits}</div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Kredity v systému</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {formatCreditsAsCurrency(totalCreditsInSystem)}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Přidání kreditů */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Plus className="h-5 w-5" />
            Přidat kredity uživateli
          </CardTitle>
          <CardDescription>
            Manuální přidání kreditů konkrétnímu uživateli
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="user-select">Uživatel</Label>
              <select
                id="user-select"
                value={selectedUserId}
                onChange={(e) => setSelectedUserId(e.target.value)}
                className="w-full px-3 py-2 border border-input rounded-md bg-background text-sm"
              >
                <option value="">Vyberte uživatele...</option>
                {users.map(user => (
                  <option key={user.id} value={user.id}>
                    {user.email} {user.credits ? `(${formatCreditsAsCurrency(user.credits.balance)})` : '(bez kreditů)'}
                  </option>
                ))}
              </select>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="credit-amount">Počet kreditů</Label>
              <Input
                id="credit-amount"
                type="number"
                min="1"
                value={creditAmount}
                onChange={(e) => setCreditAmount(Number(e.target.value))}
                placeholder="10"
              />
              <p className="text-xs text-muted-foreground">
                = {formatCreditsAsCurrency(creditAmount)}
              </p>
            </div>
            
            <div className="space-y-2">
              <Label>&nbsp;</Label>
              <Button
                onClick={handleAddCredits}
                disabled={isAddingCredits || !selectedUserId}
                className="w-full"
              >
                {isAddingCredits ? (
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
                    Přidávání...
                  </div>
                ) : (
                  <div className="flex items-center gap-2">
                    <Plus className="h-4 w-4" />
                    Přidat kredity
                  </div>
                )}
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Seznam uživatelů */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <User className="h-5 w-5" />
                Správa uživatelských kreditů
              </CardTitle>
              <CardDescription>
                Přehled kreditových zůstatků všech uživatelů
                {lastRefresh && (
                  <span className="block text-xs text-muted-foreground mt-1">
                    Poslední obnovení: {lastRefresh.toLocaleTimeString('cs-CZ')}
                  </span>
                )}
              </CardDescription>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={fetchUsersWithCredits}
              disabled={loading}
            >
              {loading ? (
                <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
              ) : (
                <>
                  <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                  </svg>
                  Obnovit
                </>
              )}
            </Button>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Vyhledávání */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Vyhledat uživatele podle emailu..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>

          {/* Tabulka uživatelů */}
          {loading ? (
            <div className="flex items-center justify-center py-8">
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
                Načítání uživatelů...
              </div>
            </div>
          ) : (
            <div className="rounded-md border">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b bg-muted/50">
                      <th className="px-4 py-3 text-left text-sm font-medium">Email</th>
                      <th className="px-4 py-3 text-left text-sm font-medium">Zůstatek</th>
                      <th className="px-4 py-3 text-left text-sm font-medium">Poslední aktualizace</th>
                      <th className="px-4 py-3 text-left text-sm font-medium">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredUsers.map((user) => (
                      <tr key={user.id} className="border-b">
                        <td className="px-4 py-3 text-sm">{user.email}</td>
                        <td className="px-4 py-3 text-sm">
                          {user.credits ? (
                            <span className="font-medium">
                              {formatCreditsAsCurrency(user.credits.balance)}
                            </span>
                          ) : (
                            <span className="text-muted-foreground">Bez kreditů</span>
                          )}
                        </td>
                        <td className="px-4 py-3 text-sm text-muted-foreground">
                          {user.credits ? (
                            <div className="flex items-center gap-2">
                              <Calendar className="h-3 w-3" />
                              {new Date(user.credits.updated_at).toLocaleDateString('cs-CZ')}
                            </div>
                          ) : (
                            '-'
                          )}
                        </td>
                        <td className="px-4 py-3 text-sm">
                          {user.credits ? (
                            user.credits.balance > 5 ? (
                              <Badge variant="default">Aktivní</Badge>
                            ) : user.credits.balance > 0 ? (
                              <Badge variant="secondary">Nízký zůstatek</Badge>
                            ) : (
                              <Badge variant="outline">Prázdný</Badge>
                            )
                          ) : (
                            <Badge variant="outline">Neinicializováno</Badge>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              
              {filteredUsers.length === 0 && !loading && (
                <div className="text-center py-8 text-muted-foreground">
                  {searchTerm ? 'Žádní uživatelé nenalezeni' : 'Žádní uživatelé v systému'}
                </div>
              )}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}; 