import React from 'react';
import { LayoutDashboard, MessageSquareText, Settings } from 'lucide-react';

interface NavigationProps {
  currentView: 'dashboard' | 'coach';
  setView: (view: 'dashboard' | 'coach') => void;
}

export const Navigation: React.FC<NavigationProps> = ({ currentView, setView }) => {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'coach', label: 'AI Coach', icon: MessageSquareText },
  ] as const;

  return (
    <nav className="fixed bottom-0 left-0 right-0 h-20 bg-zinc-950 border-t border-zinc-800 md:hidden z-50">
      <div className="grid grid-cols-2 h-full">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentView === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setView(item.id)}
              className="flex flex-col items-center justify-center gap-1 active:scale-95 transition-transform"
            >
              <div className={`p-1.5 rounded-xl transition-colors ${isActive ? 'bg-emerald-500/10' : ''}`}>
                <Icon 
                    size={24} 
                    className={`transition-colors ${isActive ? 'text-emerald-500' : 'text-zinc-500'}`} 
                    strokeWidth={isActive ? 2.5 : 2}
                />
              </div>
              <span className={`text-[10px] font-medium ${isActive ? 'text-emerald-500' : 'text-zinc-500'}`}>
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};

export const DesktopSidebar: React.FC<NavigationProps> = ({ currentView, setView }) => {
    // Only visible on MD+
    return (
        <aside className="hidden md:flex flex-col w-64 border-r border-zinc-800 bg-zinc-950 p-6">
            <div className="flex items-center gap-3 mb-10 px-2">
                <div className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center">
                    <span className="font-bold text-zinc-900">F</span>
                </div>
                <span className="font-bold text-xl tracking-tight text-white">FitGenius</span>
            </div>
            
            <nav className="space-y-2">
                 <button
                    onClick={() => setView('dashboard')}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                        currentView === 'dashboard' 
                        ? 'bg-zinc-900 text-emerald-400 shadow-sm border border-zinc-800' 
                        : 'text-zinc-400 hover:text-zinc-100 hover:bg-zinc-900/50'
                    }`}
                  >
                    <LayoutDashboard size={20} />
                    Dashboard
                  </button>
                  <button
                    onClick={() => setView('coach')}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                        currentView === 'coach' 
                        ? 'bg-zinc-900 text-emerald-400 shadow-sm border border-zinc-800' 
                        : 'text-zinc-400 hover:text-zinc-100 hover:bg-zinc-900/50'
                    }`}
                  >
                    <MessageSquareText size={20} />
                    AI Coach
                  </button>
            </nav>

            <div className="mt-auto">
                <div className="p-4 rounded-xl bg-gradient-to-br from-emerald-900/50 to-zinc-900 border border-emerald-900/50">
                    <h4 className="text-emerald-400 font-medium mb-1 text-sm">Pro Tip</h4>
                    <p className="text-xs text-zinc-400 leading-relaxed">
                        Track your weight daily for the most accurate AI adjustments.
                    </p>
                </div>
            </div>
        </aside>
    )
}
