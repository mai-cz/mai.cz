
import { useLocation } from "react-router-dom";
import { useEffect } from "react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Chyba: Uživatel se pokusil o přístup k neexistující stránce:",
      location.pathname
    );
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="text-center">
        <h1 className="text-4xl font-bold mb-4">404</h1>
        <p className="text-xl text-gray-600 mb-4">Jejda! Stránka nebyla nalezena</p>
        <a href="/" className="text-blue-500 hover:text-blue-700 underline">
          Zpět na hlavní stránku
        </a>
      </div>
    </div>
  );
};

export default NotFound;
