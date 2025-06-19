
import { useEffect } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import PaymentSuccess from "@/components/subscription/PaymentSuccess";
import { useCredits } from "@/hooks/useCredits";
import { useSubscription } from "@/hooks/useSubscription";

export default function PaymentSuccessPage() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { verifyPayment } = useCredits();
  const { verifySubscription } = useSubscription();

  useEffect(() => {
    const sessionId = searchParams.get("session_id");
    const type = searchParams.get("type");
    
    if (sessionId && type) {
      if (type === 'credit') {
        verifyPayment(sessionId);
      } else if (type === 'subscription') {
        verifySubscription(sessionId);
      }
    }

    // Přesměruj po 5 sekundách
    const timeout = setTimeout(() => {
      if (type === 'credit') {
        navigate('/dashboard');
      } else {
        navigate('/dashboard/predplatne');
      }
    }, 5000);

    return () => clearTimeout(timeout);
  }, [searchParams, navigate, verifyPayment, verifySubscription]);

  return <PaymentSuccess />;
}
