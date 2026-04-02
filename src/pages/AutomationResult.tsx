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
  Download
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
        navigate("/riziko");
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
        navigate("/riziko");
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

  const getRiskMetaImage = (score: number) => {
    if (score >= 70) return "/meta-img-nahradite-high.png";
    if (score >= 40) return "/meta-img-nahradite-medium.png";
    return "/meta-img-nahradite-low.png";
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

  const shareLink = async () => {
    try {
      if (navigator.share) {
        await navigator.share({
          title: analysis ? `${getRiskLabel(analysis.risk_score)} automatizace (${analysis.risk_score}%)` : 'Výsledek AI analýzy automatizace',
          text: generateShareText(),
          url: window.location.href
        });
      } else {
        await navigator.clipboard.writeText(window.location.href);
        toast.success("Odkaz byl zkopírován do schránky");
      }
    } catch (error) {
      console.error("Sharing failed:", error);
      // Fallback to copying URL
      try {
        await navigator.clipboard.writeText(window.location.href);
        toast.success("Odkaz byl zkopírován do schránky");
      } catch (clipboardErr) {
        toast.error("Nepodařilo se zkopírovat odkaz");
      }
    }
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
          <meta property="og:image" content={analysis ? getRiskMetaImage(analysis.risk_score) : "/meta-img-nahradite.png"} />
          <meta property="og:url" content={window.location.href} />
          <meta property="og:type" content="article" />
          <meta property="og:site_name" content="MAI.cz" />
          
          {/* Twitter Card */}
          <meta name="twitter:card" content="summary_large_image" />
          <meta name="twitter:title" content={analysis ? `${getRiskLabel(analysis.risk_score)} automatizace (${analysis.risk_score}%)` : 'Výsledek AI analýzy automatizace'} />
          <meta name="twitter:description" content={analysis ? `Vaše práce má ${analysis.risk_score}% riziko automatizace. Zjistěte, které úkoly jsou ohrožené a jak se připravit na budoucnost.` : 'Podívejte se na výsledky vaší AI analýzy automatizace práce.'} />
          <meta name="twitter:image" content={analysis ? getRiskMetaImage(analysis.risk_score) : "/meta-img-nahradite.png"} />
          
          {/* Additional meta tags */}
          <meta name="author" content="MAI.cz" />
          <meta name="robots" content="index, follow" />
          <link rel="canonical" href={window.location.href} />
        </Helmet>
        
        <Navbar />
        <div className="min-h-screen bg-gradient-to-b from-gray-50 via-white to-gray-50/50 flex items-center justify-center">
          <div className="text-center bg-white/95 backdrop-blur-sm rounded-3xl p-12 shadow-2xl">
            <div className="w-16 h-16 mx-auto mb-6 bg-gradient-to-r from-purple-100 to-blue-100 rounded-2xl flex items-center justify-center">
              <Loader2 className="h-8 w-8 animate-spin text-purple-600" />
            </div>
            <p className="text-xl font-medium text-gray-700">Načítám výsledky analýzy...</p>
            <p className="text-sm text-gray-500 mt-2">Připravuji detailní rozbor vašich dat</p>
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
        <title>{analysis ? `🚨 ${getRiskLabel(analysis.risk_score)} riziko! ${analysis.risk_score}% automatizace | Výsledek AI analýzy - MAI.cz` : 'Výsledek AI analýzy automatizace - MAI.cz'}</title>
        <meta name="description" content={analysis ? `⚡ AI analýza dokončena! Vaše práce má ${analysis.risk_score}% riziko automatizace. ${analysis.summary.slice(0, 120)}...` : 'Podívejte se na výsledky vaší pokročilé AI analýzy automatizace práce.'} />
        
        {/* Open Graph */}
        <meta property="og:title" content={analysis ? `🚨 ${getRiskLabel(analysis.risk_score)} riziko automatizace - ${analysis.risk_score}%` : 'Výsledek AI analýzy automatizace'} />
        <meta property="og:description" content={analysis ? `AI analýza odhalila ${analysis.risk_score}% riziko automatizace vaší práce. Zjistěte, které úkoly jsou ohrožené a jak se připravit na budoucnost.` : 'Podívejte se na výsledky vaší pokročilé AI analýzy automatizace práce.'} />
        <meta property="og:image" content={analysis ? getRiskMetaImage(analysis.risk_score) : "/meta-img-ai-hrozi.png"} />
        <meta property="og:url" content={window.location.href} />
        <meta property="og:type" content="article" />
        <meta property="og:site_name" content="MAI.cz" />
        
        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={analysis ? `${getRiskLabel(analysis.risk_score)} automatizace (${analysis.risk_score}%)` : 'Výsledek AI analýzy automatizace'} />
        <meta name="twitter:description" content={analysis ? `Vaše práce má ${analysis.risk_score}% riziko automatizace. Zjistěte, které úkoly jsou ohrožené a jak se připravit na budoucnost.` : 'Podívejte se na výsledky vaší AI analýzy automatizace práce.'} />
        <meta name="twitter:image" content={analysis ? getRiskMetaImage(analysis.risk_score) : "/meta-img-nahradite.png"} />
        
        {/* Additional meta tags */}
        <meta name="author" content="MAI.cz" />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href={window.location.href} />
      </Helmet>
      
      <Navbar />
      <div className="min-h-screen bg-gradient-to-b from-gray-50 via-white to-gray-50/50 relative overflow-hidden">
        {/* Moderní pozadí s hloubkou */}
        <div className="absolute inset-0 -z-10">
          {/* Dynamické gradient bubliny podle rizika */}
          <div className={`absolute top-20 right-10 w-[35rem] h-[35rem] rounded-full blur-3xl opacity-30 ${
            analysis.risk_score >= 70 
              ? 'bg-gradient-to-br from-red-100/60 via-orange-100/40 to-red-100/30'
              : analysis.risk_score >= 40
              ? 'bg-gradient-to-br from-orange-100/60 via-yellow-100/40 to-orange-100/30'
              : 'bg-gradient-to-br from-green-100/60 via-emerald-100/40 to-green-100/30'
          }`}></div>
          <div className="absolute bottom-20 left-10 w-[30rem] h-[30rem] bg-gradient-to-tr from-purple-100/40 to-blue-100/30 rounded-full blur-3xl opacity-25"></div>
          
          {/* Jemné geometrické akcenty */}
          <div className="absolute top-1/3 left-1/4 w-24 h-24 border border-gray-200 rounded-xl transform rotate-12 opacity-20"></div>
          <div className="absolute bottom-1/4 right-1/3 w-16 h-16 bg-gradient-to-r from-gray-100 to-gray-50 rounded-full opacity-30"></div>
          
          {/* Subtilní grid pattern */}
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAwIDEwIEwgNDAgMTAgTSAxMCAwIEwgMTAgNDAiIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzAwMCIgb3BhY2l0eT0iMC4wMiIgc3Ryb2tlLXdpZHRoPSIwLjUiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JpZCkiIC8+PC9zdmc+')] opacity-60"></div>
        </div>

        <div className="container mx-auto px-6 py-12 relative z-10">
          <Button 
            variant="ghost" 
            onClick={() => navigate("/riziko")}
            className="mb-12 text-gray-600 hover:text-gray-900 hover:bg-gray-50/80 transition-all duration-300 backdrop-blur-sm"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Zpět na kalkulačku
          </Button>

          {/* Risk Score Header - Redesigned */}
          <div className="max-w-5xl mx-auto mb-16" id="result-content">
            <Card className="border-0 shadow-2xl bg-white/95 backdrop-blur-sm hover:shadow-3xl transition-all duration-700 relative overflow-hidden">
              {/* Glowing border effect based on risk */}
              <div className={`absolute inset-0 rounded-xl ${
                analysis.risk_score >= 70 
                  ? 'bg-gradient-to-r from-red-500/10 via-orange-500/5 to-red-500/10'
                  : analysis.risk_score >= 40
                  ? 'bg-gradient-to-r from-orange-500/10 via-yellow-500/5 to-orange-500/10'
                  : 'bg-gradient-to-r from-green-500/10 via-emerald-500/5 to-green-500/10'
              }`}></div>
              
              <CardContent className="relative p-12 text-center">
                {/* Status Badge */}
                <div className={`inline-flex items-center gap-3 px-6 py-3 rounded-full text-base font-bold mb-8 border-2 shadow-lg backdrop-blur-sm ${
                  analysis.risk_score >= 70 
                    ? 'bg-red-50/80 text-red-700 border-red-200 shadow-red-100'
                    : analysis.risk_score >= 40
                    ? 'bg-orange-50/80 text-orange-700 border-orange-200 shadow-orange-100'
                    : 'bg-green-50/80 text-green-700 border-green-200 shadow-green-100'
                }`}>
                  {analysis.risk_score >= 70 ? (
                    <AlertTriangle className="h-5 w-5" />
                  ) : analysis.risk_score >= 40 ? (
                    <Target className="h-5 w-5" />
                  ) : (
                    <Shield className="h-5 w-5" />
                  )}
                  {getRiskLabel(analysis.risk_score)} riziko automatizace
                </div>
                
                {/* Giant Risk Score */}
                <div className="relative mb-8">
                  <div className={`text-8xl lg:text-9xl font-black mb-2 tracking-tight drop-shadow-lg ${
                    analysis.risk_score >= 70 
                      ? 'bg-gradient-to-r from-red-500 via-red-600 to-red-700 bg-clip-text text-transparent'
                      : analysis.risk_score >= 40
                      ? 'bg-gradient-to-r from-orange-500 via-orange-600 to-orange-700 bg-clip-text text-transparent'
                      : 'bg-gradient-to-r from-green-500 via-green-600 to-green-700 bg-clip-text text-transparent'
                  }`}>
                    {analysis.risk_score}%
                  </div>
                  {/* Glowing accent */}
                  <div className={`absolute -inset-4 rounded-full blur-xl opacity-20 ${
                    analysis.risk_score >= 70 ? 'bg-red-400' 
                    : analysis.risk_score >= 40 ? 'bg-orange-400' 
                    : 'bg-green-400'
                  }`}></div>
                </div>
                
                {/* Enhanced Progress Bar */}
                <div className="max-w-2xl mx-auto mb-10">
                  <div className="relative">
                    <div className="h-6 bg-gray-100 rounded-full overflow-hidden shadow-inner">
                      <div 
                        className={`h-full transition-all duration-1000 ease-out ${
                          analysis.risk_score >= 70 
                            ? 'bg-gradient-to-r from-red-500 to-red-600'
                            : analysis.risk_score >= 40
                            ? 'bg-gradient-to-r from-orange-500 to-orange-600'
                            : 'bg-gradient-to-r from-green-500 to-green-600'
                        }`}
                        style={{ width: `${analysis.risk_score}%` }}
                      ></div>
                    </div>
                    <div className="flex justify-between text-xs text-gray-500 mt-2">
                      <span>0% - Bezpečné</span>
                      <span>100% - Ohrožené</span>
                    </div>
                  </div>
                </div>
                
                {/* Summary with better typography */}
                <div className="max-w-4xl mx-auto mb-8">
                  <p className="text-xl lg:text-2xl text-gray-700 leading-relaxed font-medium">
                    {analysis.summary}
                  </p>
                </div>

                {/* AI Badge */}
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-gradient-to-b from-gray-100 to-gray-50 dark:from-gray-800 dark:to-gray-800/50 shadow-sm border border-gray-200/50 dark:border-gray-800/50">
                  <span className="text-base">🧠</span>
                  <span className="text-[12px] font-medium text-gray-900 dark:text-white tracking-[-0.01em]">Analýza na Mai.cz</span>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-10 mb-20">
              {/* Threatened Tasks - Enhanced */}
              <Card className="border-0 shadow-2xl bg-white/95 backdrop-blur-sm hover:shadow-3xl transition-all duration-500 relative overflow-hidden group">
                {/* Glowing border effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-red-500/5 via-orange-500/5 to-red-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                
                <CardHeader className="relative border-b border-red-100 bg-gradient-to-r from-red-50/80 to-orange-50/60 backdrop-blur-sm p-8">
                  <CardTitle className="flex items-center gap-4 text-xl font-bold text-gray-900">
                    <div className="p-3 bg-gradient-to-r from-red-500 to-red-600 rounded-xl shadow-lg">
                      <AlertTriangle className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <div>🚨 Ohrožené úkoly</div>
                      <div className="text-sm font-normal text-red-600 mt-1">Vysoké riziko automatizace</div>
                    </div>
                  </CardTitle>
                </CardHeader>
                <CardContent className="relative p-8">
                  <div className="space-y-5">
                    {analysis.threatened_tasks.map((task, index) => (
                      <div key={index} className="group/item flex items-start gap-4 p-5 bg-gradient-to-r from-red-50/80 to-orange-50/60 rounded-2xl border-2 border-red-100 hover:border-red-200 transition-all duration-300 hover:scale-[1.02] hover:shadow-md">
                        <div className="w-8 h-8 bg-red-500 rounded-full flex items-center justify-center flex-shrink-0 shadow-md">
                          <XCircle className="h-4 w-4 text-white" />
                        </div>
                        <span className="text-gray-800 leading-relaxed font-medium text-lg">{task}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Resilient Tasks - Enhanced */}
              <Card className="border-0 shadow-2xl bg-white/95 backdrop-blur-sm hover:shadow-3xl transition-all duration-500 relative overflow-hidden group">
                {/* Glowing border effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-green-500/5 via-emerald-500/5 to-green-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                
                <CardHeader className="relative border-b border-green-100 bg-gradient-to-r from-green-50/80 to-emerald-50/60 backdrop-blur-sm p-8">
                  <CardTitle className="flex items-center gap-4 text-xl font-bold text-gray-900">
                    <div className="p-3 bg-gradient-to-r from-green-500 to-green-600 rounded-xl shadow-lg">
                      <Shield className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <div>✅ Odolné úkoly</div>
                      <div className="text-sm font-normal text-green-600 mt-1">Nízké riziko automatizace</div>
                    </div>
                  </CardTitle>
                </CardHeader>
                <CardContent className="relative p-8">
                  <div className="space-y-5">
                    {analysis.resilient_tasks.map((task, index) => (
                      <div key={index} className="group/item flex items-start gap-4 p-5 bg-gradient-to-r from-green-50/80 to-emerald-50/60 rounded-2xl border-2 border-green-100 hover:border-green-200 transition-all duration-300 hover:scale-[1.02] hover:shadow-md">
                        <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0 shadow-md">
                          <CheckCircle className="h-4 w-4 text-white" />
                        </div>
                        <span className="text-gray-800 leading-relaxed font-medium text-lg">{task}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Statistiky */}
            <div className="max-w-6xl mx-auto mb-20">
              <div className="text-center mb-10">
                <h2 className="text-3xl font-bold text-gray-900 mb-4">
                  📊 Statistiky analýz
                </h2>
                <p className="text-lg text-gray-600">
                  Podívejte se, jak si vedou ostatní uživatelé
                </p>
              </div>
              <AutomationStats />
            </div>

            {/* Technical Analysis - Enhanced */}
            <Card className="mb-20 border-0 shadow-2xl bg-white/95 backdrop-blur-sm hover:shadow-3xl transition-all duration-500">
              <CardHeader className="border-b border-gray-100 bg-gradient-to-r from-blue-50/60 to-purple-50/60 p-8">
                <CardTitle className="flex items-center gap-4 text-2xl font-bold text-gray-900">
                  <div className="p-3 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl shadow-lg">
                    <BarChart3 className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <div>🔬 Technická analýza</div>
                    <div className="text-sm font-normal text-gray-600 mt-1">Podrobný rozklad faktorů automatizace</div>
                  </div>
                </CardTitle>
              </CardHeader>
              <CardContent className="p-10">
                <div className="grid md:grid-cols-3 gap-10">
                  <div className="text-center group">
                    <div className="w-28 h-28 mx-auto mb-6 bg-gradient-to-br from-blue-100 to-blue-50 rounded-3xl flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all duration-300 group-hover:scale-105">
                      <div className="text-3xl font-black text-blue-600">
                        {Math.round(analysis.f_tech * 100)}%
                      </div>
                    </div>
                    <div className="font-bold text-xl text-gray-900 mb-3">
                      🤖 Technická proveditelnost
                    </div>
                    <p className="text-base text-gray-600 leading-relaxed">
                      Jak snadno lze práci automatizovat pomocí současných technologií
                    </p>
                  </div>
                  
                  <div className="text-center group">
                    <div className="w-28 h-28 mx-auto mb-6 bg-gradient-to-br from-purple-100 to-purple-50 rounded-3xl flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all duration-300 group-hover:scale-105">
                      <div className="text-3xl font-black text-purple-600">
                        {Math.round(analysis.h_human * 100)}%
                      </div>
                    </div>
                    <div className="font-bold text-xl text-gray-900 mb-3">
                      👥 Lidský faktor
                    </div>
                    <p className="text-base text-gray-600 leading-relaxed">
                      Potřeba empatie, kreativity a mezilidské komunikace
                    </p>
                  </div>
                  
                  <div className="text-center group">
                    <div className="w-28 h-28 mx-auto mb-6 bg-gradient-to-br from-orange-100 to-orange-50 rounded-3xl flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all duration-300 group-hover:scale-105">
                      <div className="text-3xl font-black text-orange-600">
                        {Math.round(analysis.p_physical * 100)}%
                      </div>
                    </div>
                    <div className="font-bold text-xl text-gray-900 mb-3">
                      💪 Fyzický faktor
                    </div>
                    <p className="text-base text-gray-600 leading-relaxed">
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

            {/* Action Buttons - Enhanced */}
            <div className="flex flex-col sm:flex-row gap-6 justify-center mb-12">
              <Button 
                onClick={() => navigate("/riziko")}
                variant="outline"
                size="lg"
                className="border-2 border-gray-300 hover:border-gray-400 px-8 py-4 text-lg font-semibold hover:bg-gray-50 transition-all duration-300 hover:scale-105"
              >
                🔄 Nová analýza
              </Button>
              
              <Button 
                onClick={() => navigate("/platforma")}
                size="lg"
                className="bg-gradient-to-r from-purple-600 via-blue-600 to-purple-700 hover:from-purple-700 hover:via-blue-700 hover:to-purple-800 text-white shadow-xl hover:shadow-2xl px-8 py-4 text-lg font-bold transition-all duration-300 hover:scale-105"
              >
                🚀 Prozkoumat AI nástroje
                <TrendingUp className="ml-3 h-5 w-5" />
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
                
                <Button
                  variant="outline"
                  onClick={shareLink}
                  className="border-gray-300 hover:border-gray-400 min-w-[160px]"
                >
                  <Share2 className="h-4 w-4 mr-2" />
                  Sdílet odkaz
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default AutomationResult; 