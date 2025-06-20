import { useEffect, useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CheckCircle, XCircle, Clock, ArrowRight } from "lucide-react";
import { useSubscription } from "@/hooks/useSubscription";

export default function PaymentSuccess() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [isVerifying, setIsVerifying] = useState(false);
  const [verificationResult, setVerificationResult] = useState<{
    success: boolean;
    message: string;
    planName?: string;
  } | null>(null);
  
  const { verifySubscription, getCurrentPlan } = useSubscription();
  
  const success = searchParams.get("success");
  const cancelled = searchParams.get("cancelled");
  const sessionId = searchParams.get("session_id");

  useEffect(() => {
    if (success === "true" && sessionId) {
      handleVerification();
    }
  }, [success, sessionId]);

  const handleVerification = async () => {
    if (!sessionId) return;
    
    setIsVerifying(true);
    try {
      const result = await verifySubscription(sessionId);
      if (result?.success) {
        setVerificationResult({
          success: true,
          message: "Předplatné bylo úspěšně aktivováno!",
          planName: result.plan_id
        });
      } else {
        setVerificationResult({
          success: false,
          message: "Nepodařilo se ověřit platbu. Kontaktujte podporu."
        });
      }
    } catch (error) {
      setVerificationResult({
        success: false,
        message: "Došlo k chybě při ověřování platby."
      });
    } finally {
      setIsVerifying(false);
    }
  };

  const handleContinue = () => {
    // Vyčisti URL parametry a přesměruj na dashboard
    navigate("/dashboard/predplatne", { replace: true });
  };

  const handleRetry = () => {
    if (sessionId) {
      handleVerification();
    }
  };

  if (cancelled === "true") {
    return (
      <div className="max-w-2xl mx-auto p-6">
        <Card className="text-center">
          <CardHeader>
            <div className="mx-auto w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mb-4">
              <XCircle className="w-8 h-8 text-orange-600" />
            </div>
            <CardTitle className="text-xl text-gray-900">Platba byla zrušena</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-gray-600">
              Vaše platba byla zrušena. Pokud si to rozmyslíte, můžete si vybrat plán kdykoliv později.
            </p>
            
            <div className="flex gap-3 justify-center">
              <Button variant="outline" onClick={() => navigate("/dashboard")}>
                Zpět na dashboard
              </Button>
              <Button onClick={() => navigate("/dashboard/predplatne")}>
                Vybrat plán znovu
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (success === "true") {
    return (
      <div className="max-w-2xl mx-auto p-6">
        <Card className="text-center">
          <CardHeader>
            <div className="mx-auto w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
              {isVerifying ? (
                <Clock className="w-8 h-8 text-blue-600 animate-pulse" />
              ) : verificationResult?.success ? (
                <CheckCircle className="w-8 h-8 text-green-600" />
              ) : (
                <XCircle className="w-8 h-8 text-red-600" />
              )}
            </div>
            
            <CardTitle className="text-xl text-gray-900">
              {isVerifying ? "Ověřujeme vaši platbu..." : 
               verificationResult?.success ? "Platba úspěšná!" : 
               "Problém s ověřením platby"}
            </CardTitle>
          </CardHeader>
          
          <CardContent className="space-y-4">
            {isVerifying ? (
              <div className="space-y-3">
                <p className="text-gray-600">
                  Počkejte prosím, ověřujeme vaši platbu a aktivujeme předplatné...
                </p>
                <div className="w-8 h-8 mx-auto border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin"></div>
              </div>
            ) : verificationResult?.success ? (
              <div className="space-y-4">
                <p className="text-gray-600">
                  {verificationResult.message}
                </p>
                
                {verificationResult.planName && (
                  <Badge className="bg-green-100 text-green-800 border-green-200">
                    Plán: {verificationResult.planName}
                  </Badge>
                )}
                
                <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                  <h3 className="font-medium text-green-900 mb-2">Co bude dál?</h3>
                  <ul className="text-sm text-green-700 space-y-1">
                    <li>• Vaše předplatné je nyní aktivní</li>
                    <li>• Máte přístup ke všem funkcím vašeho plánu</li>
                    <li>• Fakturu najdete ve svém e-mailu</li>
                    <li>• Můžete začít používat AI agenty</li>
                  </ul>
                </div>
                
                <Button onClick={handleContinue} className="w-full">
                  Pokračovat na dashboard
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            ) : (
              <div className="space-y-4">
                <p className="text-gray-600">
                  {verificationResult?.message || "Došlo k neočekávané chybě."}
                </p>
                
                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                  <h3 className="font-medium text-yellow-900 mb-2">Co můžete udělat?</h3>
                  <ul className="text-sm text-yellow-700 space-y-1">
                    <li>• Zkuste obnovit stránku</li>
                    <li>• Kontaktujte podporu s ID: {sessionId?.slice(-8)}</li>
                    <li>• Zkontrolujte e-mail pro potvrzení platby</li>
                  </ul>
                </div>
                
                <div className="flex gap-3 justify-center">
                  <Button variant="outline" onClick={handleRetry}>
                    Zkusit znovu
                  </Button>
                  <Button onClick={handleContinue}>
                    Pokračovat na dashboard
                  </Button>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    );
  }

  return null;
} 