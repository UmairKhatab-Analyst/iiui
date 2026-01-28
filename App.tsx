
import React, { useState } from 'react';
import { AppView } from './types.ts';
import ChatBox from './components/ChatBox.tsx';
import VoiceAssistant from './components/VoiceAssistant.tsx';
import Navigation from './components/Navigation.tsx';
import ResourcesView from './components/ResourcesView.tsx';
import AnalyticsView from './components/AnalyticsView.tsx';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<AppView>(AppView.CHAT);

  const renderView = () => {
    switch (currentView) {
      case AppView.CHAT:
        return (
          <ChatBox 
            onStartCall={() => setCurrentView(AppView.VOICE)} 
            onViewResources={() => setCurrentView(AppView.RESOURCES)}
          />
        );
      case AppView.VOICE:
        return <VoiceAssistant onBack={() => setCurrentView(AppView.CHAT)} />;
      case AppView.RESOURCES:
        return <ResourcesView onBack={() => setCurrentView(AppView.CHAT)} />;
      case AppView.ANALYTICS:
        return <AnalyticsView />;
      default:
        return <ChatBox onStartCall={() => setCurrentView(AppView.VOICE)} />;
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-slate-50">
      <header className="bg-emerald-900 text-white p-4 shadow-xl sticky top-0 z-50 border-b border-emerald-800">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4 group cursor-pointer" onClick={() => setCurrentView(AppView.CHAT)}>
            <div className="bg-white p-2 rounded-xl">
               <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8 text-emerald-900" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c0 2 2 3 6 3s6-1 6-3v-5"/></svg>
            </div>
            <div>
              <h1 className="text-xl font-serif font-bold tracking-tight">IIUI Intelligence</h1>
              <p className="text-emerald-300 text-[9px] font-black uppercase tracking-widest">Student Support Node</p>
            </div>
          </div>

          <div className="hidden lg:flex gap-4">
            {[
              { id: AppView.CHAT, label: 'Chat', icon: '💬' },
              { id: AppView.VOICE, label: 'Voice', icon: '🎙️' },
              { id: AppView.ANALYTICS, label: 'Insights', icon: '📊' },
              { id: AppView.RESOURCES, label: 'Portal', icon: '🔗' },
            ].map((item) => (
               <button 
                 key={item.id}
                 onClick={() => setCurrentView(item.id)}
                 className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${
                   currentView === item.id ? 'bg-emerald-800 text-white shadow-lg' : 'text-emerald-200 hover:text-white'
                 }`}
               >
                 {item.label}
               </button>
            ))}
          </div>
        </div>
      </header>

      <main className="flex-1 flex flex-col max-w-7xl mx-auto w-full p-4 md:p-8">
        <div className="bg-white rounded-[2rem] shadow-2xl flex-1 flex flex-col overflow-hidden border border-slate-200">
          {renderView()}
        </div>
      </main>

      <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-white">
        <Navigation currentView={currentView} setView={setCurrentView} />
      </div>
    </div>
  );
};

export default App;
