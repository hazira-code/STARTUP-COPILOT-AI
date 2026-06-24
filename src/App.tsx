import React, { useState } from "react";
import { LandingPage } from "./components/LandingPage";
import { AuthOverlay } from "./components/AuthOverlay";
import { Dashboard } from "./components/Dashboard";

export default function App() {
  const [user, setUser] = useState<{ name: string; email: string; avatar: string } | null>(null);
  const [showAuth, setShowAuth] = useState(false);

  const handleAuthSuccess = (loggedInUser: { name: string; email: string; avatar: string }) => {
    setUser(loggedInUser);
    setShowAuth(false);
  };

  const handleLogout = () => {
    setUser(null);
  };

  return (
    <div className="relative min-h-screen bg-gray-950 font-sans text-white overflow-x-hidden selection:bg-brand-purple/30 selection:text-white">
      {user ? (
        <Dashboard user={user} onLogout={handleLogout} />
      ) : (
        <LandingPage 
          onLaunch={() => setShowAuth(true)} 
          onOpenDemo={() => {
            // Instantly logs them in with elegant demo user variables
            setUser({
              name: "DEMO FOUNDER",
              email: "founder@unlimited.io",
              avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&fit=crop&q=80"
            });
          }}
        />
      )}

      {/* Holographic frosted auth overlay popup */}
      {showAuth && (
        <AuthOverlay 
          onSuccess={handleAuthSuccess} 
          onClose={() => setShowAuth(false)} 
        />
      )}
    </div>
  );
}
