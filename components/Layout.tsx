import React from 'react';
import { LayoutDashboard, PlusCircle, Play, History, Settings, Bot, Cpu } from 'lucide-react';
import { AppView } from '../types';

interface LayoutProps {
  currentView: AppView;
  onChangeView: (view: AppView) => void;
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ currentView, onChangeView, children }) => {
  const navItems = [
    { id: AppView.DASHBOARD, label: 'Dashboard', icon: LayoutDashboard },
    { id: AppView.BUILDER, label: 'Crew Builder', icon: PlusCircle },
    { id: AppView.RUNNER, label: 'Run Crew', icon: Play },
    { id: AppView.HISTORY, label: 'Run History', icon: History },
    { id: AppView.SETTINGS, label: 'Settings', icon: Settings },
  ];

  return (
    <div className="flex h-screen bg-gray-950 text-gray-100 overflow-hidden font-sans">
      {/* Sidebar */}
      <aside className="w-64 bg-gray-900 border-r border-gray-800 flex flex-col shadow-2xl z-10">
        <div className="p-6 flex items-center gap-3 border-b border-gray-800">
          <div className="bg-indigo-600 p-2 rounded-lg">
            <Cpu className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="font-bold text-lg leading-tight tracking-tight">CrewAI Manager</h1>
            <span className="text-xs text-indigo-400 font-mono uppercase tracking-wider">Pro Edition</span>
          </div>
        </div>

        <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => onChangeView(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group ${
                currentView === item.id
                  ? 'bg-indigo-600/10 text-indigo-400 border border-indigo-600/20'
                  : 'text-gray-400 hover:bg-gray-800 hover:text-white'
              }`}
            >
              <item.icon
                className={`w-5 h-5 transition-colors ${
                  currentView === item.id ? 'text-indigo-400' : 'text-gray-500 group-hover:text-white'
                }`}
              />
              <span className="font-medium">{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-gray-800">
          <div className="bg-gray-800/50 rounded-xl p-4 border border-gray-700/50">
            <div className="flex items-center gap-2 mb-2">
              <Bot className="w-4 h-4 text-emerald-400" />
              <span className="text-xs font-medium text-emerald-400">System Online</span>
            </div>
            <p className="text-xs text-gray-500">Gemini 2.5 Flash Ready</p>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col relative overflow-hidden">
        {/* Header pattern overlay */}
        <div className="absolute top-0 left-0 w-full h-64 bg-gradient-to-b from-indigo-900/10 to-transparent pointer-events-none" />
        
        <div className="flex-1 overflow-y-auto p-8 relative z-0 scroll-smooth">
          <div className="max-w-7xl mx-auto h-full">
            {children}
          </div>
        </div>
      </main>
    </div>
  );
};