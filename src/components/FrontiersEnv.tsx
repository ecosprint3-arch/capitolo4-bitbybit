import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Zap, Cpu, Activity, Radio, Target, 
  Layers, ChevronRight, AlertCircle, 
  Eye, Brain, Factory, Printer, Plane, Maximize2,
  Info, X, Box, Settings, Play, Pause, 
  RefreshCw, Database, Network, Shield,
  Terminal, Share2, Search, Bell, Menu,
  Thermometer, Droplets, Wind, Gauge
} from 'lucide-react';
import { SectionData, SubSection } from '../constants';
import { cn } from '../lib/utils';

interface FrontiersEnvProps {
  data: SectionData;
}

const iconMap: Record<string, React.ReactNode> = {
  'industry-4-0': <Factory size={24} />,
  'medical-tech': <Activity size={24} />,
  'ai-ar': <Brain size={24} />,
};

export default function FrontiersEnv({ data }: FrontiersEnvProps) {
  const [activeNode, setActiveNode] = useState<SubSection>(data.subSections[0]);
  const [scanning, setScanning] = useState(true);
  const [demoMessage, setDemoMessage] = useState<string | null>(null);
  const [selectedSub, setSelectedSub] = useState<SubSection | null>(null);
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const showDemoInfo = (feature: string) => {
    setDemoMessage(`HUD ALERT: The "${feature}" module is currently in simulation mode. Real-time data stream is restricted to authorized personnel.`);
    setTimeout(() => setDemoMessage(null), 4000);
  };

  const renderSimulation = (sub: SubSection) => {
    switch (sub.id) {
      case 'industry-4-0':
        return (
          <div className="flex flex-col min-h-full bg-[#0a0a0a] text-[#00ff9f] font-mono p-6">
            <div className="flex justify-between items-center mb-6 border-b border-[#00ff9f]/20 pb-4">
              <div className="flex items-center space-x-3">
                <Factory size={20} className="animate-pulse" />
                <span className="text-sm font-black tracking-[0.2em] uppercase">Smart Factory Node // 0x42</span>
              </div>
              <div className="flex space-x-4 text-[10px]">
                <span className="flex items-center"><RefreshCw size={12} className="mr-1 animate-spin" /> SYNC_ACTIVE</span>
                <span className="text-white">Uptime: 124:12:08</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6 flex-grow">
              <div className="bg-black/40 border border-[#00ff9f]/20 p-4 rounded-lg relative overflow-hidden">
                <div className="text-[10px] opacity-50 mb-4 uppercase tracking-widest">3D_PRINT_STATUS</div>
                <div className="flex flex-col items-center justify-center py-8">
                  <Printer size={48} className="mb-4 opacity-20" />
                  <div className="w-full bg-[#00ff9f]/10 h-2 rounded-full overflow-hidden mb-2">
                    <motion.div 
                      animate={{ width: ['0%', '100%'] }}
                      transition={{ duration: 10, repeat: Infinity }}
                      className="h-full bg-[#00ff9f]" 
                    />
                  </div>
                  <div className="text-xs font-bold">PRINTING: TURBINE_BLADE_V3</div>
                  <div className="text-[10px] opacity-50 mt-1">EST_TIME: 02:44:12</div>
                </div>
              </div>

              <div className="bg-black/40 border border-[#00ff9f]/20 p-4 rounded-lg">
                <div className="text-[10px] opacity-50 mb-4 uppercase tracking-widest">DRONE_LOGISTICS</div>
                <div className="space-y-4">
                  {[
                    { id: 'DRN-01', status: 'DELIVERING', pos: 'ZONE_B' },
                    { id: 'DRN-02', status: 'CHARGING', pos: 'DOCK_4' },
                    { id: 'DRN-03', status: 'STANDBY', pos: 'ZONE_A' },
                  ].map((drone) => (
                    <div key={drone.id} className="flex items-center justify-between p-2 border border-[#00ff9f]/10 text-[10px]">
                      <div className="flex items-center">
                        <Plane size={14} className="mr-2 opacity-50" />
                        <span>{drone.id}</span>
                      </div>
                      <span className={cn(
                        "font-bold",
                        drone.status === 'DELIVERING' ? "text-yellow-500" : "text-[#00ff9f]/60"
                      )}>{drone.status}</span>
                      <span className="opacity-40">{drone.pos}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="col-span-2 bg-black/40 border border-[#00ff9f]/20 p-4 rounded-lg">
                <div className="text-[10px] opacity-50 mb-4 uppercase tracking-widest">IOT_SENSOR_NETWORK</div>
                <div className="grid grid-cols-4 gap-4">
                  {[
                    { label: 'TEMP', val: '24.2°C', icon: <Thermometer size={14} /> },
                    { label: 'HUMID', val: '42%', icon: <Droplets size={14} /> },
                    { label: 'VIBR', val: '0.02g', icon: <Activity size={14} /> },
                    { label: 'PRES', val: '1013hPa', icon: <Gauge size={14} /> },
                  ].map((s) => (
                    <div key={s.label} className="p-3 border border-[#00ff9f]/10 text-center">
                      <div className="flex justify-center mb-2 opacity-50">{s.icon}</div>
                      <div className="text-[8px] opacity-40 mb-1">{s.label}</div>
                      <div className="text-xs font-bold">{s.val}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-6 flex space-x-3">
              <button onClick={() => showDemoInfo('Factory Reset')} className="flex-grow py-3 bg-[#00ff9f] text-black text-xs font-black uppercase tracking-widest hover:bg-white transition-colors">INIT_FACTORY_RESET</button>
              <button onClick={() => showDemoInfo('Network Config')} className="px-6 py-3 border border-[#00ff9f] text-xs font-black uppercase tracking-widest hover:bg-[#00ff9f]/10 transition-colors">NET_CONFIG</button>
            </div>
          </div>
        );
      case 'medical-tech':
        return (
          <div className="flex flex-col min-h-full bg-[#050505] text-[#00ff9f] font-mono p-6">
            <div className="flex justify-between items-center mb-8">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-[#00ff9f]/10 border border-[#00ff9f] flex items-center justify-center">
                  <Brain size={24} />
                </div>
                <div>
                  <h3 className="text-lg font-black tracking-tighter uppercase">Neural Interface v2.1</h3>
                  <div className="text-[10px] opacity-50">PATIENT_ID: 0x882A_BETA</div>
                </div>
              </div>
              <div className="text-right">
                <div className="text-[10px] opacity-50 uppercase mb-1">Heart Rate</div>
                <div className="text-xl font-black flex items-center justify-end">
                  <Activity size={18} className="mr-2 text-red-500 animate-pulse" />
                  72 BPM
                </div>
              </div>
            </div>

            <div className="flex-grow grid grid-cols-3 gap-6">
              <div className="col-span-2 bg-black/40 border border-[#00ff9f]/20 p-6 rounded-xl relative overflow-hidden">
                <div className="absolute top-4 left-4 text-[10px] opacity-50 uppercase">Brain_Wave_Activity</div>
                <div className="w-full h-48 flex items-end space-x-1 pt-8">
                  {Array.from({ length: 40 }).map((_, i) => (
                    <motion.div 
                      key={i}
                      animate={{ height: [`${20 + Math.random() * 60}%`, `${10 + Math.random() * 80}%`, `${20 + Math.random() * 60}%`] }}
                      transition={{ duration: 2, repeat: Infinity, delay: i * 0.05 }}
                      className="flex-grow bg-[#00ff9f]/40"
                    />
                  ))}
                </div>
                <div className="mt-4 grid grid-cols-4 gap-2 text-[8px] text-center opacity-50">
                  <span>ALPHA</span><span>BETA</span><span>THETA</span><span>DELTA</span>
                </div>
              </div>

              <div className="space-y-4">
                <div className="bg-black/40 border border-[#00ff9f]/20 p-4 rounded-xl">
                  <div className="text-[10px] opacity-50 mb-4 uppercase">BCI_LINK_STATUS</div>
                  <div className="space-y-3">
                    <div className="flex justify-between text-[10px]"><span>SIGNAL_STRENGTH</span> <span className="text-white">98%</span></div>
                    <div className="flex justify-between text-[10px]"><span>LATENCY</span> <span className="text-white">2ms</span></div>
                    <div className="flex justify-between text-[10px]"><span>NEURAL_SYNC</span> <span className="text-emerald-500">OPTIMAL</span></div>
                  </div>
                </div>
                <div className="bg-black/40 border border-[#00ff9f]/20 p-4 rounded-xl">
                  <div className="text-[10px] opacity-50 mb-4 uppercase">LASIK_CALIBRATION</div>
                  <div className="flex items-center justify-center py-2">
                    <Eye size={32} className="text-[#00ff9f] animate-pulse" />
                  </div>
                  <div className="text-[10px] text-center mt-2">READY_FOR_PROCEDURE</div>
                </div>
              </div>
            </div>

            <div className="mt-8 flex space-x-4">
              <button onClick={() => showDemoInfo('Start Procedure')} className="flex-grow py-4 bg-red-600 text-white text-xs font-black uppercase tracking-[0.3em] hover:bg-red-700 transition-colors">START_NEURO_SYNC</button>
              <button onClick={() => showDemoInfo('Emergency Shutdown')} className="px-8 py-4 border border-red-600 text-red-600 text-xs font-black uppercase tracking-widest hover:bg-red-600/10 transition-colors">ABORT</button>
            </div>
          </div>
        );
      case 'ai-ar':
        return (
          <div className="flex flex-col min-h-full bg-[#0a0a0a] text-[#00ff9f] font-mono p-6">
            <div className="flex items-center justify-between mb-8 bg-[#00ff9f]/5 p-4 border border-[#00ff9f]/20">
              <div className="flex items-center space-x-4">
                <Cpu size={24} className="text-[#00ff9f]" />
                <div>
                  <div className="text-xs font-black uppercase tracking-widest">AI Vision Engine v4.0</div>
                  <div className="text-[10px] opacity-50">MODE: AUGMENTED_REALITY_HUD</div>
                </div>
              </div>
              <div className="flex space-x-2">
                <div className="w-2 h-2 bg-[#00ff9f] rounded-full animate-pulse" />
                <div className="w-2 h-2 bg-[#00ff9f] rounded-full animate-pulse delay-75" />
                <div className="w-2 h-2 bg-[#00ff9f] rounded-full animate-pulse delay-150" />
              </div>
            </div>

            <div className="flex-grow relative bg-black border border-[#00ff9f]/20 rounded-lg overflow-hidden group">
              {/* Mock AR Viewport */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-full h-full bg-[radial-gradient(circle_at_center,_#1a1a1a_0%,_#000_100%)] flex items-center justify-center relative">
                  <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(#00ff9f 1px, transparent 1px)', backgroundSize: '30px 30px' }} />
                  
                  {/* Object Detection Boxes */}
                  <motion.div 
                    animate={{ scale: [1, 1.05, 1], x: [0, 10, 0] }}
                    transition={{ duration: 4, repeat: Infinity }}
                    className="absolute top-1/4 left-1/4 w-32 h-32 border-2 border-[#00ff9f] flex flex-col"
                  >
                    <div className="bg-[#00ff9f] text-black text-[8px] font-bold px-1 self-start">OBJECT: HUMAN [98%]</div>
                  </motion.div>

                  <motion.div 
                    animate={{ scale: [1, 0.95, 1], x: [0, -15, 0] }}
                    transition={{ duration: 5, repeat: Infinity }}
                    className="absolute bottom-1/3 right-1/4 w-48 h-24 border-2 border-yellow-500 flex flex-col"
                  >
                    <div className="bg-yellow-500 text-black text-[8px] font-bold px-1 self-start">OBJECT: VEHICLE [84%]</div>
                  </motion.div>

                  <div className="relative">
                    <Maximize2 size={64} className="text-[#00ff9f]/20 animate-pulse" />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <Target size={32} className="text-[#00ff9f] animate-spin-slow" />
                    </div>
                  </div>
                </div>
              </div>

              {/* AR HUD Data */}
              <div className="absolute top-4 right-4 space-y-2">
                <div className="bg-black/80 p-3 border border-[#00ff9f]/20 text-[9px]">
                  <div className="text-[#00ff9f] mb-1 uppercase font-bold">Neural Net Load</div>
                  <div className="flex items-center">
                    <div className="flex-grow h-1 bg-[#00ff9f]/10 mr-2">
                      <div className="w-3/4 h-full bg-[#00ff9f]" />
                    </div>
                    <span>75%</span>
                  </div>
                </div>
                <div className="bg-black/80 p-3 border border-[#00ff9f]/20 text-[9px]">
                  <div className="text-[#00ff9f] mb-1 uppercase font-bold">AR Overlay Opacity</div>
                  <div className="flex items-center">
                    <div className="flex-grow h-1 bg-[#00ff9f]/10 mr-2">
                      <div className="w-1/2 h-full bg-[#00ff9f]" />
                    </div>
                    <span>50%</span>
                  </div>
                </div>
              </div>

              <div className="absolute bottom-4 left-4 flex space-x-4">
                <div className="flex items-center space-x-2 bg-black/80 p-2 border border-[#00ff9f]/20 rounded">
                  <Layers size={14} className="text-[#00ff9f]" />
                  <span className="text-[10px] font-bold">LAYERS: 128</span>
                </div>
                <div className="flex items-center space-x-2 bg-black/80 p-2 border border-[#00ff9f]/20 rounded">
                  <Network size={14} className="text-[#00ff9f]" />
                  <span className="text-[10px] font-bold">NODE: EDGE_01</span>
                </div>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-3 gap-4">
              <button onClick={() => showDemoInfo('Toggle AR')} className="py-3 border border-[#00ff9f] text-[10px] font-black uppercase hover:bg-[#00ff9f]/10 transition-colors">TOGGLE_AR_HUD</button>
              <button onClick={() => showDemoInfo('Train Model')} className="py-3 bg-[#00ff9f] text-black text-[10px] font-black uppercase hover:bg-white transition-colors">TRAIN_MODEL</button>
              <button onClick={() => showDemoInfo('Export Data')} className="py-3 border border-[#00ff9f] text-[10px] font-black uppercase hover:bg-[#00ff9f]/10 transition-colors">EXPORT_WEIGHTS</button>
            </div>
          </div>
        );
      default:
        return (
          <div className="flex items-center justify-center h-full text-[#00ff9f]/40 italic">
            Simulation for {sub.title} is currently offline.
          </div>
        );
    }
  };

  return (
    <div className="h-full w-full bg-[#050505] text-[#00ff9f] font-mono overflow-hidden rounded-lg border border-[#00ff9f]/20 relative">
      
      {/* Demo Message Toast */}
      <AnimatePresence>
        {demoMessage && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.5, x: '-50%' }}
            animate={{ opacity: 1, scale: 1, x: '-50%' }}
            exit={{ opacity: 0, scale: 0.5, x: '-50%' }}
            className="absolute top-24 left-1/2 z-50 bg-black/80 text-[#00ff9f] px-6 py-4 rounded-none border-2 border-[#00ff9f] shadow-[0_0_30px_rgba(0,255,159,0.3)] flex items-center space-x-4 text-xs max-w-md backdrop-blur-xl"
          >
            <AlertCircle size={20} className="flex-shrink-0 animate-pulse" />
            <div className="flex flex-col">
              <span className="font-black uppercase tracking-widest text-[10px] mb-1">System Notification</span>
              <span className="opacity-80 leading-relaxed">{demoMessage}</span>
            </div>
            <button onClick={() => setDemoMessage(null)} className="ml-2 hover:bg-[#00ff9f]/20 p-1 rounded">
              <X size={14} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Simulation Modal */}
      <AnimatePresence>
        {selectedSub && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex items-center justify-center p-4 md:p-12 bg-black/90 backdrop-blur-sm"
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="w-full max-w-5xl h-full max-h-[800px] bg-black rounded-none shadow-[0_0_50px_rgba(0,255,159,0.2)] overflow-hidden flex flex-col border-2 border-[#00ff9f]"
            >
              <div className="bg-[#00ff9f]/5 px-6 py-4 flex justify-between items-center border-b border-[#00ff9f]/20">
                <div className="flex items-center space-x-4">
                  <div className="w-10 h-10 bg-[#00ff9f] text-black flex items-center justify-center">
                    {iconMap[selectedSub.id]}
                  </div>
                  <div>
                    <span className="font-black text-white uppercase tracking-widest">{selectedSub.title}</span>
                    <div className="text-[10px] text-[#00ff9f] opacity-50">EXPERIMENTAL_SIMULATION_ACTIVE</div>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <button onClick={() => showDemoInfo('Terminal')} className="p-2 hover:bg-[#00ff9f]/10 rounded text-[#00ff9f]/60"><Terminal size={18} /></button>
                  <button onClick={() => setSelectedSub(null)} className="p-2 hover:bg-red-500/10 rounded text-red-500 transition-colors"><X size={24} /></button>
                </div>
              </div>
              <div className="flex-grow overflow-y-auto custom-scrollbar">
                {renderSimulation(selectedSub)}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* HUD Overlay */}
      <div className="absolute inset-0 pointer-events-none border-[20px] border-transparent border-t-[#00ff9f]/5 border-b-[#00ff9f]/5 z-10" />
      
      {/* Scanline Effect */}
      <div className="absolute inset-0 pointer-events-none bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] z-20 bg-[length:100%_2px,3px_100%]" />

      {/* Background Grid */}
      <div className="absolute inset-0 opacity-10" style={{ 
        backgroundImage: 'linear-gradient(#00ff9f 1px, transparent 1px), linear-gradient(90deg, #00ff9f 1px, transparent 1px)',
        backgroundSize: '40px 40px'
      }} />

      {/* Main Content */}
      <div className="relative z-30 flex h-full">
        {/* Left HUD Panel */}
        <div className="w-80 border-r border-[#00ff9f]/20 bg-black/40 backdrop-blur-md p-6 flex flex-col">
          <div className="flex items-center space-x-2 mb-8 cursor-pointer" onClick={() => showDemoInfo('System Status')}>
            <div className="w-3 h-3 bg-[#00ff9f] animate-pulse rounded-full" />
            <span className="text-xs font-bold tracking-[0.3em] uppercase">System Online</span>
          </div>

          <h1 className="text-2xl font-black mb-12 leading-none">
            NEW <br />
            <span className="text-white">FRONTIERS</span> <br />
            OF ICT
          </h1>

          <div className="space-y-4 flex-grow overflow-y-auto custom-scrollbar pr-2">
            {data.subSections.map((sub) => (
              <div
                key={sub.id}
                onClick={() => setActiveNode(sub)}
                className={cn(
                  "group cursor-pointer p-4 border transition-all relative overflow-hidden",
                  activeNode.id === sub.id 
                    ? "bg-[#00ff9f]/10 border-[#00ff9f] text-white" 
                    : "bg-transparent border-[#00ff9f]/20 hover:border-[#00ff9f]/60"
                )}
              >
                {activeNode.id === sub.id && (
                  <motion.div 
                    layoutId="active-glow"
                    className="absolute inset-0 bg-[#00ff9f]/5"
                  />
                )}
                <div className="flex items-center justify-between relative z-10">
                  <div className="flex items-center space-x-3">
                    <div className={cn(
                      "transition-colors",
                      activeNode.id === sub.id ? "text-[#00ff9f]" : "text-[#00ff9f]/40"
                    )}>
                      {iconMap[sub.id]}
                    </div>
                    <span className="text-sm font-bold tracking-tighter">{sub.title}</span>
                  </div>
                  <ChevronRight size={16} className={cn(
                    "transition-transform",
                    activeNode.id === sub.id ? "rotate-90 text-[#00ff9f]" : "opacity-20"
                  )} />
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 pt-8 border-t border-[#00ff9f]/20 cursor-pointer" onClick={() => showDemoInfo('Core Temperature')}>
            <div className="flex items-center justify-between text-[10px] opacity-50 mb-2">
              <span>CORE_TEMP</span>
              <span>32°C</span>
            </div>
            <div className="w-full h-1 bg-[#00ff9f]/10 rounded-full overflow-hidden">
              <motion.div 
                animate={{ width: ['20%', '80%', '40%', '90%'] }}
                transition={{ duration: 5, repeat: Infinity }}
                className="h-full bg-[#00ff9f]" 
              />
            </div>
          </div>
        </div>

        {/* Right Visualization Area */}
        <div className="flex-grow relative flex flex-col">
          {/* Top Status Bar */}
          <div className="h-12 border-b border-[#00ff9f]/20 flex items-center px-8 justify-between text-[10px] tracking-widest">
            <div className="flex space-x-8">
              <span className="flex items-center cursor-pointer hover:text-white transition-colors" onClick={() => showDemoInfo('Target Lock')}><Target size={12} className="mr-2" /> TARGET_LOCK: ENABLED</span>
              <span className="flex items-center cursor-pointer hover:text-white transition-colors" onClick={() => showDemoInfo('Signal Status')}><Radio size={12} className="mr-2" /> SIGNAL: 5G_ULTRA</span>
            </div>
            <div className="flex space-x-4">
              <span className="text-white">UTC: {new Date().toLocaleTimeString()}</span>
            </div>
          </div>

          {/* Main Visualizer */}
          <div className="flex-grow flex items-center justify-center p-12 relative overflow-y-auto custom-scrollbar">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeNode.id}
                initial={{ opacity: 0, scale: 0.8, filter: 'blur(20px)' }}
                animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                exit={{ opacity: 0, scale: 1.2, filter: 'blur(20px)' }}
                className="max-w-2xl w-full"
              >
                <div className="relative">
                  {/* Decorative HUD circles */}
                  <div className="absolute -inset-20 border border-[#00ff9f]/10 rounded-full animate-[spin_20s_linear_infinite]" />
                  <div className="absolute -inset-10 border border-[#00ff9f]/20 rounded-full animate-[spin_15s_linear_infinite_reverse]" />
                  
                  <div className="bg-black/60 border border-[#00ff9f] p-12 backdrop-blur-xl relative">
                    <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-[#00ff9f]" />
                    <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-[#00ff9f]" />
                    <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-[#00ff9f]" />
                    <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-[#00ff9f]" />

                    <div className="flex items-center mb-8">
                      <div className="p-3 bg-[#00ff9f] text-black mr-6">
                        {iconMap[activeNode.id]}
                      </div>
                      <div>
                        <h2 className="text-3xl font-black tracking-tighter text-white uppercase">{activeNode.title}</h2>
                        <div className="flex items-center text-[10px] text-[#00ff9f] mt-1">
                          <Zap size={10} className="mr-1" /> DATA_STREAM_ACTIVE
                        </div>
                      </div>
                    </div>

                    <div className="flex-grow overflow-y-auto custom-scrollbar pr-4 mb-12 max-h-[40vh]">
                      <p className="text-xl leading-relaxed text-[#00ff9f]/80">
                        {activeNode.content}
                      </p>
                    </div>

                    <div className="grid grid-cols-3 gap-4">
                      {activeNode.id === 'industry-4-0' && (
                        <>
                          <div onClick={() => setSelectedSub(activeNode)} className="p-3 border border-[#00ff9f]/20 flex flex-col items-center cursor-pointer hover:bg-[#00ff9f]/10 transition-colors">
                            <Printer size={20} className="mb-2" />
                            <span className="text-[10px]">OPEN_SIM</span>
                          </div>
                          <div onClick={() => showDemoInfo('Drones')} className="p-3 border border-[#00ff9f]/20 flex flex-col items-center cursor-pointer hover:bg-[#00ff9f]/10 transition-colors">
                            <Plane size={20} className="mb-2" />
                            <span className="text-[10px]">DRONES</span>
                          </div>
                          <div onClick={() => showDemoInfo('IoT Core')} className="p-3 border border-[#00ff9f]/20 flex flex-col items-center cursor-pointer hover:bg-[#00ff9f]/10 transition-colors">
                            <Cpu size={20} className="mb-2" />
                            <span className="text-[10px]">IOT_CORE</span>
                          </div>
                        </>
                      )}
                      {activeNode.id === 'medical-tech' && (
                        <>
                          <div onClick={() => setSelectedSub(activeNode)} className="p-3 border border-[#00ff9f]/20 flex flex-col items-center cursor-pointer hover:bg-[#00ff9f]/10 transition-colors">
                            <Eye size={20} className="mb-2" />
                            <span className="text-[10px]">OPEN_SIM</span>
                          </div>
                          <div onClick={() => showDemoInfo('BCI Link')} className="p-3 border border-[#00ff9f]/20 flex flex-col items-center cursor-pointer hover:bg-[#00ff9f]/10 transition-colors">
                            <Brain size={20} className="mb-2" />
                            <span className="text-[10px]">BCI_LINK</span>
                          </div>
                          <div onClick={() => showDemoInfo('Neuro Tech')} className="p-3 border border-[#00ff9f]/20 flex flex-col items-center cursor-pointer hover:bg-[#00ff9f]/10 transition-colors">
                            <Activity size={20} className="mb-2" />
                            <span className="text-[10px]">NEURO</span>
                          </div>
                        </>
                      )}
                      {activeNode.id === 'ai-ar' && (
                        <>
                          <div onClick={() => setSelectedSub(activeNode)} className="p-3 border border-[#00ff9f]/20 flex flex-col items-center cursor-pointer hover:bg-[#00ff9f]/10 transition-colors">
                            <Cpu size={20} className="mb-2" />
                            <span className="text-[10px]">OPEN_SIM</span>
                          </div>
                          <div onClick={() => showDemoInfo('Neural Net')} className="p-3 border border-[#00ff9f]/20 flex flex-col items-center cursor-pointer hover:bg-[#00ff9f]/10 transition-colors">
                            <Layers size={20} className="mb-2" />
                            <span className="text-[10px]">NEURAL_NET</span>
                          </div>
                          <div onClick={() => showDemoInfo('AR HUD')} className="p-3 border border-[#00ff9f]/20 flex flex-col items-center cursor-pointer hover:bg-[#00ff9f]/10 transition-colors">
                            <Maximize2 size={20} className="mb-2" />
                            <span className="text-[10px]">AR_HUD</span>
                          </div>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Bottom Alert Bar */}
          <div className="h-12 border-t border-[#00ff9f]/20 bg-[#00ff9f]/5 flex items-center px-8 cursor-pointer" onClick={() => showDemoInfo('System Warning')}>
            <AlertCircle size={14} className="mr-2 animate-pulse" />
            <span className="text-[10px] tracking-widest uppercase">Warning: Innovation levels exceeding safety parameters...</span>
          </div>
        </div>
      </div>
    </div>
  );
}
