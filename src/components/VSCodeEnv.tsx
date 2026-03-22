import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  FileText, ChevronRight, Files, Search, GitBranch, Settings, 
  User, Terminal, Layout, Database, Calendar, Table, 
  Play, X, Bold, Italic, Underline, Plus, Save, Search as SearchIcon,
  Trash2
} from 'lucide-react';
import { SectionData, SubSection } from '../constants';
import { cn } from '../lib/utils';

interface VSCodeEnvProps {
  data: SectionData;
}

const iconMap: Record<string, React.ReactNode> = {
  'word-processors': <FileText size={16} className="text-blue-400" />,
  'spreadsheets': <Table size={16} className="text-green-400" />,
  'presentation': <Layout size={16} className="text-orange-400" />,
  'organisers': <Calendar size={16} className="text-purple-400" />,
  'databases': <Database size={16} className="text-red-400" />,
};

export default function VSCodeEnv({ data }: VSCodeEnvProps) {
  const [activeFile, setActiveFile] = useState<SubSection>(data.subSections[0]);
  const [isRunning, setIsRunning] = useState(false);

  // Example States
  const [spreadsheetData, setSpreadsheetData] = useState([[10, 20, 30], [40, 50, 60], [70, 80, 90]]);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [tasks, setTasks] = useState([
    { id: 1, text: 'Review project requirements', completed: true },
    { id: 2, text: 'Design system architecture', completed: false },
    { id: 3, text: 'Implement core modules', completed: false },
  ]);
  const [dbSearch, setDbSearch] = useState('');
  const [wpText, setWpText] = useState("This is a sample word processor document. You can edit and format text here.");
  const [activeSidebarTab, setActiveSidebarTab] = useState<'explorer' | 'search' | 'git' | 'user' | 'settings'>('explorer');
  const [activeTerminalTab, setActiveTerminalTab] = useState<'terminal' | 'output' | 'debug' | 'problems'>('terminal');
  const [demoMessage, setDemoMessage] = useState<string | null>(null);

  const showDemoInfo = (feature: string) => {
    setDemoMessage(`This is a demonstration of the ${feature} feature. In this simulation, it is non-functional as it is not necessary for the ICT Compendium.`);
    setTimeout(() => setDemoMessage(null), 3000);
  };

  const slides = [
    { title: "Introduction", content: "Welcome to CompendiumOS", color: "from-blue-600 to-purple-700" },
    { title: "Features", content: "Interactive environments & live examples", color: "from-emerald-600 to-teal-700" },
    { title: "Conclusion", content: "The future of ICT education", color: "from-rose-600 to-orange-700" }
  ];

  const dbData = [
    { id: '001', name: 'Alice Smith', role: 'Administrator', status: 'Active' },
    { id: '002', name: 'Bob Johnson', role: 'Developer', status: 'Away' },
    { id: '003', name: 'Charlie Brown', role: 'Designer', status: 'Offline' },
    { id: '004', name: 'Diana Prince', role: 'Manager', status: 'Active' },
  ];

  const renderTerminalContent = () => {
    switch (activeTerminalTab) {
      case 'terminal':
        return (
          <div className="cursor-pointer" onClick={() => showDemoInfo('Terminal Interaction')}>
            <div className="flex items-center">
              <Terminal size={12} className="mr-2 text-green-500 sm:w-3.5 sm:h-3.5" />
              <span className="truncate">user@compendium-os:~/workspace$ systemctl status software-explorer</span>
            </div>
            <div className="mt-1 text-blue-400 opacity-80">
              ● software-explorer.service - Software Compendium Service
              <br />
              &nbsp;&nbsp;&nbsp;Loaded: loaded (/etc/systemd/system/software-explorer.service; enabled)
              <br />
              &nbsp;&nbsp;&nbsp;Active: <span className="text-green-500">active (running)</span> since Sun 2026-03-22
              <br />
              <span className="text-slate-500 opacity-50">CompendiumOS v1.0.4 initialized successfully.</span>
            </div>
          </div>
        );
      case 'output':
        return <div className="text-gray-400 italic cursor-pointer" onClick={() => showDemoInfo('Output Log')}>[2026-03-22 10:28:16] Tasks engine started. Monitoring file changes...</div>;
      case 'debug':
        return <div className="text-yellow-500/70 cursor-pointer" onClick={() => showDemoInfo('Debug Console')}>Debugger attached. Waiting for breakpoints...</div>;
      case 'problems':
        return <div className="text-green-400 cursor-pointer" onClick={() => showDemoInfo('Problems List')}>No problems have been detected in the workspace so far.</div>;
    }
  };

  const renderMainContent = () => {
    if (activeSidebarTab !== 'explorer') {
      return (
        <div className="flex-grow flex items-center justify-center p-8 text-center">
          <div className="max-w-md">
            <div className="w-16 h-16 bg-[#333] rounded-full flex items-center justify-center mx-auto mb-4">
              {activeSidebarTab === 'search' && <Search size={32} className="text-blue-400" />}
              {activeSidebarTab === 'git' && <GitBranch size={32} className="text-orange-400" />}
              {activeSidebarTab === 'user' && <User size={32} className="text-purple-400" />}
              {activeSidebarTab === 'settings' && <Settings size={32} className="text-gray-400" />}
            </div>
            <h2 className="text-xl font-bold text-white mb-2 uppercase tracking-widest">
              {activeSidebarTab} FEATURE
            </h2>
            <p className="text-gray-400 text-sm leading-relaxed">
              This is a demonstration of the VS Code {activeSidebarTab} interface. 
              In this educational compendium, this specific functionality is simulated for visual context only.
            </p>
            <button 
              onClick={() => setActiveSidebarTab('explorer')}
              className="mt-6 px-4 py-2 bg-[#007acc] text-white rounded hover:bg-[#0062a3] transition-colors text-xs font-bold"
            >
              RETURN TO EXPLORER
            </button>
          </div>
        </div>
      );
    }

    return (
      <div className="flex-grow flex flex-col min-h-0">
        {/* Main Editor Text Area */}
        <div className="flex-grow p-3 sm:p-6 overflow-auto custom-scrollbar relative">
          <div className="flex">
            <div className="w-6 sm:w-10 text-right pr-2 sm:pr-4 opacity-30 select-none text-[10px] sm:text-[13px]">
              {Array.from({ length: 30 }).map((_, i) => (
                <div key={i}>{i + 1}</div>
              ))}
            </div>
            <div className="flex-grow min-w-0">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeFile.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                  className="max-w-full sm:max-w-3xl"
                >
                  <div className="mb-4 text-[11px] sm:text-[13px] overflow-x-auto whitespace-nowrap no-scrollbar">
                    <span className="text-[#569cd6]">import</span> {'{'} <span className="text-[#9cdcfe]">Summary</span> {'}'} <span className="text-[#569cd6]">from</span> <span className="text-[#ce9178]">"./{activeFile.id}"</span>;
                  </div>

                  <div className="space-y-4 text-[#d4d4d4] leading-relaxed font-sans break-words">
                    {activeFile.content.split('\n\n').map((paragraph, i) => (
                      <p key={i} className="text-[13px] sm:text-[15px]">
                        {paragraph}
                      </p>
                    ))}
                  </div>

                  <div className="mt-8 pt-4 border-t border-[#333]">
                    <span className="text-[#6a9955] text-[11px] sm:text-[13px]">
                      // End of {activeFile.title} documentation
                    </span>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
        
        {/* Integrated Terminal */}
        <div className="h-24 sm:h-32 bg-[#1e1e1e] border-t border-[#333] flex flex-col flex-shrink-0">
          <div className="flex items-center px-4 py-1 bg-[#1e1e1e] text-[9px] sm:text-[11px] border-b border-[#333]">
            <span 
              onClick={() => setActiveTerminalTab('terminal')}
              className={cn("mr-4 pb-1 cursor-pointer transition-colors", activeTerminalTab === 'terminal' ? "border-b border-[#007acc] text-white" : "opacity-50 hover:opacity-100")}
            >
              TERMINAL
            </span>
            <span 
              onClick={() => setActiveTerminalTab('output')}
              className={cn("mr-4 pb-1 cursor-pointer transition-colors", activeTerminalTab === 'output' ? "border-b border-[#007acc] text-white" : "opacity-50 hover:opacity-100")}
            >
              OUTPUT
            </span>
            <span 
              onClick={() => setActiveTerminalTab('debug')}
              className={cn("mr-4 pb-1 cursor-pointer transition-colors", activeTerminalTab === 'debug' ? "border-b border-[#007acc] text-white" : "opacity-50 hover:opacity-100")}
            >
              DEBUG CONSOLE
            </span>
            <span 
              onClick={() => setActiveTerminalTab('problems')}
              className={cn("pb-1 cursor-pointer transition-colors", activeTerminalTab === 'problems' ? "border-b border-[#007acc] text-white" : "opacity-50 hover:opacity-100")}
            >
              PROBLEMS
            </span>
            <div className="flex-grow" />
            <div className="flex items-center space-x-2 opacity-50">
              <Plus size={12} className="cursor-pointer hover:text-white" onClick={() => showDemoInfo('New Terminal')} />
              <Trash2 size={12} className="cursor-pointer hover:text-white" onClick={() => showDemoInfo('Kill Terminal')} />
              <X size={12} className="cursor-pointer hover:text-white" onClick={() => showDemoInfo('Close Panel')} />
            </div>
          </div>
          <div className="p-2 sm:p-3 text-[10px] sm:text-[12px] text-[#cccccc] overflow-y-auto no-scrollbar">
            {renderTerminalContent()}
          </div>
        </div>
      </div>
    );
  };

  const renderExample = () => {
    switch (activeFile.id) {
      case 'word-processors':
        return (
          <div className="bg-white text-black p-4 rounded shadow-inner h-full flex flex-col">
            <div className="flex space-x-3 mb-2 border-b pb-2 text-gray-500">
              <button 
                onClick={() => {
                  const selection = window.getSelection();
                  if (selection && selection.rangeCount > 0) {
                    document.execCommand('bold', false);
                  }
                }}
                className="hover:text-black transition-colors"
                title="Bold"
              >
                <Bold size={14} />
              </button>
              <button 
                onClick={() => {
                  const selection = window.getSelection();
                  if (selection && selection.rangeCount > 0) {
                    document.execCommand('italic', false);
                  }
                }}
                className="hover:text-black transition-colors"
                title="Italic"
              >
                <Italic size={14} />
              </button>
              <button 
                onClick={() => {
                  const selection = window.getSelection();
                  if (selection && selection.rangeCount > 0) {
                    document.execCommand('underline', false);
                  }
                }}
                className="hover:text-black transition-colors"
                title="Underline"
              >
                <Underline size={14} />
              </button>
              <div className="w-px h-4 bg-gray-300 mx-1" />
              <button 
                onClick={() => showDemoInfo('Save Document')}
                className="hover:text-blue-600 transition-colors"
                title="Save"
              >
                <Save size={14} />
              </button>
            </div>
            <div 
              contentEditable
              className="flex-grow w-full overflow-auto focus:outline-none p-2 text-sm font-sans min-h-[100px]"
              onInput={(e) => setWpText(e.currentTarget.innerText)}
              dangerouslySetInnerHTML={{ __html: "This is a sample word processor document. You can <b>edit</b> and <u>format</u> text here." }}
            />
            <div className="mt-2 text-[10px] text-gray-400 flex justify-between border-t pt-2">
              <span>Words: {wpText.trim() ? wpText.trim().split(/\s+/).length : 0}</span>
              <span>Characters: {wpText.length}</span>
            </div>
          </div>
        );
      case 'spreadsheets':
        const sum = spreadsheetData.flat().reduce((a, b) => a + b, 0);
        return (
          <div className="bg-white text-black p-4 rounded shadow-inner h-full overflow-hidden flex flex-col">
            <div className="grid grid-cols-3 gap-px bg-gray-300 border border-gray-300 mb-2">
              {spreadsheetData.map((row, rIdx) => (
                row.map((cell, cIdx) => (
                  <input
                    key={`${rIdx}-${cIdx}`}
                    type="number"
                    className="bg-white p-2 text-center text-xs focus:bg-blue-50 outline-none w-full"
                    value={cell}
                    onChange={(e) => {
                      const newData = [...spreadsheetData];
                      newData[rIdx][cIdx] = parseInt(e.target.value) || 0;
                      setSpreadsheetData(newData);
                    }}
                  />
                ))
              ))}
            </div>
            <div className="mt-auto p-2 bg-blue-50 border border-blue-200 rounded flex justify-between items-center">
              <span className="text-[10px] font-bold text-blue-800 uppercase">Total Sum</span>
              <span className="text-sm font-mono font-bold text-blue-600">{sum}</span>
            </div>
          </div>
        );
      case 'presentation':
        return (
          <div className="bg-slate-900 text-white p-4 rounded shadow-inner h-full flex flex-col">
            <div className={cn(
              "flex-grow bg-gradient-to-br rounded-lg flex flex-col items-center justify-center p-6 transition-all duration-500",
              slides[currentSlide].color
            )}>
              <div className="flex-grow overflow-y-auto no-scrollbar w-full flex flex-col items-center justify-center">
                <motion.h3 
                  key={`title-${currentSlide}`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-xl font-bold mb-2 text-center"
                >
                  {slides[currentSlide].title}
                </motion.h3>
                <motion.p 
                  key={`content-${currentSlide}`}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 0.8 }}
                  className="text-sm text-center"
                >
                  {slides[currentSlide].content}
                </motion.p>
              </div>
            </div>
            <div className="flex justify-between items-center mt-4">
              <button 
                disabled={currentSlide === 0}
                onClick={() => setCurrentSlide(s => s - 1)}
                className="p-1 hover:bg-white/10 rounded disabled:opacity-30"
              >
                <ChevronRight size={20} className="rotate-180" />
              </button>
              <div className="flex space-x-2">
                {slides.map((_, i) => (
                  <div 
                    key={i} 
                    className={cn(
                      "w-2 h-2 rounded-full transition-all",
                      currentSlide === i ? "bg-white w-4" : "bg-white/30"
                    )} 
                  />
                ))}
              </div>
              <button 
                disabled={currentSlide === slides.length - 1}
                onClick={() => setCurrentSlide(s => s + 1)}
                className="p-1 hover:bg-white/10 rounded disabled:opacity-30"
              >
                <ChevronRight size={20} />
              </button>
            </div>
          </div>
        );
      case 'organisers':
        return (
          <div className="bg-white text-black p-4 rounded shadow-inner h-full flex flex-col">
            <div className="flex justify-between items-center mb-3 border-b pb-2">
              <span className="font-bold text-sm flex items-center">
                <Calendar size={14} className="mr-2 text-blue-600" />
                Schedule
              </span>
              <span className="text-[10px] text-gray-400">March 22, 2026</span>
            </div>

            <div className="flex justify-between items-center mb-2">
              <span className="text-[10px] text-gray-400 uppercase font-bold">To-Do List</span>
              <button 
                onClick={() => setTasks([])}
                className="text-[9px] text-red-500 hover:underline"
              >
                Clear All
              </button>
            </div>
            <div className="space-y-2 flex-grow overflow-y-auto no-scrollbar">
              {tasks.map(task => (
                <div 
                  key={task.id} 
                  className={cn(
                    "flex items-center text-xs p-2 rounded transition-colors group",
                    task.completed ? "bg-green-50 text-green-700 opacity-60" : "bg-blue-50 text-blue-700"
                  )}
                >
                  <div 
                    onClick={() => setTasks(tasks.map(t => t.id === task.id ? {...t, completed: !t.completed} : t))}
                    className={cn(
                      "w-4 h-4 rounded border mr-3 flex items-center justify-center transition-colors flex-shrink-0 cursor-pointer",
                      task.completed ? "bg-green-500 border-green-500" : "bg-white border-blue-300"
                    )}
                  >
                    {task.completed && <div className="w-1.5 h-1.5 bg-white rounded-full" />}
                  </div>
                  <span 
                    onClick={() => setTasks(tasks.map(t => t.id === task.id ? {...t, completed: !t.completed} : t))}
                    className={cn("truncate flex-grow cursor-pointer", task.completed && "line-through")}
                  >
                    {task.text}
                  </span>
                  <button 
                    onClick={() => setTasks(tasks.filter(t => t.id !== task.id))}
                    className="opacity-0 group-hover:opacity-100 p-1 text-red-400 hover:text-red-600 transition-opacity"
                  >
                    <Trash2 size={12} />
                  </button>
                </div>
              ))}
              {tasks.length === 0 && (
                <div className="h-full flex flex-col items-center justify-center text-gray-300 py-8">
                  <Plus size={24} className="mb-2 opacity-20" />
                  <p className="text-[10px]">No tasks for today</p>
                </div>
              )}
            </div>
            <div className="mt-3 flex space-x-2">
              <input 
                id="new-task-input"
                className="flex-grow border rounded px-2 py-1 text-[11px] focus:outline-none focus:border-blue-500"
                placeholder="Add a task and press Enter..."
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    const input = e.currentTarget;
                    if (input.value.trim()) {
                      setTasks([...tasks, { id: Date.now(), text: input.value.trim(), completed: false }]);
                      input.value = '';
                    }
                  }
                }}
              />
            </div>
          </div>
        );
      case 'databases':
        const filteredData = dbData.filter(item => 
          item.name.toLowerCase().includes(dbSearch.toLowerCase()) || 
          item.role.toLowerCase().includes(dbSearch.toLowerCase())
        );
        return (
          <div className="bg-white text-black p-4 rounded shadow-inner h-full flex flex-col">
            <div className="flex items-center bg-gray-100 rounded px-3 mb-3 border border-gray-200">
              <SearchIcon size={14} className="text-gray-400 mr-2" />
              <input 
                className="bg-transparent border-none focus:outline-none text-xs py-2 w-full" 
                placeholder="Search records..." 
                value={dbSearch}
                onChange={(e) => setDbSearch(e.target.value)}
              />
            </div>
            <div className="flex-grow overflow-auto no-scrollbar">
              <table className="w-full text-[11px]">
                <thead>
                  <tr className="text-left border-b text-gray-400 font-normal">
                    <th className="pb-2">ID</th>
                    <th className="pb-2">NAME</th>
                    <th className="pb-2">ROLE</th>
                    <th className="pb-2">STATUS</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredData.map(item => (
                    <tr key={item.id} className="border-b border-gray-50 hover:bg-gray-50">
                      <td className="py-2 font-mono text-gray-400">{item.id}</td>
                      <td className="py-2 font-bold">{item.name}</td>
                      <td className="py-2 text-gray-600">{item.role}</td>
                      <td className="py-2">
                        <span className={cn(
                          "px-1.5 py-0.5 rounded-full text-[9px] font-bold",
                          item.status === 'Active' ? "bg-green-100 text-green-700" : 
                          item.status === 'Away' ? "bg-yellow-100 text-yellow-700" : "bg-gray-100 text-gray-500"
                        )}>
                          {item.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                  {filteredData.length === 0 && (
                    <tr>
                      <td colSpan={4} className="py-8 text-center text-gray-400 italic">No records found</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        );
      default:
        return (
          <div className="flex flex-col items-center justify-center h-full text-center p-8 opacity-40">
            <Terminal size={48} className="mb-4" />
            <p className="text-sm font-bold uppercase tracking-widest">Select a software module to begin execution</p>
          </div>
        );
    }
  };

  return (
    <div className="flex h-full w-full bg-[#1e1e1e] text-[#cccccc] font-mono overflow-hidden rounded-lg border border-[#333] text-[10px] sm:text-[12px] md:text-[13px] relative">
      {/* Demo Message Overlay */}
      <AnimatePresence>
        {demoMessage && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-12 left-1/2 -translate-x-1/2 z-[100] bg-[#007acc] text-white px-4 py-2 rounded shadow-lg text-[11px] font-bold text-center max-w-[80%]"
          >
            {demoMessage}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Activity Bar */}
      <div className="w-10 sm:w-12 flex flex-col items-center py-4 bg-[#333333] space-y-4 sm:space-y-6 flex-shrink-0">
        <Files 
          size={20} 
          onClick={() => setActiveSidebarTab('explorer')}
          className={cn("cursor-pointer transition-all sm:w-6 sm:h-6", activeSidebarTab === 'explorer' ? "text-white opacity-100" : "opacity-50 hover:opacity-100")} 
        />
        <Search 
          size={20} 
          onClick={() => setActiveSidebarTab('search')}
          className={cn("cursor-pointer transition-all sm:w-6 sm:h-6", activeSidebarTab === 'search' ? "text-white opacity-100" : "opacity-50 hover:opacity-100")} 
        />
        <GitBranch 
          size={20} 
          onClick={() => setActiveSidebarTab('git')}
          className={cn("cursor-pointer transition-all sm:w-6 sm:h-6", activeSidebarTab === 'git' ? "text-white opacity-100" : "opacity-50 hover:opacity-100")} 
        />
        <div className="flex-grow" />
        <User 
          size={20} 
          onClick={() => setActiveSidebarTab('user')}
          className={cn("cursor-pointer transition-all sm:w-6 sm:h-6", activeSidebarTab === 'user' ? "text-white opacity-100" : "opacity-50 hover:opacity-100")} 
        />
        <Settings 
          size={20} 
          onClick={() => setActiveSidebarTab('settings')}
          className={cn("cursor-pointer transition-all sm:w-6 sm:h-6", activeSidebarTab === 'settings' ? "text-white opacity-100" : "opacity-50 hover:opacity-100")} 
        />
      </div>

      {/* Sidebar */}
      <div className="w-32 sm:w-48 md:w-64 bg-[#252526] flex flex-col border-r border-[#333] flex-shrink-0">
        <div 
          onClick={() => showDemoInfo('Explorer Header')}
          className="p-2 sm:p-3 text-[9px] sm:text-[11px] uppercase tracking-wider font-bold opacity-70 truncate cursor-pointer hover:bg-white/5"
        >
          Explorer
        </div>
        <div 
          onClick={() => showDemoInfo('Section Header')}
          className="flex items-center px-1 sm:px-2 py-1 bg-[#37373d] text-[10px] sm:text-[12px] font-bold truncate cursor-pointer"
        >
          <ChevronRight size={12} className="rotate-90 mr-1 flex-shrink-0" />
          <span className="truncate">{data.title.toUpperCase().replace(' ', '_')}</span>
        </div>
        <div className="flex flex-col mt-1 overflow-y-auto custom-scrollbar">
          {data.subSections.map((sub) => (
            <div
              key={sub.id}
              onClick={() => {
                setActiveFile(sub);
                setActiveSidebarTab('explorer');
              }}
              className={cn(
                "flex items-center px-2 sm:px-4 py-1 cursor-pointer hover:bg-[#2a2d2e] transition-colors",
                activeFile.id === sub.id && activeSidebarTab === 'explorer' ? "bg-[#37373d] text-white" : "opacity-70"
              )}
            >
              <div className="flex-shrink-0">
                {iconMap[sub.id] || <FileText size={14} className="mr-1 sm:mr-2" />}
              </div>
              <span className="ml-1 sm:ml-2 truncate text-[11px] sm:text-[13px]">{sub.title.replace(' ', '')}.ts</span>
            </div>
          ))}
        </div>
      </div>

      {/* Main Editor */}
      <div className="flex-grow flex flex-col bg-[#1e1e1e] relative min-w-0">
        {/* Tabs */}
        <div className="flex h-9 bg-[#252526] overflow-x-auto no-scrollbar border-b border-[#1e1e1e]">
          {data.subSections.map((sub) => (
            <div
              key={sub.id}
              onClick={() => {
                setActiveFile(sub);
                setActiveSidebarTab('explorer');
              }}
              className={cn(
                "flex items-center px-2 sm:px-4 h-full text-[10px] sm:text-[12px] border-r border-[#1e1e1e] cursor-pointer min-w-[80px] sm:min-w-[120px] transition-colors",
                activeFile.id === sub.id && activeSidebarTab === 'explorer' ? "bg-[#1e1e1e] border-t border-t-[#007acc] text-white" : "bg-[#2d2d2d] opacity-70"
              )}
            >
              <div className="flex-shrink-0">
                {iconMap[sub.id] || <FileText size={12} className="mr-1 sm:mr-2" />}
              </div>
              <span className="ml-1 sm:ml-2 truncate">{sub.title.replace(' ', '')}.ts</span>
            </div>
          ))}
        </div>

        {/* Breadcrumbs & Run Button */}
        <div className="flex items-center justify-between px-2 sm:px-4 py-1 text-[10px] sm:text-[12px] bg-[#1e1e1e] border-b border-[#333]">
          <div 
            onClick={() => showDemoInfo('Breadcrumbs')}
            className="flex items-center opacity-60 truncate mr-2 cursor-pointer hover:opacity-100"
          >
            <span className="hidden sm:inline">src</span>
            <ChevronRight size={10} className="mx-1 hidden sm:inline" />
            <span className="truncate">{data.id}</span>
            <ChevronRight size={10} className="mx-1" />
            <span className="text-white truncate">{activeFile.title.replace(' ', '')}.ts</span>
          </div>
          <button 
            onClick={() => setIsRunning(true)}
            className="flex items-center space-x-1 text-green-500 hover:bg-green-500/10 px-2 py-0.5 rounded transition-colors font-bold flex-shrink-0"
          >
            <Play size={12} fill="currentColor" className="sm:w-3.5 sm:h-3.5" />
            <span>Run</span>
          </button>
        </div>

        {renderMainContent()}

        {/* Example Execution Modal - Responsive width */}
        <AnimatePresence>
          {isRunning && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-2 sm:p-4 md:p-8"
            >
              <motion.div 
                initial={{ scale: 0.9, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.9, y: 20 }}
                className="bg-[#252526] w-full rounded-lg border border-[#333] shadow-2xl flex flex-col overflow-hidden max-w-md h-auto"
              >
                <div className="flex items-center justify-between px-3 sm:px-4 py-2 bg-[#333333] text-[9px] sm:text-[11px] font-bold">
                  <div className="flex items-center">
                    <Play size={10} className="text-green-500 mr-2 sm:w-3 sm:h-3" />
                    <span className="truncate">EXECUTING: {activeFile.title.toUpperCase()}</span>
                  </div>
                  <X 
                    size={14} 
                    className="cursor-pointer hover:text-white sm:w-4 sm:h-4" 
                    onClick={() => setIsRunning(false)} 
                  />
                </div>
                <div className="p-4 sm:p-6 overflow-auto custom-scrollbar h-64">
                  {renderExample()}
                </div>
                <div className="px-3 sm:px-4 py-2 bg-[#1e1e1e] border-t border-[#333] flex justify-end space-x-2">
                  <button 
                    onClick={() => setIsRunning(false)}
                    className="px-3 py-1 bg-[#007acc] text-white text-[10px] sm:text-[11px] rounded hover:bg-[#0062a3] transition-colors"
                  >
                    CLOSE
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
