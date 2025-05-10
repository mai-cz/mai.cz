
import { createRoot } from 'react-dom/client'
import { ClerkProvider } from '@clerk/clerk-react'
import App from './App.tsx'
import './index.css'

// Use a direct publishable key instead of environment variable
// NOTE: This is a public key, safe to include in client-side code
const PUBLISHABLE_KEY = "pk_test_YWN0aXZlLXBpcGVmaXNoLTY5LmNsZXJrLmFjY291bnRzLmRldiQ" // Replace this with your actual Clerk publishable key

if (!PUBLISHABLE_KEY) {
  throw new Error("Missing Clerk Publishable Key. Please add a valid Clerk publishable key.")
}

createRoot(document.getElementById("root")!).render(
  <ClerkProvider publishableKey={PUBLISHABLE_KEY}>
    <App />
  </ClerkProvider>
);
