import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';

// Optimalizace pro rychlejší inicializaci a správné měření výkonu
const startTime = performance.now();

// Funkce pro měření výkonu aplikace v produkci
const reportWebVitals = () => {
  // Report time to interactive
  const timeToInteractive = performance.now() - startTime;
  console.log(`Time to interactive: ${Math.round(timeToInteractive)}ms`);
  
  // Web Vitals reporting - lze rozšířit o odesílání dat na analytický server
  setTimeout(() => {
    if ('PerformanceObserver' in window) {
      const observer = new PerformanceObserver((list) => {
        const entries = list.getEntries();
        entries.forEach((entry) => {
          console.log(`[Performance] ${entry.name}: ${Math.round(entry.startTime)}ms`);
        });
      });
      
      observer.observe({ type: 'largest-contentful-paint', buffered: true });
      observer.observe({ type: 'layout-shift', buffered: true });
      observer.observe({ type: 'first-input', buffered: true });
    }
  }, 0);
};

// Inicializace aplikace
const rootElement = document.getElementById('root');
if (!rootElement) throw new Error('Root element not found');

const root = createRoot(rootElement);

// Kontrola, zda je třeba odložit hydrataci pro lepší TTI
const shouldDeferHydration = !('requestIdleCallback' in window);

if (shouldDeferHydration) {
  // Standardní render
  root.render(<App />);
} else {
  // Odložení hydratace pro lepší First Contentful Paint
  window.requestIdleCallback(() => {
    root.render(<App />);
  }, { timeout: 2000 });
}

// Spuštění reportování výkonu v produkci
if (import.meta.env.PROD) {
  window.addEventListener('load', reportWebVitals);
}
