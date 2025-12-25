import React, { useState } from 'react';
import { RotateCcw, Code, Copy, Check, Aperture, Layers, Droplets } from 'lucide-react';

interface FilterState {
  blur: number; // px
  brightness: number; // %
  contrast: number; // %
  grayscale: number; // %
  hueRotate: number; // deg
  invert: number; // %
  saturate: number; // %
  sepia: number; // %
}

interface BlendState {
  mode: string;
}

const DEFAULT_FILTERS: FilterState = {
  blur: 0,
  brightness: 100,
  contrast: 100,
  grayscale: 0,
  hueRotate: 0,
  invert: 0,
  saturate: 100,
  sepia: 0,
};

const DEFAULT_BACKDROP: FilterState = {
  blur: 10,
  brightness: 100,
  contrast: 100,
  grayscale: 0,
  hueRotate: 0,
  invert: 0,
  saturate: 150,
  sepia: 0,
};

const BLEND_MODES = [
  'normal', 'multiply', 'screen', 'overlay', 'darken', 'lighten', 
  'color-dodge', 'color-burn', 'hard-light', 'soft-light', 'difference', 'exclusion'
];

const FiltersBuilder: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'filter' | 'backdrop' | 'blend'>('backdrop');
  
  const [filters, setFilters] = useState<FilterState>(DEFAULT_FILTERS);
  const [backdrop, setBackdrop] = useState<FilterState>(DEFAULT_BACKDROP);
  const [blendMode, setBlendMode] = useState<string>('normal');
  
  const [showMarkup, setShowMarkup] = useState(false);
  const [copiedCSS, setCopiedCSS] = useState(false);
  const [copiedHTML, setCopiedHTML] = useState(false);

  const reset = () => {
    setFilters(DEFAULT_FILTERS);
    setBackdrop(DEFAULT_BACKDROP);
    setBlendMode('normal');
  };

  const handleFilterChange = (key: keyof FilterState, value: number, isBackdrop: boolean) => {
    if (isBackdrop) {
      setBackdrop(prev => ({ ...prev, [key]: value }));
    } else {
      setFilters(prev => ({ ...prev, [key]: value }));
    }
  };

  const constructFilterString = (state: FilterState) => {
    const parts = [];
    if (state.blur > 0) parts.push(`blur(${state.blur}px)`);
    if (state.brightness !== 100) parts.push(`brightness(${state.brightness}%)`);
    if (state.contrast !== 100) parts.push(`contrast(${state.contrast}%)`);
    if (state.grayscale > 0) parts.push(`grayscale(${state.grayscale}%)`);
    if (state.hueRotate > 0) parts.push(`hue-rotate(${state.hueRotate}deg)`);
    if (state.invert > 0) parts.push(`invert(${state.invert}%)`);
    if (state.saturate !== 100) parts.push(`saturate(${state.saturate}%)`);
    if (state.sepia > 0) parts.push(`sepia(${state.sepia}%)`);
    
    return parts.length > 0 ? parts.join(' ') : 'none';
  };

  const generateCSS = () => {
    let css = `.container {
  /* Background image to show effects */
  background-image: url('https://images.unsplash.com/photo-1558591710-4b4a1ae0f04d?w=800&q=80');
  background-size: cover;
  background-position: center;
  display: flex;
  align-items: center;
  justify-content: center;
}

.effect-card {
  width: 300px;
  height: 200px;
  border-radius: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-weight: bold;
  font-size: 1.5rem;
  border: 1px solid rgba(255,255,255,0.2);`;

    if (activeTab === 'filter') {
       css += `\n  background-color: rgba(255, 255, 255, 0.2);`;
       const filterStr = constructFilterString(filters);
       if (filterStr !== 'none') css += `\n  filter: ${filterStr};`;
    } 
    else if (activeTab === 'backdrop') {
       css += `\n  background-color: rgba(255, 255, 255, 0.1);`;
       const backdropStr = constructFilterString(backdrop);
       if (backdropStr !== 'none') css += `\n  backdrop-filter: ${backdropStr};`;
    }
    else {
       css += `\n  background-color: #f43f5e;`;
       if (blendMode !== 'normal') css += `\n  mix-blend-mode: ${blendMode};`;
    }

    css += `\n}`;
    return css;
  };

  const generateHTML = () => {
    return `<div class="container">
  <div class="effect-card">
    ${activeTab === 'filter' ? 'Filter' : activeTab === 'backdrop' ? 'Glass' : 'Blend'}
  </div>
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

  const renderSliders = (state: FilterState, isBackdrop: boolean) => (
    <div className="space-y-4 animate-in fade-in duration-300">
       <div className="space-y-1">
          <div className="flex justify-between text-xs">
             <span className="font-bold text-slate-600">Blur (px)</span>
             <span className="font-mono text-slate-400">{state.blur}</span>
          </div>
          <input type="range" min="0" max="20" value={state.blur} onChange={(e) => handleFilterChange('blur', Number(e.target.value), isBackdrop)} className="w-full accent-brand-600" />
       </div>
       <div className="space-y-1">
          <div className="flex justify-between text-xs">
             <span className="font-bold text-slate-600">Brightness (%)</span>
             <span className="font-mono text-slate-400">{state.brightness}</span>
          </div>
          <input type="range" min="0" max="200" value={state.brightness} onChange={(e) => handleFilterChange('brightness', Number(e.target.value), isBackdrop)} className="w-full accent-brand-600" />
       </div>
       <div className="space-y-1">
          <div className="flex justify-between text-xs">
             <span className="font-bold text-slate-600">Contrast (%)</span>
             <span className="font-mono text-slate-400">{state.contrast}</span>
          </div>
          <input type="range" min="0" max="200" value={state.contrast} onChange={(e) => handleFilterChange('contrast', Number(e.target.value), isBackdrop)} className="w-full accent-brand-600" />
       </div>
       <div className="space-y-1">
          <div className="flex justify-between text-xs">
             <span className="font-bold text-slate-600">Saturate (%)</span>
             <span className="font-mono text-slate-400">{state.saturate}</span>
          </div>
          <input type="range" min="0" max="200" value={state.saturate} onChange={(e) => handleFilterChange('saturate', Number(e.target.value), isBackdrop)} className="w-full accent-brand-600" />
       </div>
       <div className="space-y-1">
          <div className="flex justify-between text-xs">
             <span className="font-bold text-slate-600">Grayscale (%)</span>
             <span className="font-mono text-slate-400">{state.grayscale}</span>
          </div>
          <input type="range" min="0" max="100" value={state.grayscale} onChange={(e) => handleFilterChange('grayscale', Number(e.target.value), isBackdrop)} className="w-full accent-brand-600" />
       </div>
       <div className="space-y-1">
          <div className="flex justify-between text-xs">
             <span className="font-bold text-slate-600">Sepia (%)</span>
             <span className="font-mono text-slate-400">{state.sepia}</span>
          </div>
          <input type="range" min="0" max="100" value={state.sepia} onChange={(e) => handleFilterChange('sepia', Number(e.target.value), isBackdrop)} className="w-full accent-brand-600" />
       </div>
       <div className="space-y-1">
          <div className="flex justify-between text-xs">
             <span className="font-bold text-slate-600">Hue Rotate (deg)</span>
             <span className="font-mono text-slate-400">{state.hueRotate}</span>
          </div>
          <input type="range" min="0" max="360" value={state.hueRotate} onChange={(e) => handleFilterChange('hueRotate', Number(e.target.value), isBackdrop)} className="w-full accent-brand-600" />
       </div>
       <div className="space-y-1">
          <div className="flex justify-between text-xs">
             <span className="font-bold text-slate-600">Invert (%)</span>
             <span className="font-mono text-slate-400">{state.invert}</span>
          </div>
          <input type="range" min="0" max="100" value={state.invert} onChange={(e) => handleFilterChange('invert', Number(e.target.value), isBackdrop)} className="w-full accent-brand-600" />
       </div>
    </div>
  );

  return (
    <div className="flex flex-col lg:flex-row h-full bg-slate-50 text-slate-800 font-sans">
      
      {/* Sidebar */}
      <div className="w-full lg:w-80 bg-white border-r border-slate-200 flex flex-col shrink-0 z-10 shadow-lg lg:shadow-none h-full overflow-hidden">
        
        {/* Tabs */}
        <div className="flex border-b border-slate-200">
          <button 
            onClick={() => setActiveTab('filter')} 
            className={`flex-1 py-3 text-[10px] font-bold uppercase tracking-wider transition-colors border-b-2 flex flex-col items-center gap-1 ${activeTab === 'filter' ? 'border-brand-600 text-brand-600 bg-brand-50' : 'border-transparent text-slate-500 hover:bg-slate-50'}`}
          >
             <Aperture size={16} /> Filter
          </button>
          <button 
            onClick={() => setActiveTab('backdrop')} 
            className={`flex-1 py-3 text-[10px] font-bold uppercase tracking-wider transition-colors border-b-2 flex flex-col items-center gap-1 ${activeTab === 'backdrop' ? 'border-brand-600 text-brand-600 bg-brand-50' : 'border-transparent text-slate-500 hover:bg-slate-50'}`}
          >
             <Layers size={16} /> Backdrop
          </button>
          <button 
            onClick={() => setActiveTab('blend')} 
            className={`flex-1 py-3 text-[10px] font-bold uppercase tracking-wider transition-colors border-b-2 flex flex-col items-center gap-1 ${activeTab === 'blend' ? 'border-brand-600 text-brand-600 bg-brand-50' : 'border-transparent text-slate-500 hover:bg-slate-50'}`}
          >
             <Droplets size={16} /> Blend
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 scrollbar-thin scrollbar-thumb-slate-300">
           
           <div className={`p-3 rounded border text-xs leading-relaxed mb-6 ${
               activeTab === 'filter' ? 'bg-amber-50 border-amber-100 text-amber-800' :
               activeTab === 'backdrop' ? 'bg-blue-50 border-blue-100 text-blue-800' :
               'bg-purple-50 border-purple-100 text-purple-800'
           }`}>
               {activeTab === 'filter' && "Standard 'filter' property. Applies graphical effects to the element itself (including its borders and background)."}
               {activeTab === 'backdrop' && "The 'backdrop-filter' property. Applies effects to the area BEHIND the element. Essential for Glassmorphism."}
               {activeTab === 'blend' && "The 'mix-blend-mode' property. Defines how an element's content should blend with the background."}
           </div>

           {activeTab === 'filter' && renderSliders(filters, false)}
           {activeTab === 'backdrop' && renderSliders(backdrop, true)}
           
           {activeTab === 'blend' && (
              <div className="space-y-4 animate-in fade-in duration-300">
                 <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-600">Blend Mode</label>
                    <div className="grid grid-cols-2 gap-2">
                        {BLEND_MODES.map(mode => (
                            <button
                                key={mode}
                                onClick={() => setBlendMode(mode)}
                                className={`py-2 px-2 text-[10px] uppercase font-bold border rounded transition-all ${blendMode === mode ? 'bg-brand-600 text-white border-brand-600' : 'bg-white text-slate-500 border-slate-200 hover:bg-slate-50'}`}
                            >
                                {mode}
                            </button>
                        ))}
                    </div>
                 </div>
              </div>
           )}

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

        <div className="flex-1 bg-slate-900 rounded-xl border border-slate-800 shadow-sm overflow-hidden relative flex flex-col items-center justify-center p-8">
             
             {/* Background Image Container */}
             <div 
                className="w-full h-full max-w-2xl max-h-[500px] rounded-lg shadow-2xl relative overflow-hidden flex items-center justify-center"
                style={{
                    backgroundImage: `url('https://images.unsplash.com/photo-1558591710-4b4a1ae0f04d?w=800&q=80')`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                }}
             >
                {/* The Effect Element */}
                <div 
                    className="w-64 h-64 rounded-2xl flex flex-col items-center justify-center text-center p-6 transition-all duration-300 shadow-xl border border-white/20"
                    style={{
                        backgroundColor: activeTab === 'blend' ? '#f43f5e' : (activeTab === 'backdrop' ? 'rgba(255,255,255,0.1)' : 'rgba(255,255,255,0.2)'),
                        filter: activeTab === 'filter' ? constructFilterString(filters) : 'none',
                        backdropFilter: activeTab === 'backdrop' ? constructFilterString(backdrop) : 'none',
                        WebkitBackdropFilter: activeTab === 'backdrop' ? constructFilterString(backdrop) : 'none',
                        mixBlendMode: activeTab === 'blend' ? blendMode as any : 'normal',
                    }}
                >
                    <span className="text-2xl font-bold text-white drop-shadow-md">
                        {activeTab === 'filter' ? 'Filter' : activeTab === 'backdrop' ? 'Glass' : 'Blend'}
                    </span>
                    <span className="text-white/80 text-xs mt-2 font-medium">
                        {activeTab === 'filter' && "I am filtered."}
                        {activeTab === 'backdrop' && "Background is filtered."}
                        {activeTab === 'blend' && `${blendMode} mode.`}
                    </span>
                </div>
             </div>

        </div>
      </div>
    </div>
  );
};

export default FiltersBuilder;