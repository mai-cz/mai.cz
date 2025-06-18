import { useEffect, useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CheckCircle, XCircle, ArrowLeft, Crown } from "lucide-react";
import { toast } from "@/components/ui/sonner";
import { supabase } from "@/integrations/supabase/client";

export default function PaymentSuccess() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(true);
  const [paymentStatus, setPaymentStatus] = useState<'success' | 'cancelled' | 'error'>('success');

  useEffect(() => {
    const success = searchParams.get("success");
    const cancelled = searchParams.get("cancelled");
    const sessionId = searchParams.get("session_id");
    const type = searchParams.get("type");
    
    console.log('PaymentSuccess params:', { success, cancelled, sessionId, type });
    
    if (sessionId) {
      // If we have a session_id, this means payment was successful
      setPaymentStatus('success');
      toast.success('Platba byla úspěšně dokončena!');
      
      // Ověř platbu pomocí session_id
      verifyPayment(sessionId, type);
    } else if (success === "true") {
      // Fallback for success without session_id
      setPaymentStatus('success');
      toast.success('Platba byla úspěšně dokončena!');
    } else if (cancelled === "true") {
      setPaymentStatus('cancelled');
      toast.info('Platba byla zrušena');
    } else {
      setPaymentStatus('error');
      toast.error('Došlo k chybě při zpracování platby');
    }
    
    setIsLoading(false);
    
    // Vyčistit URL parametry po 5 sekundách 
    setTimeout(() => {
      const redirectPath = type === 'credit' ? '/dashboard' : '/dashboard/predplatne';
      navigate(redirectPath, { replace: true });
    }, 5000);
  }, [searchParams, navigate]);
  
  const verifyPayment = async (sessionId: string, type: string | null) => {
    try {
      console.log("Starting payment verification with session:", sessionId, "type:", type);
      
      const { data, error } = await supabase.functions.invoke("verify-stripe-payment", {
        body: { session_id: sessionId },
        headers: {
          'Content-Type': 'application/json'
        }
      });

      console.log("Verification response:", { data, error });

      if (error) {
        console.error("Payment verification error details:", {
          error,
          message: error.message,
          details: error.details,
          hint: error.hint,
          code: error.code
        });
        
        let errorMessage = "Chyba při ověřování platby";
        if (error.message) {
          if (error.message.includes('Session ID')) {
            errorMessage = "Neplatné ID platební session";
          } else if (error.message.includes('not found')) {
            errorMessage = "Platební session nebyla nalezena";
          } else if (error.message.includes('not paid')) {
            errorMessage = "Platba nebyla dokončena";
          } else {
            errorMessage = error.message;
          }
        }
        
        toast.error(errorMessage);
        return;
      }

      if (!data) {
        console.error("No data returned from verify-stripe-payment");
        toast.error("Serverová funkce nevrátila žádná data");
        return;
      }

      if (data.error) {
        console.error("Verification function returned error:", data.error);
        toast.error(data.error);
        return;
      }

      if (data.success) {
        console.log("Payment verified successfully:", data);
        
        if (data.type === 'subscription') {
          toast.success("Předplatné bylo úspěšně aktivováno!");
        } else if (data.type === 'credit') {
          toast.success(`Kredity byly úspěšně připsány! Nový zůstatek: ${data.new_balance ? (data.new_balance / 100).toFixed(0) + ' Kč' : 'aktualizuje se...'}`);
        } else {
          toast.success("Platba byla úspěšně zpracována!");
        }
        
        // Znovu načti data po úspěšné aktivaci
        setTimeout(() => {
          window.location.reload();
        }, 2000);
      } else {
        console.warn("Verification completed but success is false:", data);
        toast.warning("Ověření platby se nezdařilo - kontaktujte podporu");
      }
    } catch (error: any) {
      console.error("Error during payment verification:", error);
      
      let errorMessage = "Nepodařilo se ověřit platbu";
      if (error instanceof Error) {
        console.error('Full verification error details:', {
          name: error.name,
          message: error.message,
          stack: error.stack
        });
        errorMessage = error.message;
      }
      
      toast.error(errorMessage);
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-600"></div>
      </div>
    );
  }

  const getStatusContent = () => {
    switch (paymentStatus) {
      case 'success':
        return {
          icon: <CheckCircle className="h-16 w-16 text-green-500" />,
          title: "Platba úspěšná!",
          message: "Váš Pro plán byl aktivován. Nyní máte přístup ke všem pokročilým funkcím.",
          bgColor: "bg-green-50",
          borderColor: "border-green-200"
        };
      case 'cancelled':
        return {
          icon: <XCircle className="h-16 w-16 text-gray-500" />,
          title: "Platba zrušena",
          message: "Platba byla zrušena. Můžete zkusit znovu kdykoliv.",
          bgColor: "bg-gray-50",
          borderColor: "border-gray-200"
        };
      case 'error':
        return {
          icon: <XCircle className="h-16 w-16 text-red-500" />,
          title: "Chyba platby",
          message: "Došlo k chybě při zpracování platby. Kontaktujte nás prosím.",
          bgColor: "bg-red-50",
          borderColor: "border-red-200"
        };
    }
  };

  const statusContent = getStatusContent();

  return (
    <div className="max-w-2xl mx-auto">
      <Card className={`${statusContent.bgColor} ${statusContent.borderColor} border-2`}>
        <CardHeader className="text-center pb-4">
          <div className="flex justify-center mb-4">
            {statusContent.icon}
          </div>
          <CardTitle className="text-2xl font-bold text-gray-900">
            {statusContent.title}
          </CardTitle>
        </CardHeader>
        <CardContent className="text-center space-y-6">
          <p className="text-gray-600 text-lg">
            {statusContent.message}
          </p>
          
          {paymentStatus === 'success' && (
            <div className="bg-white rounded-lg p-6 border border-green-200">
              <div className="flex items-center justify-center gap-2 mb-4">
                <Crown className="h-6 w-6 text-purple-600" />
                <h3 className="text-lg font-semibold text-gray-900">Pro plán aktivován</h3>
              </div>
              <div className="grid grid-cols-2 gap-4 text-sm text-gray-600">
                <div>✅ Neomezený počet agentů</div>
                <div>✅ 10 GB úložiště</div>
                <div>✅ Pokročilé AI modely</div>
                <div>✅ Prioritní podpora</div>
                <div>✅ API přístup</div>
                <div>✅ Analytics a reporty</div>
              </div>
            </div>
          )}
          
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Button
              onClick={() => navigate('/dashboard')}
              className="bg-purple-600 hover:bg-purple-700 text-white"
            >
              Přejít na Dashboard
            </Button>
            <Button
              variant="outline"
              onClick={() => navigate('/dashboard/predplatne')}
              className="border-gray-300"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Zpět na plány
            </Button>
          </div>
          
          <p className="text-sm text-gray-500">
            Automatické přesměrování za <span className="font-medium">3 sekundy</span>...
          </p>
        </CardContent>
      </Card>
    </div>
  );
} 