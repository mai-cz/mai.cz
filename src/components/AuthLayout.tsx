
import { useAuth } from "@clerk/clerk-react";
import { Navigate, Outlet } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";

export const AuthLayout = () => {
  const { isSignedIn, isLoaded } = useAuth();
  
  // Show loading state while Clerk loads
  if (!isLoaded) {
    return (
      <div className="flex h-screen w-screen items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-t-agent-purple" />
      </div>
    );
  }

  // Redirect to sign-in if not signed in
  if (!isSignedIn) {
    return <Navigate to="/prihlaseni" replace />;
  }

  // Show protected content if signed in
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

export default AuthLayout;
