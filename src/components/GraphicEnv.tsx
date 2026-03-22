import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  MousePointer2, Square, Circle, Type, Image as ImageIcon, 
  Layers, Palette, Maximize2, Minimize2, Settings2, 
  Box, PenTool, Eraser, Move, Grid3X3, Layout,
  Download, Undo2, Redo2, History, Sliders,
  Brush, Crop, Wand2, Info, ChevronRight, X,
  Plus, Trash2, Eye, EyeOff
} from 'lucide-react';
import { SectionData, SubSection } from '../constants';
import { cn } from '../lib/utils';

interface GraphicEnvProps {
  data: SectionData;
}

export default function GraphicEnv({ data }: GraphicEnvProps) {
  const [activeSubSection, setActiveSubSection] = useState<SubSection>(data.subSections[0]);
  const [zoom, setZoom] = useState(100);
  const [brushColor, setBrushColor] = useState('#3b82f6');
  const [brushSize, setBrushSize] = useState(5);
  const [isDrawing, setIsDrawing] = useState(false);
  const [photoFilter, setPhotoFilter] = useState({ 
    brightness: 100, 
    contrast: 100, 
    grayscale: 0,
    hueRotate: 0,
    saturate: 100,
    sepia: 0
  });
  const [dtpLayout, setDtpLayout] = useState<'magazine' | 'brochure'>('magazine');
  const [demoMessage, setDemoMessage] = useState<string | null>(null);
  const [isDocVisible, setIsDocVisible] = useState(true);
  const [isDocExpanded, setIsDocExpanded] = useState(false);
  const [isDocFullscreen, setIsDocFullscreen] = useState(false);
  const [docHeight, setDocHeight] = useState(192);
  const [isResizing, setIsResizing] = useState(false);
  
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!isResizing) return;
      const newHeight = window.innerHeight - e.clientY;
      if (newHeight > 100 && newHeight < window.innerHeight * 0.8) {
        setDocHeight(newHeight);
      }
    };

    const handleMouseUp = () => {
      setIsResizing(false);
    };

    if (isResizing) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
    }

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isResizing]);

  const [selectedLayerId, setSelectedLayerId] = useState<string>('layer-1');
  const [layers, setLayers] = useState([
    { id: 'layer-1', name: 'Layer 1', visible: true, type: 'raster' },
    { id: 'background', name: 'Background', visible: true, type: 'background' },
  ]);

  const toggleLayerVisibility = (id: string) => {
    setLayers(layers.map(l => l.id === id ? { ...l, visible: !l.visible } : l));
  };

  const showDemoInfo = (feature: string) => {
    setDemoMessage(`The "${feature}" feature is for demonstration purposes in this Photoshop simulation. In a real application, this would trigger advanced graphic processing.`);
    setTimeout(() => setDemoMessage(null), 4000);
  };

  // Drawing Logic
  const startDrawing = (e: React.MouseEvent | React.TouchEvent) => {
    if (activeSubSection.id !== 'painting-drawing') return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const x = ('touches' in e) ? e.touches[0].clientX - rect.left : (e as React.MouseEvent).clientX - rect.left;
    const y = ('touches' in e) ? e.touches[0].clientY - rect.top : (e as React.MouseEvent).clientY - rect.top;

    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.strokeStyle = brushColor;
    ctx.lineWidth = brushSize;
    setIsDrawing(true);
  };

  const draw = (e: React.MouseEvent | React.TouchEvent) => {
    if (!isDrawing || activeSubSection.id !== 'painting-drawing') return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const x = ('touches' in e) ? e.touches[0].clientX - rect.left : (e as React.MouseEvent).clientX - rect.left;
    const y = ('touches' in e) ? e.touches[0].clientY - rect.top : (e as React.MouseEvent).clientY - rect.top;

    ctx.lineTo(x, y);
    ctx.stroke();
  };

  const stopDrawing = () => {
    setIsDrawing(false);
  };

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  };

  return (
    <div className="flex h-full w-full bg-[#1e1e1e] text-[#cccccc] font-sans overflow-hidden rounded-lg border border-[#111] shadow-2xl relative">
      
      {/* Demo Message Toast */}
      <AnimatePresence>
        {demoMessage && (
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className="absolute bottom-24 left-1/2 -translate-x-1/2 z-50 bg-blue-600 text-white px-4 py-3 rounded-lg shadow-2xl flex items-center space-x-3 text-xs max-w-md border border-blue-400/30 backdrop-blur-md"
          >
            <Info size={18} className="flex-shrink-0" />
            <span>{demoMessage}</span>
            <button onClick={() => setDemoMessage(null)} className="ml-2 hover:bg-white/10 p-1 rounded">
              <X size={14} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Top Menu Bar */}
      <div className="absolute top-0 left-0 right-0 h-8 bg-[#2d2d2d] border-b border-[#111] flex items-center px-4 text-[11px] z-30 select-none">
        <div className="flex space-x-4 items-center">
          <div className="w-5 h-5 bg-blue-600 rounded flex items-center justify-center mr-1">
            <Palette size={12} className="text-white" />
          </div>
          <span className="font-bold text-white mr-2">PS</span>
          {['File', 'Edit', 'Image', 'Layer', 'Type', 'Select', 'Filter', 'View', 'Window', 'Help'].map(item => (
            <span key={item} className="hover:bg-[#444] px-2 py-1 rounded cursor-default transition-colors" onClick={() => showDemoInfo(`Menu: ${item}`)}>
              {item}
            </span>
          ))}
        </div>
        <div className="flex-grow" />
        <div className="flex items-center space-x-3 opacity-60">
          <History size={14} className="hover:opacity-100 cursor-pointer" onClick={() => showDemoInfo('History')} />
          <Settings2 size={14} className="hover:opacity-100 cursor-pointer" onClick={() => showDemoInfo('Settings')} />
          <div className="w-px h-4 bg-[#444]" />
          <Maximize2 size={14} className="hover:opacity-100 cursor-pointer" onClick={() => showDemoInfo('Fullscreen')} />
        </div>
      </div>

      {/* Left Toolbar */}
      <div className="w-12 mt-8 bg-[#2d2d2d] border-r border-[#111] flex flex-col items-center py-3 space-y-3 z-20 shadow-xl">
        <button onClick={() => showDemoInfo('Move Tool')} className="p-1.5 hover:bg-[#444] rounded transition-colors" title="Move Tool (V)">
          <Move size={18} className="text-blue-400" />
        </button>
        <button onClick={() => showDemoInfo('Marquee Tool')} className="p-1.5 hover:bg-[#444] rounded transition-colors" title="Marquee Tool (M)">
          <Grid3X3 size={18} className="opacity-60" />
        </button>
        <div className="w-6 h-[1px] bg-[#444]" />
        <button onClick={() => showDemoInfo('Lasso Tool')} className="p-1.5 hover:bg-[#444] rounded transition-colors" title="Lasso Tool (L)">
          <PenTool size={18} className="opacity-60" />
        </button>
        <button onClick={() => showDemoInfo('Magic Wand')} className="p-1.5 hover:bg-[#444] rounded transition-colors" title="Magic Wand (W)">
          <Wand2 size={18} className="opacity-60" />
        </button>
        <button onClick={() => showDemoInfo('Crop Tool')} className="p-1.5 hover:bg-[#444] rounded transition-colors" title="Crop Tool (C)">
          <Crop size={18} className="opacity-60" />
        </button>
        <div className="w-6 h-[1px] bg-[#444]" />
        <button 
          onClick={() => setActiveSubSection(data.subSections.find(s => s.id === 'painting-drawing') || activeSubSection)}
          className={cn("p-1.5 rounded transition-colors", activeSubSection.id === 'painting-drawing' ? "bg-blue-600 text-white" : "hover:bg-[#444] opacity-60")}
          title="Brush Tool (B)"
        >
          <Brush size={18} />
        </button>
        <button onClick={() => clearCanvas()} className="p-1.5 hover:bg-[#444] rounded transition-colors" title="Eraser Tool (E)">
          <Eraser size={18} className="opacity-60" />
        </button>
        <button onClick={() => showDemoInfo('Shape Tool')} className="p-1.5 hover:bg-[#444] rounded transition-colors" title="Shape Tool (U)">
          <Square size={18} className="opacity-60" />
        </button>
        <button onClick={() => showDemoInfo('Text Tool')} className="p-1.5 hover:bg-[#444] rounded transition-colors" title="Horizontal Type Tool (T)">
          <Type size={18} className="opacity-60" />
        </button>
        <div className="flex-grow" />
        <div className="flex flex-col space-y-1 mb-2">
          <input 
            type="color" 
            value={brushColor} 
            onChange={(e) => setBrushColor(e.target.value)}
            className="w-6 h-6 rounded-sm border border-[#111] cursor-pointer bg-transparent"
          />
          <div className="w-6 h-6 bg-white rounded-sm border border-[#111] -mt-2 ml-2" />
        </div>
      </div>

      {/* Main Workspace */}
      <div className="flex-grow mt-8 bg-[#1a1a1a] relative flex flex-col overflow-hidden">
        
        {/* Context Bar */}
        <div className="h-8 bg-[#333] border-b border-[#111] flex items-center px-4 text-[10px] space-x-6 select-none">
          <div className="flex items-center space-x-2">
            <span className="opacity-50">Tool:</span>
            <span className="font-bold text-blue-400 uppercase">{activeSubSection.id.replace('-', ' ')}</span>
          </div>
          <div className="w-px h-4 bg-[#444]" />
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <span className="opacity-50">Size:</span>
              <span className="font-mono">{brushSize}px</span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="opacity-50">Opacity:</span>
              <span className="font-mono">100%</span>
            </div>
          </div>
          <div className="flex-grow" />
          <div className="flex items-center space-x-4">
            <button 
              onClick={() => setIsDocVisible(!isDocVisible)}
              className={cn(
                "px-2 py-0.5 rounded flex items-center space-x-1 transition-colors text-[9px] font-bold uppercase",
                isDocVisible ? "bg-blue-600 text-white" : "bg-[#444] text-gray-400 hover:bg-[#555]"
              )}
            >
              <Info size={12} />
              <span>{isDocVisible ? 'Hide Doc' : 'Show Doc'}</span>
            </button>
            <button onClick={() => showDemoInfo('Undo')} className="opacity-60 hover:opacity-100"><Undo2 size={14} /></button>
            <button onClick={() => showDemoInfo('Redo')} className="opacity-60 hover:opacity-100"><Redo2 size={14} /></button>
            <button onClick={() => showDemoInfo('Export')} className="bg-blue-600 text-white px-2 py-0.5 rounded flex items-center space-x-1 hover:bg-blue-500 transition-colors">
              <Download size={12} />
              <span>Export</span>
            </button>
          </div>
        </div>

        {/* Canvas Area */}
        <div className="flex-grow relative overflow-auto custom-scrollbar flex items-start justify-center p-8 bg-[#1a1a1a] pattern-dots">
          <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ 
            backgroundImage: 'radial-gradient(#fff 1px, transparent 0)', 
            backgroundSize: '24px 24px' 
          }} />

          {/* The Artboard Container */}
          <div className="relative flex flex-col items-center">
            <motion.div 
              layout
              className="bg-white shadow-[0_20px_50px_rgba(0,0,0,0.5)] relative overflow-hidden"
              style={{ 
                width: activeSubSection.id === 'dtp' ? '600px' : '800px',
                height: activeSubSection.id === 'dtp' ? '800px' : '600px',
                transform: `scale(${zoom / 100})`,
                transformOrigin: 'top center'
              }}
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeSubSection.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0"
                >
                  {activeSubSection.id === 'painting-drawing' && (
                    <canvas
                      ref={canvasRef}
                      width={800}
                      height={600}
                      onMouseDown={startDrawing}
                      onMouseMove={draw}
                      onMouseUp={stopDrawing}
                      onMouseLeave={stopDrawing}
                      onTouchStart={startDrawing}
                      onTouchMove={draw}
                      onTouchEnd={stopDrawing}
                      className="w-full h-full cursor-crosshair touch-none"
                    />
                  )}

                  {activeSubSection.id === 'photo-editing' && (
                    <div className="w-full h-full relative overflow-hidden group">
                      <img 
                        src="https://picsum.photos/seed/graphics/1200/800" 
                        alt="Edit Target"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover transition-all duration-300"
                        style={{ 
                          filter: `brightness(${photoFilter.brightness}%) contrast(${photoFilter.contrast}%) grayscale(${photoFilter.grayscale}%) hue-rotate(${photoFilter.hueRotate}deg) saturate(${photoFilter.saturate}%) sepia(${photoFilter.sepia}%)` 
                        }}
                      />
                      <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                        <div className="bg-white/90 text-black px-4 py-2 rounded-full text-xs font-bold shadow-xl flex items-center">
                          <Sliders size={14} className="mr-2" />
                          Adjusting Filters...
                        </div>
                      </div>
                    </div>
                  )}

                  {activeSubSection.id === 'dtp' && (
                    <div className="w-full h-full bg-[#f3f4f6] p-12 flex flex-col">
                      <div className={cn(
                        "w-full h-32 mb-8 rounded-sm border-2 border-dashed border-blue-200 flex items-center justify-center text-blue-300 font-bold uppercase tracking-widest text-sm",
                        dtpLayout === 'magazine' ? "bg-blue-50" : "bg-emerald-50 border-emerald-200 text-emerald-300"
                      )}>
                        [ Header Frame ]
                      </div>
                      <div className="flex-grow flex space-x-8">
                        <div className="w-2/3 space-y-4">
                          <div className="h-4 bg-gray-200 rounded w-full" />
                          <div className="h-4 bg-gray-200 rounded w-5/6" />
                          <div className="h-4 bg-gray-200 rounded w-4/6" />
                          <div className="h-40 bg-gray-100 rounded-sm border-2 border-dashed border-gray-200 flex items-center justify-center text-gray-300 font-bold uppercase tracking-widest text-xs">
                            [ Image Frame ]
                          </div>
                          <div className="h-4 bg-gray-200 rounded w-full" />
                          <div className="h-4 bg-gray-200 rounded w-full" />
                        </div>
                        <div className="w-1/3 space-y-4">
                          <div className="h-full bg-gray-50 rounded-sm border-2 border-dashed border-gray-200 flex items-center justify-center text-gray-300 font-bold uppercase tracking-widest text-xs vertical-text">
                            [ Sidebar Content ]
                          </div>
                        </div>
                      </div>
                      <div className={cn(
                        "w-full h-12 mt-8 rounded-sm border-2 border-dashed border-blue-200 flex items-center justify-center text-blue-300 font-bold uppercase tracking-widest text-[10px]",
                        dtpLayout === 'magazine' ? "bg-blue-50" : "bg-emerald-50 border-emerald-200 text-emerald-300"
                      )}>
                        [ {dtpLayout === 'magazine' ? 'Magazine' : 'Brochure'} Footer Frame ]
                      </div>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </motion.div>
          </div>
        </div>

        {/* Documentation Panel (Bottom) */}
        <AnimatePresence>
          {isDocVisible && (
            <motion.div 
              initial={{ height: 0 }}
              animate={{ 
                height: isDocFullscreen ? '100%' : (isResizing ? docHeight : (isDocExpanded ? 450 : 192)) 
              }}
              exit={{ height: 0 }}
              className={cn(
                "bg-[#2d2d2d] border-t border-[#111] flex flex-col overflow-hidden shadow-2xl relative z-20",
                isDocFullscreen && "absolute inset-0 z-40 border-t-0"
              )}
            >
              {/* Resize Handle - Hidden in Fullscreen */}
              {!isDocFullscreen && (
                <div 
                  className="absolute top-0 left-0 right-0 h-1 cursor-ns-resize hover:bg-blue-500/50 transition-colors z-30"
                  onMouseDown={() => setIsResizing(true)}
                />
              )}
              
              <div 
                className="bg-[#333] px-4 py-2 border-b border-[#111] flex items-center justify-between flex-shrink-0 cursor-pointer hover:bg-[#383838] transition-colors"
                onClick={(e) => {
                  // Only toggle if clicking the bar itself, not buttons
                  if (e.target === e.currentTarget || (e.target as HTMLElement).parentElement === e.currentTarget) {
                    if (isDocFullscreen) {
                      setIsDocFullscreen(false);
                    } else {
                      setIsDocExpanded(!isDocExpanded);
                    }
                  }
                }}
              >
                <div className="flex items-center space-x-4">
                  <div className="flex items-center space-x-2">
                    <Info size={14} className="text-blue-400" />
                    <span className="text-[10px] font-bold uppercase tracking-wider">
                      {isDocFullscreen ? 'Full Documentation' : 'Documentation'}
                    </span>
                  </div>
                  
                  {/* Subsection Navigation Bar */}
                  <div className="flex items-center bg-black/20 rounded-md p-0.5 ml-4">
                    {data.subSections.map((sub) => (
                      <button
                        key={sub.id}
                        onClick={(e) => {
                          e.stopPropagation();
                          setActiveSubSection(sub);
                        }}
                        className={cn(
                          "px-3 py-1 rounded text-[9px] font-bold uppercase transition-all",
                          activeSubSection.id === sub.id 
                            ? "bg-blue-600 text-white shadow-md" 
                            : "text-gray-400 hover:text-gray-200 hover:bg-white/5"
                        )}
                      >
                        {sub.title}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="flex space-x-1">
                    <div className="w-2 h-2 rounded-full bg-red-500/50" />
                    <div className="w-2 h-2 rounded-full bg-yellow-500/50" />
                    <div className="w-2 h-2 rounded-full bg-green-500/50" />
                  </div>
                  <div className="flex items-center space-x-2 border-l border-white/10 pl-4 ml-2">
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        setIsDocFullscreen(!isDocFullscreen);
                      }} 
                      className={cn(
                        "transition-colors p-1 rounded",
                        isDocFullscreen ? "text-blue-400 bg-blue-500/10" : "text-gray-500 hover:text-white hover:bg-white/5"
                      )}
                      title={isDocFullscreen ? "Exit Fullscreen" : "Fullscreen"}
                    >
                      {isDocFullscreen ? <Minimize2 size={14} /> : <Maximize2 size={14} />}
                    </button>
                    {!isDocFullscreen && (
                      <button 
                        onClick={(e) => {
                          e.stopPropagation();
                          setIsDocExpanded(!isDocExpanded);
                        }} 
                        className="text-gray-500 hover:text-white transition-colors p-1 hover:bg-white/5 rounded"
                        title={isDocExpanded ? "Minimize" : "Expand"}
                      >
                        {isDocExpanded ? <ChevronRight size={14} className="rotate-90" /> : <ChevronRight size={14} className="-rotate-90" />}
                      </button>
                    )}
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        setIsDocVisible(false);
                        setIsDocFullscreen(false);
                      }} 
                      className="text-gray-500 hover:text-white transition-colors p-1 hover:bg-white/5 rounded"
                    >
                      <X size={14} />
                    </button>
                  </div>
                </div>
              </div>
              <div className="p-6 text-sm leading-relaxed text-gray-300 custom-scrollbar overflow-y-auto flex-grow">
                <div className="prose prose-invert prose-sm max-w-none">
                  <h3 className="text-white text-lg mb-4 flex items-center">
                    <ChevronRight size={18} className="text-blue-500 mr-1" />
                    Understanding {activeSubSection.title}
                  </h3>
                  <p className="mb-4 italic opacity-80 border-l-2 border-blue-500 pl-4 py-1">
                    {activeSubSection.content}
                  </p>
                  
                  {activeSubSection.id === 'painting-drawing' && (
                    <div className="space-y-4">
                      <p>
                        Graphic software can be categorized into two main types: <strong>Raster (Bitmapped)</strong> and <strong>Vector</strong>.
                      </p>
                      <div className="grid grid-cols-2 gap-4 my-6">
                        <div className="bg-black/20 p-4 rounded-lg border border-white/5">
                          <h4 className="text-blue-400 font-bold mb-2 uppercase text-[10px]">Raster Graphics</h4>
                          <p className="text-xs opacity-70">Composed of pixels. Ideal for complex color gradients and photographs. Examples: Photoshop, GIMP, Paint.</p>
                        </div>
                        <div className="bg-black/20 p-4 rounded-lg border border-white/5">
                          <h4 className="text-emerald-400 font-bold mb-2 uppercase text-[10px]">Vector Graphics</h4>
                          <p className="text-xs opacity-70">Defined by mathematical paths. Infinite scalability without loss of quality. Examples: Illustrator, CorelDRAW.</p>
                        </div>
                      </div>
                    </div>
                  )}

                  {activeSubSection.id === 'photo-editing' && (
                    <div className="space-y-4">
                      <p>
                        Photo editing involves manipulating digital images to improve their appearance or convey a specific message. Common operations include:
                      </p>
                      <ul className="list-disc pl-5 space-y-2 opacity-80">
                        <li><strong>Color Correction:</strong> Adjusting white balance, exposure, and saturation.</li>
                        <li><strong>Retouching:</strong> Removing imperfections or unwanted elements using tools like the Clone Stamp.</li>
                        <li><strong>Compositing:</strong> Combining multiple images into a single cohesive piece using layers and masks.</li>
                      </ul>
                      <p className="mt-4 text-xs bg-yellow-500/10 border border-yellow-500/20 p-3 rounded italic">
                        <strong>Ethics Note:</strong> Digital manipulation raises important questions about authenticity in journalism and advertising.
                      </p>
                    </div>
                  )}

                  {activeSubSection.id === 'dtp' && (
                    <div className="space-y-4">
                      <p>
                        <strong>Desktop Publishing (DTP)</strong> software is used to create page layouts for print or digital distribution. Unlike word processors, DTP focuses on the <strong>visual arrangement</strong> of elements.
                      </p>
                      <div className="bg-blue-500/10 p-4 rounded-lg border border-blue-500/20 my-4">
                        <h4 className="text-white font-bold mb-2 text-xs">Frame-Based Layout</h4>
                        <p className="text-xs opacity-80">DTP uses "frames" or "containers" to hold text and images. This allows for precise positioning and complex overlapping that standard word processors cannot achieve.</p>
                      </div>
                      <p>Professional DTP software like <strong>Adobe InDesign</strong> or <strong>QuarkXPress</strong> provides advanced features for typography, color management (CMYK), and prepress preparation.</p>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Zoom Controls Overlay */}
        <div className="absolute bottom-6 left-6 bg-[#333] rounded-full px-4 py-2 flex items-center space-x-4 shadow-2xl border border-[#111] z-30">
          <button onClick={() => setZoom(z => Math.max(20, z - 10))} className="hover:text-white transition-colors"><Minimize2 size={16} /></button>
          <span className="text-[10px] font-bold min-w-[40px] text-center font-mono">{zoom}%</span>
          <button onClick={() => setZoom(z => Math.min(200, z + 10))} className="hover:text-white transition-colors"><Maximize2 size={16} /></button>
        </div>
      </div>

      {/* Right Panels */}
      <div className="w-64 mt-8 bg-[#2d2d2d] border-l border-[#111] flex flex-col z-20 shadow-[-10px_0_30px_rgba(0,0,0,0.3)]">
        
        {/* Properties Panel */}
        <div className="p-4 border-b border-[#111]">
          <div className="flex items-center justify-between mb-4">
            <span className="text-[10px] font-bold uppercase tracking-wider opacity-60">Properties</span>
            <Sliders size={14} className="opacity-50" />
          </div>
          <div className="space-y-4">
            {activeSubSection.id === 'painting-drawing' ? (
              <>
                <div className="space-y-1.5">
                  <div className="flex justify-between text-[8px] uppercase opacity-60">
                    <span>Brush Size</span>
                    <span>{brushSize}px</span>
                  </div>
                  <input 
                    type="range" min="1" max="50" value={brushSize}
                    onChange={(e) => setBrushSize(parseInt(e.target.value))}
                    className="w-full h-1 bg-black/30 rounded-lg appearance-none cursor-pointer accent-blue-500"
                  />
                </div>
                <div className="space-y-1.5">
                  <div className="flex justify-between text-[8px] uppercase opacity-60">
                    <span>Opacity</span>
                    <span>100%</span>
                  </div>
                  <input 
                    type="range" min="0" max="100" defaultValue="100"
                    className="w-full h-1 bg-black/30 rounded-lg appearance-none cursor-pointer accent-blue-500"
                  />
                </div>
              </>
            ) : activeSubSection.id === 'photo-editing' ? (
              <>
                <div className="space-y-1.5">
                  <div className="flex justify-between text-[8px] uppercase opacity-60">
                    <span>Brightness</span>
                    <span>{photoFilter.brightness}%</span>
                  </div>
                  <input 
                    type="range" min="0" max="200" value={photoFilter.brightness}
                    onChange={(e) => setPhotoFilter({...photoFilter, brightness: parseInt(e.target.value)})}
                    className="w-full h-1 bg-black/30 rounded-lg appearance-none cursor-pointer accent-blue-500"
                  />
                </div>
                <div className="space-y-1.5">
                  <div className="flex justify-between text-[8px] uppercase opacity-60">
                    <span>Contrast</span>
                    <span>{photoFilter.contrast}%</span>
                  </div>
                  <input 
                    type="range" min="0" max="200" value={photoFilter.contrast}
                    onChange={(e) => setPhotoFilter({...photoFilter, contrast: parseInt(e.target.value)})}
                    className="w-full h-1 bg-black/30 rounded-lg appearance-none cursor-pointer accent-blue-500"
                  />
                </div>
                <div className="space-y-1.5">
                  <div className="flex justify-between text-[8px] uppercase opacity-60">
                    <span>Hue Rotate</span>
                    <span>{photoFilter.hueRotate}deg</span>
                  </div>
                  <input 
                    type="range" min="0" max="360" value={photoFilter.hueRotate}
                    onChange={(e) => setPhotoFilter({...photoFilter, hueRotate: parseInt(e.target.value)})}
                    className="w-full h-1 bg-black/30 rounded-lg appearance-none cursor-pointer accent-blue-500"
                  />
                </div>
                <div className="space-y-1.5">
                  <div className="flex justify-between text-[8px] uppercase opacity-60">
                    <span>Saturation</span>
                    <span>{photoFilter.saturate}%</span>
                  </div>
                  <input 
                    type="range" min="0" max="200" value={photoFilter.saturate}
                    onChange={(e) => setPhotoFilter({...photoFilter, saturate: parseInt(e.target.value)})}
                    className="w-full h-1 bg-black/30 rounded-lg appearance-none cursor-pointer accent-blue-500"
                  />
                </div>
                <div className="space-y-1.5">
                  <div className="flex justify-between text-[8px] uppercase opacity-60">
                    <span>Sepia</span>
                    <span>{photoFilter.sepia}%</span>
                  </div>
                  <input 
                    type="range" min="0" max="100" value={photoFilter.sepia}
                    onChange={(e) => setPhotoFilter({...photoFilter, sepia: parseInt(e.target.value)})}
                    className="w-full h-1 bg-black/30 rounded-lg appearance-none cursor-pointer accent-blue-500"
                  />
                </div>
                <div className="space-y-1.5">
                  <div className="flex justify-between text-[8px] uppercase opacity-60">
                    <span>Grayscale</span>
                    <span>{photoFilter.grayscale}%</span>
                  </div>
                  <input 
                    type="range" min="0" max="100" value={photoFilter.grayscale}
                    onChange={(e) => setPhotoFilter({...photoFilter, grayscale: parseInt(e.target.value)})}
                    className="w-full h-1 bg-black/30 rounded-lg appearance-none cursor-pointer accent-blue-500"
                  />
                </div>
                <button 
                  onClick={() => setPhotoFilter({ brightness: 100, contrast: 100, grayscale: 0, hueRotate: 0, saturate: 100, sepia: 0 })}
                  className="w-full py-1 bg-blue-600/20 text-blue-400 text-[10px] font-bold rounded hover:bg-blue-600/30 transition-colors mt-2"
                >
                  RESET FILTERS
                </button>
              </>
            ) : (
              <div className="space-y-3">
                <span className="text-[8px] uppercase opacity-60 block">Layout Presets</span>
                <div className="grid grid-cols-2 gap-2">
                  <button 
                    onClick={() => setDtpLayout('magazine')}
                    className={cn(
                      "p-2 rounded border text-[10px] font-bold transition-all",
                      dtpLayout === 'magazine' ? "bg-blue-600 border-blue-400 text-white shadow-lg shadow-blue-600/20" : "bg-[#333] border-[#444] hover:bg-[#444]"
                    )}
                  >
                    Magazine
                  </button>
                  <button 
                    onClick={() => setDtpLayout('brochure')}
                    className={cn(
                      "p-2 rounded border text-[10px] font-bold transition-all",
                      dtpLayout === 'brochure' ? "bg-emerald-600 border-emerald-400 text-white shadow-lg shadow-emerald-600/20" : "bg-[#333] border-[#444] hover:bg-[#444]"
                    )}
                  >
                    Brochure
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Layers Panel */}
        <div className="flex-grow flex flex-col">
          <div className="p-4 flex items-center justify-between border-b border-[#111]">
            <div className="flex items-center space-x-2">
              <Layers size={14} className="opacity-60" />
              <span className="text-[10px] font-bold uppercase tracking-wider opacity-60">Layers</span>
            </div>
            <div className="flex space-x-2">
              <Plus size={12} className="opacity-40 hover:opacity-100 cursor-pointer" onClick={() => showDemoInfo('New Layer')} />
              <Trash2 size={12} className="opacity-40 hover:opacity-100 cursor-pointer" onClick={() => showDemoInfo('Delete Layer')} />
            </div>
          </div>
          <div className="flex-grow overflow-y-auto custom-scrollbar p-2 space-y-1 bg-[#1e1e1e]">
            {layers.map(layer => (
              <div 
                key={layer.id}
                onClick={() => setSelectedLayerId(layer.id)}
                className={cn(
                  "flex items-center p-2 rounded transition-all cursor-pointer group border",
                  selectedLayerId === layer.id 
                    ? "bg-[#3e3e3e] border-blue-500/50 shadow-lg shadow-blue-500/5" 
                    : "bg-transparent border-transparent hover:bg-white/5"
                )}
              >
                <button 
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleLayerVisibility(layer.id);
                  }}
                  className={cn(
                    "mr-3 transition-opacity",
                    layer.visible ? "opacity-100 text-blue-400" : "opacity-30"
                  )}
                >
                  {layer.visible ? <Eye size={14} /> : <EyeOff size={14} />}
                </button>
                <div className={cn(
                  "w-8 h-6 rounded-sm mr-3 border border-black/40 shadow-inner",
                  layer.id === 'background' ? "bg-white" : "bg-blue-500/20"
                )} />
                <div className="flex flex-col min-w-0">
                  <span className={cn(
                    "text-[10px] font-medium truncate",
                    !layer.visible && "opacity-30"
                  )}>
                    {layer.name}
                  </span>
                  {selectedLayerId === layer.id && (
                    <span className="text-[8px] text-blue-400 font-bold uppercase tracking-tighter">Active</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Status Bar */}
      <div className="absolute bottom-0 left-0 right-0 h-6 bg-[#2d2d2d] border-t border-[#111] flex items-center px-4 text-[9px] z-30 opacity-60 select-none">
        <div className="flex items-center space-x-4">
          <span>Doc: {activeSubSection.id}.psd</span>
          <span>800 x 600 px (300 ppi)</span>
        </div>
        <div className="flex-grow" />
        <div className="flex items-center space-x-4">
          <span>Layer: {layers.find(l => l.id === selectedLayerId)?.name}</span>
          <span>Zoom: {zoom}%</span>
        </div>
      </div>
    </div>
  );
}

