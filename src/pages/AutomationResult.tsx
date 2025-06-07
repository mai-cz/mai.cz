import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { supabase } from "@/integrations/supabase/client";
import { Database } from "@/integrations/supabase/types";
import { 
  Brain, 
  AlertTriangle, 
  Shield, 
  TrendingUp, 
  ArrowLeft, 
  ExternalLink,
  Loader2,
  BarChart3,
  CheckCircle,
  XCircle,
  Target,
  Share2,
  Download,
  Twitter,
  Linkedin,
  Facebook
} from "lucide-react";
import { toast } from "sonner";
import Navbar from "@/components/Navbar";
import AutomationStats from "@/components/AutomationStats";
import { Helmet } from "react-helmet";

type AutomationAnalysis = Database['public']['Tables']['automation_analysis']['Row'];

const AutomationResult = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [analysis, setAnalysis] = useState<AutomationAnalysis | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isGeneratingImage, setIsGeneratingImage] = useState(false);

  useEffect(() => {
    const fetchAnalysis = async () => {
      if (!id) {
        toast.error("Neplatné ID analýzy");
        navigate("/nahradi-te");
        return;
      }

      try {
        const { data, error } = await supabase
          .from('automation_analysis')
          .select('*')
          .eq('id', id)
          .single();

        if (error) {
          throw error;
        }

        if (!data) {
          throw new Error('Analýza nebyla nalezena');
        }

        setAnalysis(data);
      } catch (error) {
        console.error('Error fetching analysis:', error);
        toast.error("Analýza nebyla nalezena");
        navigate("/nahradi-te");
      } finally {
        setIsLoading(false);
      }
    };

    fetchAnalysis();
  }, [id, navigate]);

  const getRiskColor = (score: number) => {
    if (score >= 70) return "text-red-600";
    if (score >= 40) return "text-orange-600";
    return "text-green-600";
  };

  const getRiskBadgeColor = (score: number) => {
    if (score >= 70) return "bg-red-50 text-red-700 border-red-200";
    if (score >= 40) return "bg-orange-50 text-orange-700 border-orange-200";
    return "bg-green-50 text-green-700 border-green-200";
  };

  const getRiskProgressColor = (score: number) => {
    if (score >= 70) return "bg-red-500";
    if (score >= 40) return "bg-orange-500";
    return "bg-green-500";
  };

  const getRiskLabel = (score: number) => {
    if (score >= 70) return "Vysoké riziko";
    if (score >= 40) return "Střední riziko";
    return "Nízké riziko";
  };

  const generateShareText = () => {
    if (!analysis) return "";
    const riskLabel = getRiskLabel(analysis.risk_score);
    return `Právě jsem analyzoval/a svou práci pomocí AI kalkulačky na MAI.cz! 🤖\n\nVýsledek: ${riskLabel} automatizace (${analysis.risk_score}%)\n\nZjisti, jak je ohrožená tvoje práce AI! 👇`;
  };

  const generateImageText = () => {
    if (!analysis) return "";
    return `${getRiskLabel(analysis.risk_score)}: ${analysis.risk_score}% riziko automatizace\n\nZjištěno pomocí MAI.cz AI kalkulačky`;
  };

  const shareOnTwitter = () => {
    const text = encodeURIComponent(generateShareText());
    const url = encodeURIComponent(window.location.href);
    window.open(`https://twitter.com/intent/tweet?text=${text}&url=${url}`, '_blank');
  };

  const shareOnLinkedIn = () => {
    const url = encodeURIComponent(window.location.href);
    window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${url}`, '_blank');
  };

  const shareOnFacebook = () => {
    const url = encodeURIComponent(window.location.href);
    window.open(`https://www.facebook.com/sharer/sharer.php?u=${url}`, '_blank');
  };

  const downloadResultImage = async () => {
    if (!analysis) return;
    
    setIsGeneratingImage(true);
    
    try {
      // Dynamically import html2canvas
      const html2canvas = (await import('html2canvas')).default;
      
      // Create a canvas with the result data
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      if (!ctx) throw new Error('Canvas context not available');

      // Set canvas size
      canvas.width = 800;
      canvas.height = 600;

      // Background gradient
      const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
      gradient.addColorStop(0, '#ffffff');
      gradient.addColorStop(1, '#f8fafc');
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Add subtle pattern
      ctx.fillStyle = '#f1f5f9';
      for (let i = 0; i < canvas.width; i += 40) {
        for (let j = 0; j < canvas.height; j += 40) {
          ctx.fillRect(i, j, 1, 1);
        }
      }

      // Main content background
      ctx.fillStyle = '#ffffff';
      ctx.shadowColor = 'rgba(0,0,0,0.1)';
      ctx.shadowBlur = 20;
      ctx.shadowOffsetY = 10;
      ctx.roundRect(50, 50, canvas.width - 100, canvas.height - 100, 20);
      ctx.fill();
      ctx.shadowColor = 'transparent';

      // Title
      ctx.fillStyle = '#1f2937';
      ctx.font = 'bold 32px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('Nahradí tě AI?', canvas.width / 2, 130);

      // Risk score circle
      const centerX = canvas.width / 2;
      const centerY = 250;
      const radius = 80;

      // Risk score background circle
      ctx.beginPath();
      ctx.arc(centerX, centerY, radius, 0, 2 * Math.PI);
      ctx.fillStyle = analysis.risk_score >= 70 ? '#fef2f2' : analysis.risk_score >= 40 ? '#fff7ed' : '#f0fdf4';
      ctx.fill();

      // Risk score border
      ctx.beginPath();
      ctx.arc(centerX, centerY, radius, 0, 2 * Math.PI);
      ctx.strokeStyle = analysis.risk_score >= 70 ? '#ef4444' : analysis.risk_score >= 40 ? '#f59e0b' : '#22c55e';
      ctx.lineWidth = 4;
      ctx.stroke();

      // Risk score text
      ctx.fillStyle = analysis.risk_score >= 70 ? '#dc2626' : analysis.risk_score >= 40 ? '#d97706' : '#16a34a';
      ctx.font = 'bold 42px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(`${analysis.risk_score}%`, centerX, centerY + 10);

      // Risk label
      ctx.fillStyle = '#4b5563';
      ctx.font = '20px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
      ctx.fillText(getRiskLabel(analysis.risk_score), centerX, centerY + 110);

      // Summary text (truncated)
      const summaryWords = analysis.summary.split(' ').slice(0, 15).join(' ') + '...';
      ctx.fillStyle = '#6b7280';
      ctx.font = '16px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
      
      // Word wrap for summary
      const words = summaryWords.split(' ');
      let line = '';
      let y = 400;
      const maxWidth = canvas.width - 140;
      
      for (let n = 0; n < words.length; n++) {
        const testLine = line + words[n] + ' ';
        const metrics = ctx.measureText(testLine);
        const testWidth = metrics.width;
        
        if (testWidth > maxWidth && n > 0) {
          ctx.fillText(line, centerX, y);
          line = words[n] + ' ';
          y += 24;
        } else {
          line = testLine;
        }
        
        if (y > 480) break; // Limit lines
      }
      ctx.fillText(line, centerX, y);

      // Footer
      ctx.fillStyle = '#9ca3af';
      ctx.font = '14px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
      ctx.fillText('Vytvořeno na MAI.cz', centerX, canvas.height - 80);

      // Convert to blob and download
      canvas.toBlob((blob) => {
        if (!blob) return;
        
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `mai-analiza-${analysis.risk_score}percent.png`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
        
        toast.success('Obrázek byl stažen!');
      }, 'image/png');
      
    } catch (error) {
      console.error('Error generating image:', error);
      toast.error('Chyba při generování obrázku');
    } finally {
      setIsGeneratingImage(false);
    }
  };

  if (isLoading) {
    return (
      <>
        <Helmet>
          <title>{analysis ? `${getRiskLabel(analysis.risk_score)} automatizace (${analysis.risk_score}%) | Výsledek analýzy - MAI.cz` : 'Výsledek AI analýzy - MAI.cz'}</title>
          <meta name="description" content={analysis ? `Vaše práce má ${analysis.risk_score}% riziko automatizace. ${analysis.summary.slice(0, 150)}...` : 'Podívejte se na výsledky vaší AI analýzy automatizace práce.'} />
          
          {/* Open Graph */}
          <meta property="og:title" content={analysis ? `${getRiskLabel(analysis.risk_score)} automatizace (${analysis.risk_score}%) | Výsledek analýzy` : 'Výsledek AI analýzy automatizace'} />
          <meta property="og:description" content={analysis ? `Vaše práce má ${analysis.risk_score}% riziko automatizace. Zjistěte, které úkoly jsou ohrožené a jak se připravit na budoucnost.` : 'Podívejte se na výsledky vaší AI analýzy automatizace práce.'} />
          <meta property="og:image" content={`${window.location.origin}/meta-img-nahradite.png`} />
          <meta property="og:url" content={window.location.href} />
          <meta property="og:type" content="article" />
          <meta property="og:site_name" content="MAI.cz" />
          
          {/* Twitter Card */}
          <meta name="twitter:card" content="summary_large_image" />
          <meta name="twitter:title" content={analysis ? `${getRiskLabel(analysis.risk_score)} automatizace (${analysis.risk_score}%)` : 'Výsledek AI analýzy automatizace'} />
          <meta name="twitter:description" content={analysis ? `Vaše práce má ${analysis.risk_score}% riziko automatizace. Zjistěte, které úkoly jsou ohrožené a jak se připravit na budoucnost.` : 'Podívejte se na výsledky vaší AI analýzy automatizace práce.'} />
          <meta name="twitter:image" content={`${window.location.origin}/meta-img-nahradite.png`} />
          
          {/* Additional meta tags */}
          <meta name="author" content="MAI.cz" />
          <meta name="robots" content="index, follow" />
          <link rel="canonical" href={window.location.href} />
        </Helmet>
        
        <Navbar />
        <div className="min-h-screen bg-white flex items-center justify-center">
          <div className="text-center">
            <Loader2 className="h-8 w-8 animate-spin mx-auto mb-4 text-purple-600" />
            <p className="text-gray-600">Načítám výsledky analýzy...</p>
          </div>
        </div>
      </>
    );
  }

  if (!analysis) {
    return null;
  }

  return (
    <>
      <Helmet>
        <title>{analysis ? `${getRiskLabel(analysis.risk_score)} automatizace (${analysis.risk_score}%) | Výsledek analýzy - MAI.cz` : 'Výsledek AI analýzy - MAI.cz'}</title>
        <meta name="description" content={analysis ? `Vaše práce má ${analysis.risk_score}% riziko automatizace. ${analysis.summary.slice(0, 150)}...` : 'Podívejte se na výsledky vaší AI analýzy automatizace práce.'} />
        
        {/* Open Graph */}
        <meta property="og:title" content={analysis ? `${getRiskLabel(analysis.risk_score)} automatizace (${analysis.risk_score}%) | Výsledek analýzy` : 'Výsledek AI analýzy automatizace'} />
        <meta property="og:description" content={analysis ? `Vaše práce má ${analysis.risk_score}% riziko automatizace. Zjistěte, které úkoly jsou ohrožené a jak se připravit na budoucnost.` : 'Podívejte se na výsledky vaší AI analýzy automatizace práce.'} />
        <meta property="og:image" content={`${window.location.origin}/meta-img-nahradite.png`} />
        <meta property="og:url" content={window.location.href} />
        <meta property="og:type" content="article" />
        <meta property="og:site_name" content="MAI.cz" />
        
        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={analysis ? `${getRiskLabel(analysis.risk_score)} automatizace (${analysis.risk_score}%)` : 'Výsledek AI analýzy automatizace'} />
        <meta name="twitter:description" content={analysis ? `Vaše práce má ${analysis.risk_score}% riziko automatizace. Zjistěte, které úkoly jsou ohrožené a jak se připravit na budoucnost.` : 'Podívejte se na výsledky vaší AI analýzy automatizace práce.'} />
        <meta name="twitter:image" content={`${window.location.origin}/meta-img-nahradite.png`} />
        
        {/* Additional meta tags */}
        <meta name="author" content="MAI.cz" />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href={window.location.href} />
      </Helmet>
      
      <Navbar />
      <div className="min-h-screen bg-white relative overflow-hidden">
        {/* Jemné pozadí */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-0 right-0 w-[20rem] h-[20rem] bg-gradient-to-br from-purple-50/30 to-blue-50/20 rounded-full blur-3xl opacity-40"></div>
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-gradient-to-tr from-blue-50/20 to-purple-50/10 rounded-full blur-3xl opacity-30"></div>
        </div>

        <div className="container mx-auto px-4 py-8 relative z-10">
          <Button 
            variant="ghost" 
            onClick={() => navigate("/nahradi-te")}
            className="mb-8 text-gray-600 hover:text-gray-900"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Zpět na kalkulačku
          </Button>

          {/* Risk Score Header */}
          <div className="max-w-4xl mx-auto mb-12" id="result-content">
            <Card className="border-0 shadow-xl bg-white">
              <CardContent className="p-8 text-center">
                <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium mb-6 border ${getRiskBadgeColor(analysis.risk_score)}`}>
                  <Target className="h-4 w-4" />
                  {getRiskLabel(analysis.risk_score)} automatizace
                </div>
                
                <div className={`text-6xl font-bold mb-4 ${getRiskColor(analysis.risk_score)}`}>
                  {analysis.risk_score}%
                </div>
                
                <div className="max-w-md mx-auto mb-6">
                  <Progress 
                    value={analysis.risk_score} 
                    className="h-4 bg-gray-100"
                  />
                </div>
                
                <p className="text-lg text-gray-700 max-w-3xl mx-auto leading-relaxed mb-6">
                  {analysis.summary}
                </p>

                <div className="text-xs text-gray-500 bg-gray-50 px-3 py-1 rounded-full inline-block">
                  Analýza vytvořená pokročilou AI technologií
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-8 mb-12">
              {/* Threatened Tasks */}
              <Card className="border border-gray-100 shadow-lg bg-white">
                <CardHeader className="border-b border-gray-50 bg-gray-50/50">
                  <CardTitle className="flex items-center gap-3 text-gray-900">
                    <div className="p-2 bg-red-100 rounded-lg">
                      <XCircle className="h-5 w-5 text-red-600" />
                    </div>
                    Ohrožené úkoly
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="space-y-4">
                    {analysis.threatened_tasks.map((task, index) => (
                      <div key={index} className="flex items-start gap-3 p-4 bg-red-50 rounded-xl border border-red-100">
                        <AlertTriangle className="h-5 w-5 text-red-500 mt-0.5 flex-shrink-0" />
                        <span className="text-gray-800 leading-relaxed">{task}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Resilient Tasks */}
              <Card className="border border-gray-100 shadow-lg bg-white">
                <CardHeader className="border-b border-gray-50 bg-gray-50/50">
                  <CardTitle className="flex items-center gap-3 text-gray-900">
                    <div className="p-2 bg-green-100 rounded-lg">
                      <CheckCircle className="h-5 w-5 text-green-600" />
                    </div>
                    Odolné úkoly
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="space-y-4">
                    {analysis.resilient_tasks.map((task, index) => (
                      <div key={index} className="flex items-start gap-3 p-4 bg-green-50 rounded-xl border border-green-100">
                        <Shield className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                        <span className="text-gray-800 leading-relaxed">{task}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Statistiky */}
            <div className="max-w-6xl mx-auto mb-12">
              <div className="text-center mb-6">
                <h2 className="text-2xl font-semibold text-gray-900 mb-2">
                  Statistiky analýz
                </h2>
                <p className="text-gray-600">
                  Podívejte se, jak si vedou ostatní uživatelé
                </p>
              </div>
              <AutomationStats />
            </div>

            {/* Technical Analysis */}
            <Card className="mb-12 border border-gray-100 shadow-lg bg-white">
              <CardHeader className="border-b border-gray-50">
                <CardTitle className="flex items-center gap-3 text-gray-900">
                  <div className="p-2 bg-blue-100 rounded-lg">
                    <BarChart3 className="h-5 w-5 text-blue-600" />
                  </div>
                  Technická analýza
                </CardTitle>
              </CardHeader>
              <CardContent className="p-8">
                <div className="grid md:grid-cols-3 gap-8">
                  <div className="text-center">
                    <div className="w-20 h-20 mx-auto mb-4 bg-gradient-to-br from-blue-100 to-blue-50 rounded-2xl flex items-center justify-center">
                      <div className="text-2xl font-bold text-blue-600">
                        {Math.round(analysis.f_tech * 100)}%
                      </div>
                    </div>
                    <div className="font-semibold text-gray-900 mb-2">
                      Technická proveditelnost
                    </div>
                    <p className="text-sm text-gray-600 leading-relaxed">
                      Jak snadno lze práci automatizovat pomocí současných technologií
                    </p>
                  </div>
                  
                  <div className="text-center">
                    <div className="w-20 h-20 mx-auto mb-4 bg-gradient-to-br from-purple-100 to-purple-50 rounded-2xl flex items-center justify-center">
                      <div className="text-2xl font-bold text-purple-600">
                        {Math.round(analysis.h_human * 100)}%
                      </div>
                    </div>
                    <div className="font-semibold text-gray-900 mb-2">
                      Lidský faktor
                    </div>
                    <p className="text-sm text-gray-600 leading-relaxed">
                      Potřeba empatie, kreativity a mezilidské komunikace
                    </p>
                  </div>
                  
                  <div className="text-center">
                    <div className="w-20 h-20 mx-auto mb-4 bg-gradient-to-br from-orange-100 to-orange-50 rounded-2xl flex items-center justify-center">
                      <div className="text-2xl font-bold text-orange-600">
                        {Math.round(analysis.p_physical * 100)}%
                      </div>
                    </div>
                    <div className="font-semibold text-gray-900 mb-2">
                      Fyzický faktor
                    </div>
                    <p className="text-sm text-gray-600 leading-relaxed">
                      Míra manuální práce a fyzické přítomnosti
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* AI Agent Recommendation */}
            {analysis.agent_name && (
              <Card className="mb-12 border border-gray-100 shadow-lg bg-white">
                <CardHeader className="border-b border-gray-50">
                  <CardTitle className="flex items-center gap-3 text-gray-900">
                    <div className="p-2 bg-purple-100 rounded-lg">
                      <Brain className="h-5 w-5 text-purple-600" />
                    </div>
                    Doporučený AI agent
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-8">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <div>
                      <h3 className="text-2xl font-semibold text-gray-900 mb-3">
                        {analysis.agent_name}
                      </h3>
                      <p className="text-gray-600 leading-relaxed">
                        Tento AI nástroj vám může pomoci automatizovat některé z vašich úkolů a zvýšit produktivitu
                      </p>
                    </div>
                    <div className="flex flex-col gap-2">
                      <Button 
                        onClick={() => navigate('/platforma')}
                        className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white shadow-lg whitespace-nowrap"
                      >
                        Prozkoumat agenty
                        <ExternalLink className="ml-2 h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
              <Button 
                onClick={() => navigate("/nahradi-te")}
                variant="outline"
                size="lg"
                className="border-gray-300 hover:border-gray-400"
              >
                Nová analýza
              </Button>
              
              <Button 
                onClick={() => navigate("/platforma")}
                size="lg"
                className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white shadow-lg"
              >
                Prozkoumat AI nástroje
                <TrendingUp className="ml-2 h-4 w-4" />
              </Button>
            </div>

            {/* Sdílení a stažení */}
            <div className="flex flex-col items-center gap-4 pt-8 border-t border-gray-100">
              <div className="text-center">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Sdílejte svůj výsledek</h3>
                <p className="text-sm text-gray-600 mb-4">Pomozte ostatním zjistit, jak AI ovlivní jejich práci</p>
              </div>
              
              <div className="flex flex-col sm:flex-row items-center gap-3">
                <Button
                  variant="outline"
                  onClick={downloadResultImage}
                  disabled={isGeneratingImage}
                  className="border-gray-300 hover:border-gray-400 min-w-[160px]"
                >
                  {isGeneratingImage ? (
                    <Loader2 className="h-4 w-4 animate-spin mr-2" />
                  ) : (
                    <Download className="h-4 w-4 mr-2" />
                  )}
                  Stáhnout obrázek
                </Button>
                
                <div className="flex items-center gap-2">
                  <span className="text-sm text-gray-500 mr-2">Sdílet na:</span>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={shareOnTwitter}
                    className="border-gray-300 hover:border-gray-400 hover:bg-blue-50"
                    title="Sdílet na Twitter"
                  >
                    <Twitter className="h-4 w-4 mr-2" />
                    Twitter
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={shareOnLinkedIn}
                    className="border-gray-300 hover:border-gray-400 hover:bg-blue-50"
                    title="Sdílet na LinkedIn"
                  >
                    <Linkedin className="h-4 w-4 mr-2" />
                    LinkedIn
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={shareOnFacebook}
                    className="border-gray-300 hover:border-gray-400 hover:bg-blue-50"
                    title="Sdílet na Facebook"
                  >
                    <Facebook className="h-4 w-4 mr-2" />
                    Facebook
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default AutomationResult; 