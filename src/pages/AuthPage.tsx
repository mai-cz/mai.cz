
import { SignIn, SignUp } from "@clerk/clerk-react";
import { useLocation } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const AuthPage = () => {
  const location = useLocation();
  const isSignIn = location.pathname === "/prihlaseni";
  
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow flex items-center justify-center py-12">
        <div className="w-full max-w-md px-4">
          <div className="text-center mb-6">
            <h1 className="text-3xl font-bold bg-gradient-to-r from-agent-purple to-agent-blue bg-clip-text text-transparent">
              {isSignIn ? "Přihlášení" : "Registrace"}
            </h1>
            <p className="text-gray-600 mt-2">
              {isSignIn 
                ? "Vítejte zpět! Přihlaste se ke svému účtu."
                : "Vytvořte si účet a začněte používat naše AI agenty."
              }
            </p>
          </div>
          
          <div className="bg-white border border-gray-200 shadow-lg rounded-xl p-6">
            {isSignIn ? (
              <SignIn
                routing="path"
                path="/prihlaseni"
                signUpUrl="/registrace"
                afterSignInUrl="/"
                appearance={{
                  elements: {
                    formButtonPrimary: "bg-gradient-to-r from-agent-purple to-agent-blue hover:opacity-90",
                    card: "shadow-none",
                    headerTitle: "hidden",
                    headerSubtitle: "hidden",
                    socialButtonsBlockButton: "border border-purple-100 hover:border-agent-purple/50"
                  }
                }}
              />
            ) : (
              <SignUp
                routing="path"
                path="/registrace"
                signInUrl="/prihlaseni"
                afterSignUpUrl="/"
                appearance={{
                  elements: {
                    formButtonPrimary: "bg-gradient-to-r from-agent-purple to-agent-blue hover:opacity-90",
                    card: "shadow-none",
                    headerTitle: "hidden",
                    headerSubtitle: "hidden",
                    socialButtonsBlockButton: "border border-purple-100 hover:border-agent-purple/50"
                  }
                }}
              />
            )}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default AuthPage;
