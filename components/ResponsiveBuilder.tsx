import React, { useState, useEffect } from 'react';
import { RotateCcw, Code, Copy, Check, Smartphone, Tablet, Monitor, GripVertical, Info } from 'lucide-react';

interface BreakpointStyles {
  columns: number;
  gap: number;
  bgColor: string;
  fontSize: number;
}

const DEFAULT_BASE_STYLES: BreakpointStyles = { columns: 1, gap: 10, bgColor: '#3b82f6', fontSize: 16 };
const DEFAULT_SM_STYLES: BreakpointStyles = { columns: 2, gap: 15, bgColor: '#eab308', fontSize: 18 };
const DEFAULT_LG_STYLES: BreakpointStyles = { columns: 3, gap: 20, bgColor: '#10b981', fontSize: 20 };

const ResponsiveBuilder: React.FC = () => {
  const [viewportWidth, setViewportWidth] = useState(400); // Start at mobile width
  const [baseStyles, setBaseStyles] = useState<BreakpointStyles>(DEFAULT_BASE_STYLES);
  const [smStyles, setSmStyles] = useState<BreakpointStyles>(DEFAULT_SM_STYLES);
  const [lgStyles, setLgStyles] = useState<BreakpointStyles>(DEFAULT_LG_STYLES);
  
  const [activeTab, setActiveTab] = useState<'base' | 'sm' | 'lg'>('base');
  const [showMarkup, setShowMarkup] = useState(true);
  const [copiedCSS, setCopiedCSS] = useState(false);
  const [copiedHTML, setCopiedHTML] = useState(false);

  // Derived state to determine which breakpoint is currently "active" based on viewportWidth
  // Breakpoints: sm: 640px, lg: 1024px
  const getCurrentActiveBreakpoint = () => {
    if (viewportWidth >= 1024) return 'lg';
    if (viewportWidth >= 640) return 'sm';
    return 'base';
  };
  
  const currentBreakpoint = getCurrentActiveBreakpoint();

  // Sync the sidebar tab with the current viewport width simulation when user resizes
  useEffect(() => {
    setActiveTab(currentBreakpoint);
  }, [currentBreakpoint]);

  const reset = () => {
    setBaseStyles(DEFAULT_BASE_STYLES);
    setSmStyles(DEFAULT_SM_STYLES);
    setLgStyles(DEFAULT_LG_STYLES);
    setViewportWidth(400);
  };

  const getActiveStyles = (breakpoint: 'base' | 'sm' | 'lg') => {
    if (breakpoint === 'base') return baseStyles;
    if (breakpoint === 'sm') return smStyles;
    return lgStyles;
  };

  const setActiveStyles = (breakpoint: 'base' | 'sm' | 'lg', newStyles: BreakpointStyles) => {
    if (breakpoint === 'base') setBaseStyles(newStyles);
    else if (breakpoint === 'sm') setSmStyles(newStyles);
    else setLgStyles(newStyles);
  };

  const updateStyle = (key: keyof BreakpointStyles, value: any) => {
    const styles = getActiveStyles(activeTab);
    setActiveStyles(activeTab, { ...styles, [key]: value });
  };

  // --- Code Generation ---
  
  const generateCSS = () => {
    let css = `/* Base Styles (Mobile First) */
.container {
  display: grid;
  grid-template-columns: repeat(${baseStyles.columns}, 1fr);
  gap: ${baseStyles.gap}px;
}
.card {
  background: ${baseStyles.bgColor};
  font-size: ${baseStyles.fontSize}px;
  color: white;
  padding: 20px;
  text-align: center;
  border-radius: 8px;
}

/* Small Screens (Tablet) */
@media (min-width: 640px) {
  .container {
    grid-template-columns: repeat(${smStyles.columns}, 1fr);
    gap: ${smStyles.gap}px;
  }
  .card {
    background: ${smStyles.bgColor};
    font-size: ${smStyles.fontSize}px;
  }
}

/* Large Screens (Desktop) */
@media (min-width: 1024px) {
  .container {
    grid-template-columns: repeat(${lgStyles.columns}, 1fr);
    gap: ${lgStyles.gap}px;
  }
  .card {
    background: ${lgStyles.bgColor};
    font-size: ${lgStyles.fontSize}px;
  }
}`;
    return css;
  };

  const generateHTML = () => {
    return `<div class="container">
  <div class="card">Item 1</div>
  <div class="card">Item 2</div>
  <div class="card">Item 3</div>
  <div class="card">Item 4</div>
  <div class="card">Item 5</div>
  <div class="card">Item 6</div>
</div>`;
  };

  const copyToClipboard = (text: string, type: 'css' | 'html') => {
    navigator.clipboard.writeText(text);
    if (type === 'css') {
      setCopiedCSS(true);
      setTimeout(() => setCopiedCSS(false), 2000);
    } else {
      setCopiedHTML(true);
      setTimeout(() => setCopiedHTML(false), 2000);
    }
  };

  // Get current styles to display in the preview box
  // We manually resolve the media query logic here to simulate the browser behavior
  const renderStyles = () => {
    let active = baseStyles;
    if (viewportWidth >= 1024) active = lgStyles;
    else if (viewportWidth >= 640) active = smStyles;

    return {
      container: {
        display: 'grid',
        gridTemplateColumns: `repeat(${active.columns}, 1fr)`,
        gap: `${active.gap}px`,
      },
      card: {
        backgroundColor: active.bgColor,
        fontSize: `${active.fontSize}px`,
      }
    };
  };

  const previewStyles = renderStyles();

  return (
    <div className="flex flex-col lg:flex-row h-full bg-slate-50 text-slate-800 font-sans">
      
      {/* Sidebar */}
      <div className="w-full lg:w-80 bg-white border-r border-slate-200 flex flex-col shrink-0 z-10 shadow-lg lg:shadow-none h-full overflow-hidden">
        
        {/* Breakpoint Tabs */}
        <div className="flex border-b border-slate-200">
          <button 
            onClick={() => { setActiveTab('base'); setViewportWidth(400); }} 
            className={`flex-1 py-3 text-[10px] font-bold uppercase tracking-wider transition-colors border-b-2 flex flex-col items-center gap-1 ${activeTab === 'base' ? 'border-brand-600 text-brand-600 bg-brand-50' : 'border-transparent text-slate-500 hover:bg-slate-50'}`}
          >
             <Smartphone size={16} /> Base
          </button>
          <button 
            onClick={() => { setActiveTab('sm'); setViewportWidth(768); }} 
            className={`flex-1 py-3 text-[10px] font-bold uppercase tracking-wider transition-colors border-b-2 flex flex-col items-center gap-1 ${activeTab === 'sm' ? 'border-brand-600 text-brand-600 bg-brand-50' : 'border-transparent text-slate-500 hover:bg-slate-50'}`}
          >
             <Tablet size={16} /> ≥640px
          </button>
          <button 
            onClick={() => { setActiveTab('lg'); setViewportWidth(1200); }} 
            className={`flex-1 py-3 text-[10px] font-bold uppercase tracking-wider transition-colors border-b-2 flex flex-col items-center gap-1 ${activeTab === 'lg' ? 'border-brand-600 text-brand-600 bg-brand-50' : 'border-transparent text-slate-500 hover:bg-slate-50'}`}
          >
             <Monitor size={16} /> ≥1024px
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-6 scrollbar-thin scrollbar-thumb-slate-300">
           
           <div className={`p-3 rounded border text-xs leading-relaxed ${
               activeTab === 'base' ? 'bg-blue-50 border-blue-100 text-blue-800' :
               activeTab === 'sm' ? 'bg-yellow-50 border-yellow-100 text-yellow-800' :
               'bg-emerald-50 border-emerald-100 text-emerald-800'
           }`}>
               <strong>{activeTab === 'base' ? 'Mobile First' : activeTab === 'sm' ? 'Tablet Styles' : 'Desktop Styles'}</strong>
               <p className="mt-1">
                   {activeTab === 'base' 
                    ? "Default styles applied to all devices, unless overridden." 
                    : `Styles applied when width is ≥ ${activeTab === 'sm' ? '640px' : '1024px'}.`}
               </p>
           </div>

           <div className="space-y-4">
              <h3 className="text-[10px] font-black text-slate-400 uppercase">Grid Layout</h3>
              
              <div className="space-y-3">
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-700">Columns</label>
                    <div className="flex gap-2">
                        {[1, 2, 3, 4].map(cols => (
                            <button
                                key={cols}
                                onClick={() => updateStyle('columns', cols)}
                                className={`flex-1 py-2 border rounded text-sm font-bold transition-all ${getActiveStyles(activeTab).columns === cols ? 'bg-slate-800 text-white border-slate-800' : 'bg-white text-slate-600 hover:bg-slate-50'}`}
                            >
                                {cols}
                            </button>
                        ))}
                    </div>
                  </div>

                  <div className="space-y-1">
                      <div className="flex justify-between">
                         <label className="text-xs font-bold text-slate-700">Gap (px)</label>
                         <span className="text-xs font-mono text-slate-400">{getActiveStyles(activeTab).gap}</span>
                      </div>
                      <input 
                         type="range" min="0" max="50" 
                         value={getActiveStyles(activeTab).gap} 
                         onChange={(e) => updateStyle('gap', Number(e.target.value))}
                         className="w-full accent-brand-600"
                      />
                  </div>
              </div>
           </div>

           <div className="space-y-4 pt-4 border-t border-slate-100">
              <h3 className="text-[10px] font-black text-slate-400 uppercase">Card Appearance</h3>
              
              <div className="space-y-3">
                 <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-700">Background Color</label>
                    <div className="flex items-center gap-2">
                       <input 
                         type="color" 
                         value={getActiveStyles(activeTab).bgColor} 
                         onChange={(e) => updateStyle('bgColor', e.target.value)}
                         className="h-9 w-9 p-0 border border-slate-300 rounded cursor-pointer"
                       />
                       <span className="text-xs text-slate-500 font-mono">{getActiveStyles(activeTab).bgColor}</span>
                    </div>
                 </div>

                 <div className="space-y-1">
                      <div className="flex justify-between">
                         <label className="text-xs font-bold text-slate-700">Font Size (px)</label>
                         <span className="text-xs font-mono text-slate-400">{getActiveStyles(activeTab).fontSize}</span>
                      </div>
                      <input 
                         type="range" min="12" max="32" 
                         value={getActiveStyles(activeTab).fontSize} 
                         onChange={(e) => updateStyle('fontSize', Number(e.target.value))}
                         className="w-full accent-brand-600"
                      />
                  </div>
              </div>
           </div>
        </div>

        <div className="p-4 border-t border-slate-200 bg-slate-50 flex justify-between">
           <button onClick={reset} className="text-xs font-semibold text-slate-500 hover:text-slate-800 flex items-center gap-1.5 transition-colors">
             <RotateCcw size={14} /> Reset
           </button>
           <button 
             onClick={() => setShowMarkup(!showMarkup)}
             className={`text-xs font-bold flex items-center gap-1.5 px-3 py-1.5 rounded transition-colors ${showMarkup ? 'bg-brand-100 text-brand-700' : 'text-brand-600 hover:bg-brand-50'}`}
           >
             <Code size={14} /> {showMarkup ? 'Hide Markup' : 'View Markup'}
           </button>
        </div>
      </div>

      {/* Preview Area */}
      <div className="flex-1 bg-slate-100 p-4 lg:p-8 overflow-auto flex flex-col gap-6 relative">
         
         {showMarkup && (
           <div className="w-full bg-white rounded-lg shadow-lg border border-slate-200 overflow-hidden shrink-0 animate-in slide-in-from-top-4 duration-300">
             <div className="bg-slate-900 px-4 py-2 border-b border-slate-800 flex justify-between items-center">
               <h3 className="text-white font-bold text-sm tracking-wide">Markup & Styles</h3>
             </div>
             <div className="grid grid-cols-1 lg:grid-cols-2 divide-y lg:divide-y-0 lg:divide-x divide-slate-200">
               {/* CSS Pane */}
               <div className="relative group">
                 <div className="absolute top-2 right-2 flex gap-2">
                    <span className="text-[10px] font-bold text-slate-400 uppercase bg-slate-100 px-1.5 rounded">CSS</span>
                    <button onClick={() => copyToClipboard(generateCSS(), 'css')} className="p-1 hover:bg-slate-100 rounded text-slate-400 hover:text-brand-600">
                      {copiedCSS ? <Check size={14} /> : <Copy size={14} />}
                    </button>
                 </div>
                 <pre className="p-4 text-xs font-mono text-slate-600 leading-relaxed overflow-x-auto bg-slate-50/50 h-full max-h-40">
                   {generateCSS()}
                 </pre>
               </div>
               {/* HTML Pane */}
               <div className="relative group">
                 <div className="absolute top-2 right-2 flex gap-2">
                    <span className="text-[10px] font-bold text-slate-400 uppercase bg-slate-100 px-1.5 rounded">HTML</span>
                    <button onClick={() => copyToClipboard(generateHTML(), 'html')} className="p-1 hover:bg-slate-100 rounded text-slate-400 hover:text-brand-600">
                      {copiedHTML ? <Check size={14} /> : <Copy size={14} />}
                    </button>
                 </div>
                 <pre className="p-4 text-xs font-mono text-slate-600 leading-relaxed overflow-x-auto bg-slate-50/50 h-full max-h-40">
                   {generateHTML()}
                 </pre>
               </div>
             </div>
           </div>
        )}

        {/* Global Parent Controls (Device Width Simulator) */}
        <div className="bg-white px-4 py-3 rounded-lg shadow-sm border border-slate-200 flex flex-col items-center gap-3 w-full max-w-3xl mx-auto z-10 sticky top-0">
           <div className="flex items-center justify-between w-full">
              <span className="text-xs font-bold text-slate-500 uppercase flex items-center gap-1">
                <Monitor size={14}/> Device Width
              </span>
              <span className="text-sm font-mono font-bold text-slate-700 bg-slate-100 px-2 py-0.5 rounded border border-slate-200">{viewportWidth}px</span>
           </div>
           
           <div className="w-full relative h-6 flex items-center">
              {/* Breakpoint Markers */}
              <div className="absolute top-0 bottom-0 left-0 w-full pointer-events-none">
                 <div className="absolute left-[0%] h-full w-px bg-slate-300"></div>
                 <div className="absolute left-[32%] top-[-8px] text-[9px] text-slate-400 font-bold ml-1">640px (sm)</div>
                 <div className="absolute left-[32%] h-full w-px bg-yellow-400 z-10"></div>
                 <div className="absolute left-[51.2%] top-[-8px] text-[9px] text-slate-400 font-bold ml-1">1024px (lg)</div>
                 <div className="absolute left-[51.2%] h-full w-px bg-emerald-400 z-10"></div>
              </div>
              
              <input 
                  type="range" min="300" max="2000" 
                  value={viewportWidth} 
                  onChange={(e) => setViewportWidth(Number(e.target.value))} 
                  className="w-full accent-slate-600 relative z-20 cursor-col-resize"
               />
           </div>
           
           <div className="flex gap-2 w-full justify-center">
               <button onClick={() => setViewportWidth(375)} className="text-[10px] px-2 py-1 bg-slate-50 border border-slate-200 rounded hover:bg-slate-100">iPhone SE (375px)</button>
               <button onClick={() => setViewportWidth(768)} className="text-[10px] px-2 py-1 bg-slate-50 border border-slate-200 rounded hover:bg-slate-100">iPad (768px)</button>
               <button onClick={() => setViewportWidth(1366)} className="text-[10px] px-2 py-1 bg-slate-50 border border-slate-200 rounded hover:bg-slate-100">Laptop (1366px)</button>
           </div>
        </div>

        {/* Visual Playground */}
        <div className="flex-1 w-full overflow-hidden relative flex flex-col items-center justify-start p-8 overflow-y-auto">
             
             {/* SIMULATED BROWSER WINDOW */}
             <div 
               className="bg-white shadow-2xl rounded-lg overflow-hidden border border-slate-300 transition-all duration-300 flex flex-col"
               style={{
                  width: `${Math.min(viewportWidth, 1200)}px`, // Cap visual width at 1200 so it fits in screen, but logic uses real width
                  maxWidth: '100%',
                  minHeight: '400px',
               }}
             >
                {/* Browser Toolbar */}
                <div className="h-8 bg-slate-100 border-b border-slate-200 flex items-center px-3 gap-2">
                    <div className="flex gap-1.5">
                        <div className="w-2.5 h-2.5 rounded-full bg-red-400"></div>
                        <div className="w-2.5 h-2.5 rounded-full bg-amber-400"></div>
                        <div className="w-2.5 h-2.5 rounded-full bg-emerald-400"></div>
                    </div>
                    <div className="flex-1 bg-white h-5 rounded border border-slate-200 mx-2 flex items-center px-2 text-[10px] text-slate-400 font-mono">
                        my-website.com
                    </div>
                </div>

                {/* Simulated Content */}
                <div className="p-6 overflow-y-auto flex-1 bg-slate-50">
                    
                    {/* Active Media Query Badge */}
                    <div className="mb-4 flex justify-center">
                        <div className={`px-3 py-1 rounded-full text-xs font-bold shadow-sm border ${
                            currentBreakpoint === 'base' ? 'bg-blue-100 text-blue-700 border-blue-200' :
                            currentBreakpoint === 'sm' ? 'bg-yellow-100 text-yellow-700 border-yellow-200' :
                            'bg-emerald-100 text-emerald-700 border-emerald-200'
                        }`}>
                            Current Rule: {
                                currentBreakpoint === 'base' ? 'Default' :
                                currentBreakpoint === 'sm' ? '@media (min-width: 640px)' :
                                '@media (min-width: 1024px)'
                            }
                        </div>
                    </div>

                    <div style={previewStyles.container as any}>
                        {[1, 2, 3, 4, 5, 6].map(i => (
                            <div key={i} style={previewStyles.card as any} className="shadow-sm border border-black/5 transition-all duration-500">
                                <div className="font-bold">Item {i}</div>
                                <div className="text-[10px] opacity-80 mt-1">
                                    Width: {Math.floor(100 / previewStyles.container.gridTemplateColumns.split(' ').length)}%
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="mt-8 p-4 bg-white border border-slate-200 rounded text-center text-slate-500 text-sm">
                        <p>Resize the slider above to see the layout change!</p>
                    </div>

                </div>
             </div>

             {viewportWidth > 1200 && (
                 <p className="mt-4 text-xs text-slate-400 italic">
                     (Visual preview scaled down to fit screen, logic running at {viewportWidth}px)
                 </p>
             )}

        </div>
      </div>
    </div>
  );
};

export default ResponsiveBuilder;