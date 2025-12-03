import React, { useState, useEffect } from 'react';
import { Onboarding } from './components/Onboarding';
import { Dashboard } from './components/Dashboard';
import { AICoach } from './components/AICoach';
import { Navigation, DesktopSidebar } from './components/Navigation';
import { UserProfile } from './types';
import { Download, Share2 } from 'lucide-react';

const STORAGE_KEY = 'fitgenius_user_profile';

const App: React.FC = () => {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [currentView, setCurrentView] = useState<'dashboard' | 'coach'>('dashboard');
  const [installPrompt, setInstallPrompt] = useState<any>(null);

  useEffect(() => {
    // Load profile from local storage
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        setUser(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse user profile", e);
      }
    }

    // PWA Install Prompt Listener
    window.addEventListener('beforeinstallprompt', (e) => {
        e.preventDefault();
        setInstallPrompt(e);
    });
  }, []);

  const handleOnboardingComplete = (profile: UserProfile) => {
    setUser(profile);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
  };

  const handleInstallClick = () => {
    if (installPrompt) {
        installPrompt.prompt();
        installPrompt.userChoice.then((choiceResult: { outcome: string }) => {
            if (choiceResult.outcome === 'accepted') {
                console.log('User accepted the install prompt');
            }
            setInstallPrompt(null);
        });
    } else {
        alert("To install, tap 'Share' then 'Add to Home Screen' (iOS) or use your browser menu (Android).");
    }
  };

  if (!user) {
    return <Onboarding onComplete={handleOnboardingComplete} />;
  }

  return (
    <div className="flex h-screen bg-zinc-950 text-zinc-100 overflow-hidden">
      {/* Sidebar for Desktop */}
      <DesktopSidebar currentView={currentView} setView={setCurrentView} />

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col h-full overflow-hidden relative">
        
        {/* Top Header Mobile (and Desktop actions) */}
        <header className="h-16 border-b border-zinc-800 bg-zinc-950/80 backdrop-blur-md flex items-center justify-between px-6 shrink-0 z-40">
           <div className="md:hidden flex items-center gap-2">
                <div className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center">
                    <span className="font-bold text-zinc-900">F</span>
                </div>
                <span className="font-bold text-lg">FitGenius</span>
           </div>
           
           <div className="hidden md:block">
               {/* Spacer for desktop alignment if needed */}
           </div>

           <div className="flex items-center gap-3">
               <button 
                onClick={handleInstallClick}
                className="p-2 text-zinc-400 hover:text-emerald-400 hover:bg-zinc-800 rounded-lg transition-colors"
                title="Install App"
               >
                 <Download size={20} />
               </button>
               <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-emerald-500 to-teal-400 border-2 border-zinc-800 flex items-center justify-center text-zinc-950 font-bold text-xs">
                 {user.name.charAt(0)}
               </div>
           </div>
        </header>

        {/* Scrollable View Content */}
        <div className="flex-1 overflow-y-auto no-scrollbar">
            <div className="p-4 md:p-8 max-w-5xl mx-auto pb-24 md:pb-8">
                {currentView === 'dashboard' ? (
                    <Dashboard user={user} />
                ) : (
                    <AICoach user={user} />
                )}
            </div>
        </div>
      </main>

      {/* Mobile Navigation */}
      <Navigation currentView={currentView} setView={setCurrentView} />
    </div>
  );
};

export default App;
