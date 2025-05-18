
import React from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ChevronLeft, Lock } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const LoginPrompt = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow">
        <div className="container py-6 sm:py-8 px-4 sm:px-6 lg:px-8">
          <Button 
            variant="outline" 
            onClick={() => navigate("/")} 
            className="mb-4 sm:mb-6 flex items-center gap-2"
          >
            <ChevronLeft className="h-4 w-4" />
            Zpět na hlavní stránku
          </Button>

          <div className="bg-white p-8 rounded-xl border shadow-sm max-w-3xl mx-auto text-center">
            <div className="w-20 h-20 mx-auto rounded-full bg-gray-100 flex items-center justify-center mb-6">
              <Lock className="h-10 w-10 text-gray-800" />
            </div>
            <h2 className="text-3xl font-bold mb-3">Prémiový obsah</h2>
            <p className="text-gray-600 mb-6 text-lg">
              Detaily a funkce agentů jsou dostupné pouze pro přihlášené uživatele. 
              Přihlaste se nebo si vytvořte účet zdarma pro přístup k detailním informacím.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                onClick={() => navigate("/prihlaseni")}
                className="bg-gradient-to-r from-gray-800 to-gray-700 text-white px-8 py-6 text-lg"
              >
                Přihlásit se
              </Button>
              <Button 
                variant="outline"
                onClick={() => navigate("/registrace")}
                className="px-8 py-6 text-lg"
              >
                Registrovat se
              </Button>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default LoginPrompt;
