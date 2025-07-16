import React, { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { 
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { supabase } from "@/integrations/supabase/client";
import { 
  Search, 
  Eye, 
  AlertTriangle, 
  TrendingUp, 
  Brain,
  Calendar,
  Filter,
  Download
} from "lucide-react";
import { format } from "date-fns";
import { cs } from "date-fns/locale";
import { toast } from "sonner";

interface AutomationAnalysis {
  id: string;
  job_description: string;
  risk_score: number;
  f_tech: number;
  h_human: number;
  p_physical: number;
  threatened_tasks: string[];
  resilient_tasks: string[];
  summary: string;
  agent_name: string | null;
  agent_slug: string | null;
  created_at: string;
}

const AutomationAnalysisListAdmin = () => {
  const [analyses, setAnalyses] = useState<AutomationAnalysis[]>([]);
  const [filteredAnalyses, setFilteredAnalyses] = useState<AutomationAnalysis[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedAnalysis, setSelectedAnalysis] = useState<AutomationAnalysis | null>(null);
  const [showDetailDialog, setShowDetailDialog] = useState(false);
  const [riskFilter, setRiskFilter] = useState<"all" | "low" | "medium" | "high">("all");
  const [sortBy, setSortBy] = useState<"newest" | "oldest" | "risk_asc" | "risk_desc">("newest");

  useEffect(() => {
    fetchAnalyses();
  }, []);

  useEffect(() => {
    filterAndSortAnalyses();
  }, [analyses, searchTerm, riskFilter, sortBy]);

  const fetchAnalyses = async () => {
    try {
      setIsLoading(true);
      const { data, error } = await supabase
        .from('automation_analysis')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setAnalyses(data || []);
    } catch (error) {
      console.error('Error fetching automation analyses:', error);
      toast.error("Chyba při načítání analýz");
    } finally {
      setIsLoading(false);
    }
  };

  const filterAndSortAnalyses = () => {
    let filtered = [...analyses];

    // Filtrace podle vyhledávání
    if (searchTerm) {
      filtered = filtered.filter(analysis => 
        analysis.job_description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        analysis.summary.toLowerCase().includes(searchTerm.toLowerCase()) ||
        analysis.agent_name?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Filtrace podle rizika
    if (riskFilter !== "all") {
      filtered = filtered.filter(analysis => {
        if (riskFilter === "low") return analysis.risk_score <= 30;
        if (riskFilter === "medium") return analysis.risk_score > 30 && analysis.risk_score <= 70;
        if (riskFilter === "high") return analysis.risk_score > 70;
        return true;
      });
    }

    // Řazení
    filtered.sort((a, b) => {
      switch (sortBy) {
        case "newest":
          return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
        case "oldest":
          return new Date(a.created_at).getTime() - new Date(b.created_at).getTime();
        case "risk_asc":
          return a.risk_score - b.risk_score;
        case "risk_desc":
          return b.risk_score - a.risk_score;
        default:
          return 0;
      }
    });

    setFilteredAnalyses(filtered);
  };

  const getRiskBadgeVariant = (riskScore: number) => {
    if (riskScore <= 30) return "default";
    if (riskScore <= 70) return "secondary";
    return "destructive";
  };

  const getRiskLabel = (riskScore: number) => {
    if (riskScore <= 30) return "Nízké riziko";
    if (riskScore <= 70) return "Střední riziko";
    return "Vysoké riziko";
  };

  const openDetailDialog = (analysis: AutomationAnalysis) => {
    setSelectedAnalysis(analysis);
    setShowDetailDialog(true);
  };

  const exportToCSV = () => {
    const headers = [
      "ID", "Datum", "Popis práce", "Risk Score", "Technická proveditelnost", 
      "Lidský faktor", "Fyzická náročnost", "Ohrožené úkoly", "Odolné úkoly", 
      "Shrnutí", "Doporučený agent"
    ];
    
    const csvData = filteredAnalyses.map(analysis => [
      analysis.id,
      format(new Date(analysis.created_at), "dd.MM.yyyy HH:mm", { locale: cs }),
      `"${analysis.job_description.replace(/"/g, '""')}"`,
      analysis.risk_score,
      Math.round(analysis.f_tech * 100),
      Math.round(analysis.h_human * 100),
      Math.round(analysis.p_physical * 100),
      `"${analysis.threatened_tasks.join('; ').replace(/"/g, '""')}"`,
      `"${analysis.resilient_tasks.join('; ').replace(/"/g, '""')}"`,
      `"${analysis.summary.replace(/"/g, '""')}"`,
      analysis.agent_name || ""
    ]);

    const csvContent = [headers, ...csvData]
      .map(row => row.join(","))
      .join("\n");

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement("a");
    const url = URL.createObjectURL(blob);
    link.setAttribute("href", url);
    link.setAttribute("download", `automation_analyses_${format(new Date(), "yyyy-MM-dd")}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    toast.success("CSV soubor byl exportován");
  };

  if (isLoading) {
    return (
      <Card>
        <CardContent className="flex items-center justify-center h-64">
          <div className="text-center">
            <div className="animate-spin h-8 w-8 border-b-2 border-purple-600 rounded-full mx-auto mb-4"></div>
            <p className="text-gray-500">Načítám analýzy...</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Brain className="h-5 w-5 text-purple-600" />
            AI Kalkulačka - Výsledky analýz ({analyses.length})
          </CardTitle>
        </CardHeader>
        <CardContent>
          {/* Filtry a vyhledávání */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input
                placeholder="Hledat v popisu práce..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            
            <select
              value={riskFilter}
              onChange={(e) => setRiskFilter(e.target.value as any)}
              className="px-3 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
            >
              <option value="all">Všechna rizika</option>
              <option value="low">Nízké riziko (≤30%)</option>
              <option value="medium">Střední riziko (31-70%)</option>
              <option value="high">Vysoké riziko (&gt;70%)</option>
            </select>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="px-3 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
            >
              <option value="newest">Nejnovější</option>
              <option value="oldest">Nejstarší</option>
              <option value="risk_desc">Nejvyšší riziko</option>
              <option value="risk_asc">Nejnižší riziko</option>
            </select>

            <Button 
              onClick={exportToCSV} 
              variant="outline"
              className="flex items-center gap-2"
              disabled={filteredAnalyses.length === 0}
            >
              <Download className="h-4 w-4" />
              Export CSV
            </Button>
          </div>

          {/* Statistiky */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-2">
                  <AlertTriangle className="h-4 w-4 text-red-500" />
                  <span className="text-sm font-medium">Vysoké riziko</span>
                </div>
                <div className="text-2xl font-bold">
                  {analyses.filter(a => a.risk_score > 70).length}
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-2">
                  <TrendingUp className="h-4 w-4 text-orange-500" />
                  <span className="text-sm font-medium">Střední riziko</span>
                </div>
                <div className="text-2xl font-bold">
                  {analyses.filter(a => a.risk_score > 30 && a.risk_score <= 70).length}
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-2">
                  <Brain className="h-4 w-4 text-green-500" />
                  <span className="text-sm font-medium">Nízké riziko</span>
                </div>
                <div className="text-2xl font-bold">
                  {analyses.filter(a => a.risk_score <= 30).length}
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-blue-500" />
                  <span className="text-sm font-medium">Dnes</span>
                </div>
                <div className="text-2xl font-bold">
                  {analyses.filter(a => {
                    const today = new Date();
                    today.setHours(0, 0, 0, 0);
                    return new Date(a.created_at) >= today;
                  }).length}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Tabulka výsledků */}
          <div className="border rounded-lg overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Datum</TableHead>
                  <TableHead>Popis práce</TableHead>
                  <TableHead>Risk Score</TableHead>
                  <TableHead>Faktory (T/H/P)</TableHead>
                  <TableHead>Doporučený agent</TableHead>
                  <TableHead className="text-right">Akce</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredAnalyses.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={6} className="text-center py-8">
                      <div className="text-gray-500">
                        <Filter className="h-8 w-8 mx-auto mb-2 opacity-50" />
                        {searchTerm || riskFilter !== "all" 
                          ? "Žádné analýzy nevyhovují filtrům" 
                          : "Zatím nejsou k dispozici žádné analýzy"
                        }
                      </div>
                    </TableCell>
                  </TableRow>
                ) : (
                  filteredAnalyses.map((analysis) => (
                    <TableRow key={analysis.id}>
                      <TableCell>
                        {format(new Date(analysis.created_at), "dd.MM.yyyy HH:mm", { locale: cs })}
                      </TableCell>
                      <TableCell>
                        <div className="max-w-xs">
                          <p className="truncate text-sm">
                            {analysis.job_description}
                          </p>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant={getRiskBadgeVariant(analysis.risk_score)}>
                          {analysis.risk_score}% - {getRiskLabel(analysis.risk_score)}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="text-xs space-y-1">
                          <div>T: {Math.round(analysis.f_tech * 100)}%</div>
                          <div>H: {Math.round(analysis.h_human * 100)}%</div>
                          <div>P: {Math.round(analysis.p_physical * 100)}%</div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <span className="text-sm">
                          {analysis.agent_name || "Není specifikován"}
                        </span>
                      </TableCell>
                      <TableCell className="text-right">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => openDetailDialog(analysis)}
                        >
                          <Eye className="h-4 w-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* Detail dialog */}
      <Dialog open={showDetailDialog} onOpenChange={setShowDetailDialog}>
        <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Detail analýzy</DialogTitle>
            <DialogDescription>
              Analýza vytvořena {selectedAnalysis && format(new Date(selectedAnalysis.created_at), "dd.MM.yyyy 'v' HH:mm", { locale: cs })}
            </DialogDescription>
          </DialogHeader>
          
          {selectedAnalysis && (
            <div className="space-y-6">
              {/* Risk Score */}
              <div className="text-center">
                <div className="text-4xl font-bold mb-2">
                  {selectedAnalysis.risk_score}%
                </div>
                <Badge variant={getRiskBadgeVariant(selectedAnalysis.risk_score)} className="text-base">
                  {getRiskLabel(selectedAnalysis.risk_score)}
                </Badge>
              </div>

              {/* Popis práce */}
              <div>
                <h4 className="font-semibold mb-2">Popis práce:</h4>
                <Textarea 
                  value={selectedAnalysis.job_description} 
                  readOnly 
                  className="min-h-[100px]"
                />
              </div>

              {/* Faktory */}
              <div className="grid grid-cols-3 gap-4">
                <Card>
                  <CardContent className="p-4 text-center">
                    <h5 className="font-medium mb-2">Technická proveditelnost</h5>
                    <div className="text-2xl font-bold text-blue-600">
                      {Math.round(selectedAnalysis.f_tech * 100)}%
                    </div>
                  </CardContent>
                </Card>
                
                <Card>
                  <CardContent className="p-4 text-center">
                    <h5 className="font-medium mb-2">Lidský faktor</h5>
                    <div className="text-2xl font-bold text-green-600">
                      {Math.round(selectedAnalysis.h_human * 100)}%
                    </div>
                  </CardContent>
                </Card>
                
                <Card>
                  <CardContent className="p-4 text-center">
                    <h5 className="font-medium mb-2">Fyzická náročnost</h5>
                    <div className="text-2xl font-bold text-orange-600">
                      {Math.round(selectedAnalysis.p_physical * 100)}%
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Úkoly */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-semibold mb-2 text-red-600">🚨 Ohrožené úkoly:</h4>
                  <ul className="space-y-1 text-sm">
                    {selectedAnalysis.threatened_tasks.map((task, index) => (
                      <li key={index} className="flex items-start gap-2">
                        <span className="text-red-500 mt-1">•</span>
                        <span>{task}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div>
                  <h4 className="font-semibold mb-2 text-green-600">✅ Odolné úkoly:</h4>
                  <ul className="space-y-1 text-sm">
                    {selectedAnalysis.resilient_tasks.map((task, index) => (
                      <li key={index} className="flex items-start gap-2">
                        <span className="text-green-500 mt-1">•</span>
                        <span>{task}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Shrnutí */}
              <div>
                <h4 className="font-semibold mb-2">Shrnutí analýzy:</h4>
                <p className="text-sm bg-muted/50 p-3 rounded-lg">
                  {selectedAnalysis.summary}
                </p>
              </div>

              {/* Doporučený agent */}
              {selectedAnalysis.agent_name && (
                <div>
                  <h4 className="font-semibold mb-2">Doporučený AI agent:</h4>
                  <Card>
                    <CardContent className="p-4">
                      <div className="font-medium">{selectedAnalysis.agent_name}</div>
                      {selectedAnalysis.agent_slug && (
                        <div className="text-sm text-gray-500 mt-1">
                          Slug: {selectedAnalysis.agent_slug}
                        </div>
                      )}
                    </CardContent>
                  </Card>
                </div>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default AutomationAnalysisListAdmin; 