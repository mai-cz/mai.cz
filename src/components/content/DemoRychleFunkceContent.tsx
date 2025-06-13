import { useState } from "react";
import { Zap, ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import QuickFunctionsPage from "@/components/dashboard/QuickFunctionsPage";

const DemoRychleFunkceContent = () => {
  const [selectedFunction, setSelectedFunction] = useState<string | null>(null);

  const openSlidePanel = (type: string, title: string, description: string, icon: React.ReactNode) => {
    // For demo purposes, we'll just show an alert
    alert(`Demo: ${title} - ${description}`);
  };

  return (
    <div className="py-16 bg-gradient-to-br from-slate-50 via-white to-slate-50 relative overflow-hidden rounded-2xl">
      {/* Dekorativní gradient v pozadí */}
      <div className="absolute top-0 left-0 w-full h-full opacity-30">
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-blue-100/60 to-cyan-100/40 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-gradient-to-tr from-cyan-100/40 to-blue-100/20 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Elegant section header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-white shadow-sm mb-8 border border-slate-100">
            <div className="w-8 h-8 rounded-full bg-gradient-to-r from-blue-500 to-cyan-500 flex items-center justify-center">
              <Zap className="h-4 w-4 text-white" />
            </div>
            <span className="text-sm font-medium text-gray-700">Demo Rychlé Funkce</span>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight text-black">
            Vyzkoušejte AI nástroje
          </h2>
          
          <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-8 leading-relaxed">
            Jednoduché AI funkce pro každodenní použití. Klikněte na libovolnou funkci a vyzkoušejte si ji zdarma.
          </p>

          {/* Demo notice */}
          <div className="flex items-center justify-center gap-2 bg-blue-50 px-4 py-2 rounded-full border border-blue-100 max-w-md mx-auto mb-12">
            <Sparkles className="h-4 w-4 text-blue-600" />
            <span className="text-sm text-blue-700">Vše funguje v demo režimu</span>
          </div>
        </div>

        {/* Quick Functions */}
        <QuickFunctionsPage openSlidePanel={openSlidePanel} />

        {/* Call to action */}
        <div className="mt-16 text-center">
          <Card className="max-w-2xl mx-auto bg-gradient-to-r from-blue-50 to-cyan-50 border-blue-100">
            <CardContent className="p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Chcete plný přístup?
              </h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Zaregistrujte se a získejte neomezený přístup ke všem rychlým funkcím s pokročilými možnostmi.
              </p>
              <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                Registrovat se zdarma
                <ArrowRight className="h-4 w-4 ml-2" />
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default DemoRychleFunkceContent; 