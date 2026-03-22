import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Navigation, Globe, Monitor, Home, Cpu, Briefcase, 
  GraduationCap, ArrowRight, ExternalLink, MapPin, 
  Wifi, Zap, ShieldCheck, Info, X, ChevronRight,
  Maximize2, Minimize2, Play, Pause, SkipForward, Plus,
  Settings, User, Bell, Search, Menu,
  Thermometer, Lightbulb, Lock, Camera,
  Activity, BarChart3, PieChart, Users,
  Code, Eye, Smartphone, Laptop,
  Gamepad2, Layers, Box, Compass,
  Signal, Satellite, Clock, AlertTriangle
} from 'lucide-react';
import { SectionData, SubSection } from '../constants';
import { cn } from '../lib/utils';

interface OtherEnvProps {
  data: SectionData;
}

const iconMap: Record<string, React.ReactNode> = {
  'gps': <Navigation className="text-blue-500" />,
  'vr-games': <Monitor className="text-purple-500" />,
  'web-creation': <Globe className="text-emerald-500" />,
  'domotica': <Home className="text-orange-500" />,
  'industrial': <Cpu className="text-slate-500" />,
  'business': <Briefcase className="text-indigo-500" />,
  'elearning': <GraduationCap className="text-rose-500" />,
};

export default function OtherEnv({ data }: OtherEnvProps) {
  const [demoMessage, setDemoMessage] = useState<string | null>(null);
  const [selectedSub, setSelectedSub] = useState<SubSection | null>(null);
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const showDemoInfo = (feature: string) => {
    setDemoMessage(`The "${feature}" module is for demonstration purposes. In a real-world scenario, this would connect to live APIs or control systems.`);
    setTimeout(() => setDemoMessage(null), 4000);
  };

  const renderSimulation = (sub: SubSection) => {
    switch (sub.id) {
      case 'gps':
        return (
          <div className="flex flex-col min-h-full bg-slate-900 text-white font-mono p-4">
            <div className="flex justify-between items-center mb-4 border-b border-white/10 pb-2">
              <div className="flex items-center space-x-2">
                <Satellite size={16} className="text-blue-400 animate-pulse" />
                <span className="text-xs font-bold uppercase tracking-widest">GPS Navigation System v4.2</span>
              </div>
              <div className="flex items-center space-x-4 text-[10px]">
                <div className="flex items-center"><Signal size={12} className="mr-1 text-green-500" /> 5/5</div>
                <div className="flex items-center"><Clock size={12} className="mr-1" /> {currentTime.toLocaleTimeString()}</div>
              </div>
            </div>
            <div className="flex-grow relative bg-slate-800 rounded-lg overflow-hidden border border-white/5 min-h-[400px]">
              {/* Mock Map Background */}
              <img 
                src="https://picsum.photos/seed/map42/1200/800?blur=2" 
                alt="Map" 
                className="absolute inset-0 w-full h-full object-cover opacity-40"
                referrerPolicy="no-referrer"
              />
              {/* Mock Map Grid */}
              <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle, #334155 1px, transparent 1px)', backgroundSize: '20px 20px' }} />
              <div className="absolute inset-0 flex items-center justify-center">
                <motion.div 
                  animate={{ 
                    x: [0, 20, -10, 0],
                    y: [0, -15, 10, 0]
                  }}
                  transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
                  className="relative"
                >
                  <div className="w-64 h-64 rounded-full border border-blue-500/30 animate-[ping_3s_infinite]" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Navigation size={32} className="text-blue-500 transform rotate-45 drop-shadow-[0_0_8px_rgba(59,130,246,0.8)]" />
                  </div>
                </motion.div>
              </div>
              {/* Map UI Overlays */}
              <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-md p-3 rounded-lg border border-white/10">
                <div className="text-[10px] text-blue-400 mb-1 uppercase">Coordinates</div>
                <div className="text-xs font-bold">45.4642° N, 9.1900° E</div>
                <div className="mt-2 text-[10px] text-emerald-400 mb-1 uppercase">Speed</div>
                <div className="text-xs font-bold">54 km/h</div>
              </div>
              <div className="absolute bottom-4 right-4 flex flex-col space-y-2">
                <button onClick={() => showDemoInfo('Zoom In')} className="w-8 h-8 bg-black/60 rounded flex items-center justify-center hover:bg-black/80"><Plus size={16} /></button>
                <button onClick={() => showDemoInfo('Zoom Out')} className="w-8 h-8 bg-black/60 rounded flex items-center justify-center hover:bg-black/80"><Minimize2 size={16} /></button>
                <button onClick={() => showDemoInfo('Recenter')} className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center hover:bg-blue-700"><Compass size={16} /></button>
              </div>
            </div>
            <div className="mt-4 grid grid-cols-3 gap-2">
              <div className="bg-white/5 p-2 rounded border border-white/5 text-center">
                <div className="text-[8px] uppercase opacity-50">Satellites</div>
                <div className="text-xs font-bold">12 Active</div>
              </div>
              <div className="bg-white/5 p-2 rounded border border-white/5 text-center">
                <div className="text-[8px] uppercase opacity-50">Accuracy</div>
                <div className="text-xs font-bold">± 2.4m</div>
              </div>
              <div className="bg-white/5 p-2 rounded border border-white/5 text-center">
                <div className="text-[8px] uppercase opacity-50">Altitude</div>
                <div className="text-xs font-bold">122m</div>
              </div>
            </div>
          </div>
        );
      case 'vr-games':
        return (
          <div className="flex flex-col min-h-full bg-black text-white p-4">
            <div className="flex justify-between items-center mb-4">
              <div className="flex items-center space-x-2">
                <Gamepad2 size={18} className="text-purple-500" />
                <span className="text-xs font-bold uppercase tracking-widest">VR Engine Runtime (Cardboard Mode)</span>
              </div>
              <div className="flex space-x-2">
                <div className="px-2 py-0.5 bg-purple-500/20 rounded text-[9px] font-bold text-purple-400 uppercase">60 FPS</div>
                <div className="px-2 py-0.5 bg-emerald-500/20 rounded text-[9px] font-bold text-emerald-400 uppercase">Latency: 12ms</div>
              </div>
            </div>
            <div className="flex-grow relative bg-slate-900 rounded-xl overflow-hidden group min-h-[400px]">
              {/* Split Screen View */}
              <div className="absolute inset-0 flex">
                {/* Left Eye */}
                <div className="w-1/2 h-full border-r border-white/5 flex items-center justify-center relative overflow-hidden">
                  <div className="w-64 h-64 rounded-full bg-slate-800 border-4 border-purple-500/20 flex items-center justify-center overflow-hidden">
                    <div className="relative w-32 h-32 perspective-1000">
                      <motion.div 
                        animate={{ rotateY: 360, rotateX: 20 }}
                        transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                        className="w-full h-full border-2 border-purple-500/50 rounded-lg flex items-center justify-center bg-purple-500/10"
                      >
                        <Box size={40} className="text-purple-400" />
                      </motion.div>
                    </div>
                  </div>
                  <div className="absolute top-4 left-4 text-[8px] text-purple-400 font-bold">LEFT_EYE_RENDER</div>
                </div>
                {/* Right Eye */}
                <div className="w-1/2 h-full flex items-center justify-center relative overflow-hidden">
                  <div className="w-64 h-64 rounded-full bg-slate-800 border-4 border-purple-500/20 flex items-center justify-center overflow-hidden">
                    <div className="relative w-32 h-32 perspective-1000">
                      <motion.div 
                        animate={{ rotateY: 360, rotateX: 20 }}
                        transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                        className="w-full h-full border-2 border-purple-500/50 rounded-lg flex items-center justify-center bg-purple-500/10"
                      >
                        <Box size={40} className="text-purple-400" />
                      </motion.div>
                    </div>
                  </div>
                  <div className="absolute top-4 left-4 text-[8px] text-purple-400 font-bold">RIGHT_EYE_RENDER</div>
                </div>
              </div>
              {/* VR HUD Overlay */}
              <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
                <div className="w-1 h-12 bg-white/10 rounded-full" />
              </div>
            </div>
            <div className="mt-4 flex justify-center space-x-4">
              <button onClick={() => showDemoInfo('Calibrate')} className="px-4 py-2 bg-purple-600 rounded-lg text-xs font-bold hover:bg-purple-700 transition-colors">CALIBRATE SENSORS</button>
              <button onClick={() => showDemoInfo('Settings')} className="px-4 py-2 bg-white/10 rounded-lg text-xs font-bold hover:bg-white/20 transition-colors">ENGINE SETTINGS</button>
            </div>
          </div>
        );
      case 'web-creation':
        return (
          <div className="flex flex-col min-h-full bg-[#1e1e1e] text-white">
            <div className="flex items-center bg-[#2d2d2d] px-4 py-2 space-x-4 border-b border-black">
              <div className="flex space-x-1.5">
                <div className="w-3 h-3 rounded-full bg-red-500" />
                <div className="w-3 h-3 rounded-full bg-yellow-500" />
                <div className="w-3 h-3 rounded-full bg-green-500" />
              </div>
              <div className="flex-grow flex items-center bg-[#1e1e1e] rounded px-3 py-1 text-[10px] text-gray-400">
                <Globe size={12} className="mr-2" />
                https://my-awesome-project.web
              </div>
              <div className="flex space-x-2">
                <button onClick={() => showDemoInfo('Desktop View')} className="p-1 hover:bg-white/10 rounded"><Laptop size={14} /></button>
                <button onClick={() => showDemoInfo('Mobile View')} className="p-1 hover:bg-white/10 rounded"><Smartphone size={14} /></button>
              </div>
            </div>
            <div className="flex-grow flex">
              {/* Mock Code Editor */}
              <div className="w-1/2 border-r border-black p-4 font-mono text-xs">
                <div className="flex items-center mb-4 text-gray-500">
                  <Code size={14} className="mr-2" />
                  <span>index.html</span>
                </div>
                <div className="space-y-1">
                  <div className="flex"><span className="w-6 text-gray-600">1</span> <span className="text-blue-400">&lt;!DOCTYPE html&gt;</span></div>
                  <div className="flex"><span className="w-6 text-gray-600">2</span> <span className="text-blue-400">&lt;html&gt;</span></div>
                  <div className="flex"><span className="w-6 text-gray-600">3</span> <span className="ml-4 text-blue-400">&lt;head&gt;</span></div>
                  <div className="flex"><span className="w-6 text-gray-600">4</span> <span className="ml-8 text-blue-400">&lt;title&gt;</span>My App<span className="text-blue-400">&lt;/title&gt;</span></div>
                  <div className="flex"><span className="w-6 text-gray-600">5</span> <span className="ml-4 text-blue-400">&lt;/head&gt;</span></div>
                  <div className="flex"><span className="w-6 text-gray-600">6</span> <span className="ml-4 text-blue-400">&lt;body&gt;</span></div>
                  <div className="flex"><span className="w-6 text-gray-600">7</span> <span className="ml-8 text-blue-400">&lt;h1&gt;</span>Hello World<span className="text-blue-400">&lt;/h1&gt;</span></div>
                  <div className="flex"><span className="w-6 text-gray-600">8</span> <span className="ml-4 text-blue-400">&lt;/body&gt;</span></div>
                  <div className="flex"><span className="w-6 text-gray-600">9</span> <span className="text-blue-400">&lt;/html&gt;</span></div>
                </div>
              </div>
              {/* Mock Preview */}
              <div className="w-1/2 bg-white text-black p-8 flex flex-col items-center justify-center text-center">
                <div className="w-16 h-16 bg-blue-600 rounded-2xl mb-4 flex items-center justify-center text-white">
                  <Zap size={32} />
                </div>
                <h1 className="text-2xl font-black mb-2">Hello World</h1>
                <p className="text-gray-500 text-sm">Welcome to your new website created with our visual builder.</p>
                <button className="mt-6 px-4 py-2 bg-black text-white rounded-lg text-xs font-bold">Get Started</button>
              </div>
            </div>
            <div className="h-10 bg-[#2d2d2d] border-t border-black flex items-center px-4 justify-between">
              <div className="flex items-center space-x-4 text-[10px] text-gray-400">
                <span className="flex items-center"><div className="w-2 h-2 rounded-full bg-emerald-500 mr-2" /> Live Preview</span>
                <span>UTF-8</span>
              </div>
              <button onClick={() => showDemoInfo('Publish')} className="bg-emerald-600 hover:bg-emerald-700 px-3 py-1 rounded text-[10px] font-bold uppercase transition-colors">Publish Site</button>
            </div>
          </div>
        );
      case 'domotica':
        return (
          <div className="flex flex-col min-h-full bg-slate-50 text-slate-900">
            <div className="bg-white px-6 py-4 border-b border-slate-200 flex justify-between items-center">
              <div>
                <h2 className="text-lg font-bold">Smart Home Hub</h2>
                <div className="text-[10px] text-slate-400 uppercase font-bold">Residence: Villa 42</div>
              </div>
              <div className="flex items-center space-x-4">
                <div className="flex items-center text-orange-500">
                  <Thermometer size={18} className="mr-1" />
                  <span className="font-bold">22.5°C</span>
                </div>
                <button onClick={() => showDemoInfo('Notifications')} className="relative p-2 hover:bg-slate-100 rounded-full">
                  <Bell size={20} className="text-slate-400" />
                  <div className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full" />
                </button>
              </div>
            </div>
            <div className="flex-grow p-6 grid grid-cols-2 gap-4 overflow-y-auto custom-scrollbar">
              <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-yellow-100 rounded-xl flex items-center justify-center text-yellow-600">
                    <Lightbulb size={20} />
                  </div>
                  <div>
                    <div className="text-sm font-bold">Living Room</div>
                    <div className="text-[10px] text-slate-400 uppercase">3 Lights Active</div>
                  </div>
                </div>
                <button onClick={() => showDemoInfo('Toggle Lights')} className="w-12 h-6 bg-emerald-500 rounded-full relative">
                  <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full shadow-sm" />
                </button>
              </div>
              <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center text-blue-600">
                    <Lock size={20} />
                  </div>
                  <div>
                    <div className="text-sm font-bold">Main Entrance</div>
                    <div className="text-[10px] text-slate-400 uppercase">Locked</div>
                  </div>
                </div>
                <button onClick={() => showDemoInfo('Toggle Lock')} className="w-12 h-6 bg-slate-200 rounded-full relative">
                  <div className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full shadow-sm" />
                </button>
              </div>
              <div className="col-span-2 bg-slate-900 rounded-2xl p-4 text-white relative overflow-hidden h-48">
                <div className="absolute top-4 left-4 flex items-center space-x-2 bg-red-500 px-2 py-0.5 rounded text-[9px] font-bold uppercase animate-pulse">
                  <div className="w-1.5 h-1.5 bg-white rounded-full" />
                  Live: Garden Cam
                </div>
                <div className="w-full h-full flex items-center justify-center opacity-30">
                  <Camera size={64} />
                </div>
                <div className="absolute bottom-4 left-4 right-4 flex justify-between items-center">
                  <div className="text-[10px] font-mono">CAM_04 // 1080p // 30FPS</div>
                  <div className="flex space-x-2">
                    <button onClick={() => showDemoInfo('Mic')} className="p-2 bg-white/10 rounded-full hover:bg-white/20"><Users size={14} /></button>
                    <button onClick={() => showDemoInfo('Record')} className="p-2 bg-white/10 rounded-full hover:bg-white/20"><Play size={14} /></button>
                  </div>
                </div>
              </div>
            </div>
            <div className="p-4 bg-white border-t border-slate-200 flex justify-around">
              <button className="flex flex-col items-center space-y-1 text-blue-600">
                <Home size={20} />
                <span className="text-[9px] font-bold uppercase">Home</span>
              </button>
              <button onClick={() => showDemoInfo('Devices')} className="flex flex-col items-center space-y-1 text-slate-400 hover:text-slate-600">
                <Zap size={20} />
                <span className="text-[9px] font-bold uppercase">Devices</span>
              </button>
              <button onClick={() => showDemoInfo('Security')} className="flex flex-col items-center space-y-1 text-slate-400 hover:text-slate-600">
                <ShieldCheck size={20} />
                <span className="text-[9px] font-bold uppercase">Security</span>
              </button>
              <button onClick={() => showDemoInfo('Settings')} className="flex flex-col items-center space-y-1 text-slate-400 hover:text-slate-600">
                <Settings size={20} />
                <span className="text-[9px] font-bold uppercase">Settings</span>
              </button>
            </div>
          </div>
        );
      case 'industrial':
        return (
          <div className="flex flex-col min-h-full bg-slate-800 text-slate-100 font-mono p-4">
            <div className="flex justify-between items-center mb-6 bg-slate-900 p-3 rounded-lg border border-white/5">
              <div className="flex items-center space-x-3">
                <div className="w-3 h-3 bg-emerald-500 rounded-full animate-pulse" />
                <span className="text-xs font-bold uppercase tracking-widest">Robotic Control Unit v8.0</span>
              </div>
              <div className="flex space-x-4 text-[10px]">
                <span className="text-yellow-500">TEMP: 42°C</span>
                <span className="text-blue-400">LOAD: 12%</span>
              </div>
            </div>
            <div className="flex-grow grid grid-cols-3 gap-4">
              <div className="col-span-2 bg-slate-900 rounded-xl border border-white/5 relative p-4 flex items-center justify-center">
                {/* Mock Robotic Arm Visualization */}
                <div className="relative">
                  <div className="w-48 h-4 bg-slate-700 rounded-full transform rotate-45 origin-left" />
                  <div className="w-32 h-4 bg-slate-600 rounded-full transform -rotate-45 origin-right absolute top-0 right-0" />
                  <div className="w-8 h-8 bg-blue-500 rounded-full absolute -top-2 -left-4 shadow-[0_0_20px_rgba(59,130,246,0.5)]" />
                </div>
                <div className="absolute top-4 left-4 text-[10px] text-slate-500">3D_VISUALIZATION_ACTIVE</div>
                <div className="absolute bottom-4 right-4 flex space-x-2">
                  <button onClick={() => showDemoInfo('Reset Arm')} className="px-3 py-1 bg-white/5 rounded text-[9px] hover:bg-white/10">RESET_AXIS</button>
                  <button onClick={() => showDemoInfo('Emergency Stop')} className="px-3 py-1 bg-red-600 rounded text-[9px] font-bold hover:bg-red-700">EMERGENCY_STOP</button>
                </div>
              </div>
              <div className="space-y-4">
                <div className="bg-slate-900 p-4 rounded-xl border border-white/5">
                  <div className="text-[9px] text-slate-500 mb-2 uppercase">Axis Coordinates</div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-xs"><span>X:</span> <span className="text-blue-400">142.44</span></div>
                    <div className="flex justify-between text-xs"><span>Y:</span> <span className="text-blue-400">-12.82</span></div>
                    <div className="flex justify-between text-xs"><span>Z:</span> <span className="text-blue-400">88.10</span></div>
                    <div className="flex justify-between text-xs"><span>R:</span> <span className="text-blue-400">180.00</span></div>
                  </div>
                </div>
                <div className="bg-slate-900 p-4 rounded-xl border border-white/5">
                  <div className="text-[9px] text-slate-500 mb-2 uppercase">Active Program</div>
                  <div className="text-xs font-bold text-emerald-400">WELD_SEQUENCE_A2</div>
                  <div className="mt-2 w-full bg-white/5 h-1 rounded-full overflow-hidden">
                    <div className="w-2/3 h-full bg-emerald-500" />
                  </div>
                  <div className="mt-1 text-[8px] text-right text-slate-500">67% COMPLETE</div>
                </div>
              </div>
            </div>
            <div className="mt-4 flex space-x-2">
              <button onClick={() => showDemoInfo('Run Program')} className="flex-grow py-3 bg-emerald-600 rounded-lg text-xs font-bold hover:bg-emerald-700 transition-colors">START SEQUENCE</button>
              <button onClick={() => showDemoInfo('Pause Program')} className="px-6 py-3 bg-white/5 rounded-lg text-xs font-bold hover:bg-white/10 transition-colors">PAUSE</button>
            </div>
          </div>
        );
      case 'business':
        return (
          <div className="flex flex-col min-h-full bg-slate-50 text-slate-900">
            <div className="bg-white px-6 py-4 border-b border-slate-200 flex justify-between items-center">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white">
                  <BarChart3 size={18} />
                </div>
                <h2 className="text-lg font-bold">Enterprise Analytics</h2>
              </div>
              <div className="flex items-center space-x-4">
                <div className="relative">
                  <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input type="text" placeholder="Search reports..." className="pl-9 pr-4 py-1.5 bg-slate-100 rounded-full text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500/20 w-48" />
                </div>
                <div className="w-8 h-8 bg-slate-200 rounded-full flex items-center justify-center text-slate-600">
                  <User size={16} />
                </div>
              </div>
            </div>
            <div className="flex-grow flex">
              {/* Sidebar */}
              <div className="w-16 bg-white border-r border-slate-200 flex flex-col items-center py-6 space-y-6">
                <button className="text-indigo-600"><Activity size={20} /></button>
                <button className="text-slate-400 hover:text-slate-600"><Users size={20} /></button>
                <button className="text-slate-400 hover:text-slate-600"><PieChart size={20} /></button>
                <button className="text-slate-400 hover:text-slate-600"><Settings size={20} /></button>
              </div>
              {/* Main Content */}
              <div className="flex-grow p-6 overflow-y-auto custom-scrollbar">
                <div className="grid grid-cols-3 gap-6 mb-6">
                  <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100">
                    <div className="text-[10px] text-slate-400 uppercase font-bold mb-1">Total Revenue</div>
                    <div className="text-xl font-black">$124,500.00</div>
                    <div className="text-[10px] text-emerald-500 font-bold mt-1">↑ 12.5% from last month</div>
                  </div>
                  <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100">
                    <div className="text-[10px] text-slate-400 uppercase font-bold mb-1">Active Users</div>
                    <div className="text-xl font-black">1,240</div>
                    <div className="text-[10px] text-emerald-500 font-bold mt-1">↑ 3.2% from last month</div>
                  </div>
                  <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100">
                    <div className="text-[10px] text-slate-400 uppercase font-bold mb-1">Conversion</div>
                    <div className="text-xl font-black">4.8%</div>
                    <div className="text-[10px] text-rose-500 font-bold mt-1">↓ 0.4% from last month</div>
                  </div>
                </div>
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 h-64 flex flex-col">
                  <div className="flex justify-between items-center mb-6">
                    <h3 className="text-sm font-bold">Revenue Overview</h3>
                    <select className="text-[10px] bg-slate-50 border border-slate-200 rounded px-2 py-1 outline-none">
                      <option>Last 7 Days</option>
                      <option>Last 30 Days</option>
                    </select>
                  </div>
                  <div className="flex-grow flex items-end space-x-4 px-4">
                    {[40, 70, 45, 90, 65, 80, 55].map((h, i) => (
                      <div key={i} className="flex-grow bg-indigo-100 rounded-t-lg relative group cursor-pointer" style={{ height: `${h}%` }}>
                        <div className="absolute inset-0 bg-indigo-600 rounded-t-lg scale-y-0 group-hover:scale-y-100 transition-transform origin-bottom" />
                      </div>
                    ))}
                  </div>
                  <div className="flex justify-between mt-4 px-4 text-[9px] text-slate-400 font-bold uppercase">
                    <span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      case 'elearning':
        return (
          <div className="flex flex-col min-h-full bg-white text-slate-900">
            <div className="bg-rose-600 px-6 py-4 text-white flex justify-between items-center">
              <div className="flex items-center space-x-3">
                <Menu size={20} />
                <h2 className="font-bold">Learning Platform</h2>
              </div>
              <div className="flex items-center space-x-4">
                <div className="text-xs font-bold">Progress: 64%</div>
                <div className="w-24 h-2 bg-white/20 rounded-full overflow-hidden">
                  <div className="w-[64%] h-full bg-white" />
                </div>
              </div>
            </div>
            <div className="flex-grow flex">
              {/* Video Player Area */}
              <div className="flex-grow bg-slate-900 flex flex-col">
                <div className="flex-grow relative flex items-center justify-center">
                  <div className="w-20 h-20 bg-white/10 rounded-full flex items-center justify-center text-white cursor-pointer hover:bg-white/20 transition-colors">
                    <Play size={40} fill="currentColor" />
                  </div>
                  <div className="absolute bottom-4 left-4 right-4 flex items-center space-x-4 text-white">
                    <button onClick={() => showDemoInfo('Play/Pause')}><Pause size={18} /></button>
                    <button onClick={() => showDemoInfo('Next')}><SkipForward size={18} /></button>
                    <div className="flex-grow h-1 bg-white/20 rounded-full relative">
                      <div className="absolute left-0 top-0 w-1/3 h-full bg-rose-500" />
                      <div className="absolute left-1/3 top-1/2 -translate-y-1/2 w-3 h-3 bg-white rounded-full shadow-lg" />
                    </div>
                    <span className="text-[10px] font-mono">12:44 / 34:20</span>
                  </div>
                </div>
                <div className="bg-white p-6 border-t border-slate-200">
                  <h3 className="text-xl font-bold mb-2">Module 4: Advanced Algorithms</h3>
                  <p className="text-slate-500 text-sm">In this lesson, we explore the complexities of sorting algorithms and their real-world applications in big data processing.</p>
                </div>
              </div>
              {/* Course Content Sidebar */}
              <div className="w-80 border-l border-slate-200 flex flex-col">
                <div className="p-4 border-b border-slate-200 font-bold text-sm uppercase tracking-wider bg-slate-50">Course Content</div>
                <div className="flex-grow overflow-y-auto custom-scrollbar">
                  {[
                    { title: 'Introduction to Data Structures', duration: '12:00', completed: true },
                    { title: 'Linked Lists & Arrays', duration: '24:30', completed: true },
                    { title: 'Stack and Queue Operations', duration: '18:15', completed: true },
                    { title: 'Advanced Algorithms', duration: '34:20', active: true },
                    { title: 'Graph Theory Basics', duration: '28:45' },
                    { title: 'Final Assessment', duration: 'Quiz' },
                  ].map((item, i) => (
                    <div key={i} className={cn(
                      "p-4 border-b border-slate-100 flex items-center space-x-3 cursor-pointer hover:bg-slate-50 transition-colors",
                      item.active && "bg-rose-50 border-l-4 border-l-rose-600"
                    )}>
                      <div className={cn(
                        "w-6 h-6 rounded-full flex items-center justify-center text-[10px]",
                        item.completed ? "bg-emerald-100 text-emerald-600" : "bg-slate-100 text-slate-400"
                      )}>
                        {item.completed ? <ShieldCheck size={14} /> : i + 1}
                      </div>
                      <div className="flex-grow">
                        <div className={cn("text-xs font-bold", item.active ? "text-rose-600" : "text-slate-700")}>{item.title}</div>
                        <div className="text-[10px] text-slate-400">{item.duration}</div>
                      </div>
                      {item.active && <Activity size={12} className="text-rose-600 animate-pulse" />}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        );
      default:
        return (
          <div className="flex items-center justify-center h-full text-slate-400 italic">
            Simulation for {sub.title} is under development.
          </div>
        );
    }
  };

  return (
    <div className="h-full w-full bg-[#f8fafc] text-[#1e293b] font-sans overflow-auto rounded-lg p-8 custom-scrollbar relative">
      
      {/* Demo Message Toast */}
      <AnimatePresence>
        {demoMessage && (
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className="fixed bottom-12 left-1/2 -translate-x-1/2 z-50 bg-slate-800 text-white px-4 py-3 rounded-lg shadow-2xl flex items-center space-x-3 text-xs max-w-md border border-slate-700 backdrop-blur-md"
          >
            <Info size={18} className="flex-shrink-0 text-blue-400" />
            <span>{demoMessage}</span>
            <button onClick={() => setDemoMessage(null)} className="ml-2 hover:bg-white/10 p-1 rounded">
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
            className="fixed inset-0 z-[60] flex items-center justify-center p-4 md:p-12 bg-slate-900/80 backdrop-blur-sm"
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="w-full max-w-5xl h-full max-h-[800px] bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col border border-white/20"
            >
              <div className="bg-slate-100 px-6 py-3 flex justify-between items-center border-b border-slate-200">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 rounded-lg bg-white shadow-sm flex items-center justify-center">
                    {iconMap[selectedSub.id]}
                  </div>
                  <span className="font-bold text-slate-700">{selectedSub.title} - Interactive Demo</span>
                </div>
                <div className="flex items-center space-x-2">
                  <button onClick={() => showDemoInfo('Minimize')} className="p-1.5 hover:bg-slate-200 rounded-md text-slate-400"><Minimize2 size={16} /></button>
                  <button onClick={() => showDemoInfo('Maximize')} className="p-1.5 hover:bg-slate-200 rounded-md text-slate-400"><Maximize2 size={16} /></button>
                  <button onClick={() => setSelectedSub(null)} className="p-1.5 hover:bg-red-50 rounded-md text-red-400 hover:text-red-500 transition-colors"><X size={18} /></button>
                </div>
              </div>
              <div className="flex-grow overflow-y-auto custom-scrollbar">
                {renderSimulation(selectedSub)}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header */}
      <div className="max-w-6xl mx-auto mb-12">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-4xl font-black tracking-tight text-slate-900">
            Software <span className="text-blue-600">Ecosystem</span>
          </h1>
          <div className="flex space-x-2">
            <div 
              onClick={() => showDemoInfo('Network Status')}
              className="w-10 h-10 rounded-full bg-white shadow-sm flex items-center justify-center border border-slate-200 cursor-pointer hover:bg-slate-50 transition-colors"
            >
              <Wifi size={18} className="text-green-500" />
            </div>
            <div 
              onClick={() => showDemoInfo('Power Status')}
              className="w-10 h-10 rounded-full bg-white shadow-sm flex items-center justify-center border border-slate-200 cursor-pointer hover:bg-slate-50 transition-colors"
            >
              <Zap size={18} className="text-yellow-500" />
            </div>
            <div 
              onClick={() => showDemoInfo('Security Status')}
              className="w-10 h-10 rounded-full bg-white shadow-sm flex items-center justify-center border border-slate-200 cursor-pointer hover:bg-slate-50 transition-colors"
            >
              <ShieldCheck size={18} className="text-blue-500" />
            </div>
          </div>
        </div>
        <p className="text-slate-500 max-w-2xl">
          Exploring specialized software solutions that power our modern world, from global positioning to home automation and industrial robotics.
        </p>
      </div>

      {/* Grid */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {data.subSections.map((sub, index) => (
          <motion.div
            key={sub.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ y: -5 }}
            onClick={() => setSelectedSub(sub)}
            className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 hover:shadow-xl transition-all group cursor-pointer"
          >
            <div className="flex items-start justify-between mb-6">
              <div className="w-12 h-12 rounded-xl bg-slate-50 flex items-center justify-center group-hover:scale-110 transition-transform">
                {iconMap[sub.id] || <ArrowRight />}
              </div>
              <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest bg-slate-50 px-2 py-1 rounded">
                Module {index + 1}
              </div>
            </div>

            <h3 className="text-xl font-bold mb-3 text-slate-900 group-hover:text-blue-600 transition-colors">
              {sub.title}
            </h3>
            
            <div className="flex-grow overflow-y-auto custom-scrollbar pr-2 mb-6 max-h-32">
              <p className="text-slate-600 text-sm leading-relaxed">
                {sub.content}
              </p>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-slate-100">
              <div className="flex items-center text-xs font-medium text-slate-400">
                <MapPin size={12} className="mr-1" />
                Global Deployment
              </div>
              <button className="text-blue-600 hover:text-blue-700 transition-colors flex items-center text-xs font-bold uppercase tracking-wider">
                Open Demo <ChevronRight size={14} className="ml-1" />
              </button>
            </div>
          </motion.div>
        ))}

        {/* Featured Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.8 }}
          onClick={() => showDemoInfo('Future Integration')}
          className="lg:col-span-2 bg-slate-900 rounded-2xl p-8 text-white relative overflow-hidden flex flex-col justify-center cursor-pointer"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/20 rounded-full blur-3xl -mr-32 -mt-32" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-purple-600/20 rounded-full blur-3xl -ml-32 -mb-32" />
          
          <div className="relative z-10">
            <h2 className="text-3xl font-bold mb-4">The Future of Integration</h2>
            <p className="text-slate-400 max-w-lg mb-8">
              Modern software doesn't exist in isolation. The convergence of ERP, IoT, and AI is creating a seamless digital fabric across all industries.
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
