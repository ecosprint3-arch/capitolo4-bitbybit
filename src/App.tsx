import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Terminal, 
  Palette, 
  LayoutGrid, 
  Zap,
  Monitor,
  Cpu,
  Globe,
  Database
} from 'lucide-react';
import { DATA } from './constants';
import VSCodeEnv from './components/VSCodeEnv';
import GraphicEnv from './components/GraphicEnv';
import OtherEnv from './components/OtherEnv';
import FrontiersEnv from './components/FrontiersEnv';
import { cn } from './lib/utils';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>(DATA[0].id);

  const activeSection = DATA.find(s => s.id === activeTab) || DATA[0];

  const renderEnvironment = () => {
    switch (activeTab) {
      case 'main-softwares':
        return <VSCodeEnv data={activeSection} />;
      case 'graphic-softwares':
        return <GraphicEnv data={activeSection} />;
      case 'other-softwares':
        return <OtherEnv data={activeSection} />;
      case 'new-frontiers':
        return <FrontiersEnv data={activeSection} />;
      default:
        return <VSCodeEnv data={activeSection} />;
    }
  };

  const getTabIcon = (id: string) => {
    switch (id) {
      case 'main-softwares': return <Terminal size={18} />;
      case 'graphic-softwares': return <Palette size={18} />;
      case 'other-softwares': return <LayoutGrid size={18} />;
      case 'new-frontiers': return <Zap size={18} />;
      default: return <Monitor size={18} />;
    }
  };

  return (
    <div className="min-h-screen bg-[#0f172a] text-slate-200 font-sans selection:bg-blue-500/30">
      {/* Main Container */}
      <div className="max-w-[1600px] mx-auto h-screen flex flex-col p-4 md:p-6 lg:p-8">
        
        {/* Top Navigation / Desktop Bar */}
        <header className="flex flex-col md:flex-row items-center justify-between mb-6 space-y-4 md:space-y-0">
          <div className="flex items-center space-x-4">
            <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-600/20">
              <Cpu className="text-white" size={24} />
            </div>
            <div>
              <h1 className="text-xl font-black tracking-tighter uppercase">Compendium<span className="text-blue-500">OS</span></h1>
              <p className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em]">Software & ICT Explorer v1.0</p>
            </div>
          </div>

          <nav className="flex bg-slate-800/50 p-1 rounded-2xl border border-slate-700/50 backdrop-blur-xl">
            {DATA.map((section) => (
              <button
                key={section.id}
                onClick={() => setActiveTab(section.id)}
                className={cn(
                  "flex items-center space-x-2 px-4 py-2 rounded-xl text-sm font-bold transition-all",
                  activeTab === section.id 
                    ? "bg-blue-600 text-white shadow-lg shadow-blue-600/20" 
                    : "text-slate-400 hover:text-slate-200 hover:bg-slate-700/50"
                )}
              >
                {getTabIcon(section.id)}
                <span className="hidden lg:inline">{section.title}</span>
              </button>
            ))}
          </nav>

          <div className="hidden xl:flex items-center space-x-6 text-[11px] font-bold text-slate-500 uppercase tracking-widest">
            <div className="flex items-center"><Globe size={14} className="mr-2 text-emerald-500" /> Network: Secure</div>
            <div className="flex items-center"><Database size={14} className="mr-2 text-blue-500" /> Data: Syncing</div>
          </div>
        </header>

        {/* Main Content Area / The "Screen" */}
        <main className="flex-grow relative rounded-3xl overflow-hidden shadow-2xl border border-slate-800 bg-slate-900/50 backdrop-blur-sm">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, scale: 0.98, filter: 'blur(10px)' }}
              animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
              exit={{ opacity: 0, scale: 1.02, filter: 'blur(10px)' }}
              transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
              className="absolute inset-0"
            >
              {renderEnvironment()}
            </motion.div>
          </AnimatePresence>
        </main>

        {/* Footer / Status Bar */}
        <footer className="mt-4 flex items-center justify-between text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em] px-2">
          <div className="flex items-center space-x-4">
            <span>System: Ready</span>
            <span className="w-1 h-1 bg-slate-700 rounded-full" />
            <span>Environment: {activeSection.title}</span>
          </div>
          <div className="flex items-center space-x-4">
            <span>© 2026 AIS-STUDIO</span>
            <span className="w-1 h-1 bg-slate-700 rounded-full" />
            <span>User: {activeTab.replace('-', '_')}</span>
          </div>
        </footer>
      </div>
    </div>
  );
}
