import React, { useState } from 'react';
import { RotateCcw, Code, Copy, Check, MousePointer2, Layers } from 'lucide-react';

interface TransformState {
  rotateX: number;
  rotateY: number;
  rotateZ: number;
  scale: number;
  translateX: number;
  translateY: number;
  skewX: number;
  skewY: number;
}

interface TransitionConfig {
  duration: number;
  timingFunction: string;
}

const DEFAULT_STATE: TransformState = {
  rotateX: 0,
  rotateY: 0,
  rotateZ: 0,
  scale: 1,
  translateX: 0,
  translateY: 0,
  skewX: 0,
  skewY: 0,
};

const DEFAULT_HOVER_STATE: TransformState = {
  rotateX: 10,
  rotateY: 10,
  rotateZ: 0,
  scale: 1.05,
  translateX: 0,
  translateY: -10,
  skewX: 0,
  skewY: 0,
};

const TransformsBuilder: React.FC = () => {
  const [baseState, setBaseState] = useState<TransformState>(DEFAULT_STATE);
  const [hoverState, setHoverState] = useState<TransformState>(DEFAULT_HOVER_STATE);
  const [transition, setTransition] = useState<TransitionConfig>({ duration: 0.4, timingFunction: 'cubic-bezier(0.4, 0, 0.2, 1)' });
  
  const [activeTab, setActiveTab] = useState<'base' | 'hover'>('hover'); // Default to hover to show effect immediately
  const [showMarkup, setShowMarkup] = useState(false);
  const [copiedCSS, setCopiedCSS] = useState(false);
  const [copiedHTML, setCopiedHTML] = useState(false);
  const [isHovering, setIsHovering] = useState(false);

  const activeConfig = activeTab === 'base' ? baseState : hoverState;
  const setActiveConfig = activeTab === 'base' ? setBaseState : setHoverState;

  const handleChange = (key: keyof TransformState, value: number) => {
    setActiveConfig(prev => ({ ...prev, [key]: value }));
  };

  const reset = () => {
    setBaseState(DEFAULT_STATE);
    setHoverState(DEFAULT_HOVER_STATE);
    setTransition({ duration: 0.4, timingFunction: 'cubic-bezier(0.4, 0, 0.2, 1)' });
  };

  const getTransformString = (state: TransformState) => {
    const parts = [];
    if (state.translateX !== 0 || state.translateY !== 0) parts.push(`translate(${state.translateX}px, ${state.translateY}px)`);
    if (state.rotateX !== 0) parts.push(`rotateX(${state.rotateX}deg)`);
    if (state.rotateY !== 0) parts.push(`rotateY(${state.rotateY}deg)`);
    if (state.rotateZ !== 0) parts.push(`rotateZ(${state.rotateZ}deg)`);
    if (state.scale !== 1) parts.push(`scale(${state.scale})`);
    if (state.skewX !== 0) parts.push(`skewX(${state.skewX}deg)`);
    if (state.skewY !== 0) parts.push(`skewY(${state.skewY}deg)`);
    
    return parts.length > 0 ? parts.join(' ') : 'none';
  };

  const generateCSS = () => {
    let css = `.card {\n  /* Parent needs perspective for 3D effects */\n  perspective: 1000px;\n}\n\n`;
    
    css += `.box {\n  width: 200px;\n  height: 200px;\n  background: linear-gradient(135deg, #6366f1, #a855f7);\n`;
    css += `  transition: transform ${transition.duration}s ${transition.timingFunction};\n`;
    
    const baseTransform = getTransformString(baseState);
    if (baseTransform !== 'none') {
        css += `  transform: ${baseTransform};\n`;
    }
    css += `}\n\n`;

    css += `.box:hover {`;
    const hoverTransform = getTransformString(hoverState);
    css += `\n  transform: ${hoverTransform};\n`;
    css += `}`;

    return css;
  };

  const generateHTML = () => {
    return `<div class="card">
  <div class="box">Hover Me</div>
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

  return (
    <div className="flex flex-col lg:flex-row h-full bg-slate-50 text-slate-800 font-sans">
      
      {/* Sidebar */}
      <div className="w-full lg:w-80 bg-white border-r border-slate-200 flex flex-col shrink-0 z-10 shadow-lg lg:shadow-none h-full overflow-hidden">
        
        {/* Tabs */}
        <div className="flex border-b border-slate-200">
          <button 
            onClick={() => setActiveTab('base')}
            className={`flex-1 py-3 text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-1 transition-colors ${activeTab === 'base' ? 'text-brand-600 border-b-2 border-brand-600 bg-brand-50' : 'text-slate-500 hover:bg-slate-50'}`}
          >
            <Layers size={14} /> Base State
          </button>
          <button 
            onClick={() => setActiveTab('hover')}
            className={`flex-1 py-3 text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-1 transition-colors ${activeTab === 'hover' ? 'text-brand-600 border-b-2 border-brand-600 bg-brand-50' : 'text-slate-500 hover:bg-slate-50'}`}
          >
            <MousePointer2 size={14} /> Hover State
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-6 scrollbar-thin scrollbar-thumb-slate-300">
          
          <div className="bg-brand-50/50 p-3 rounded text-xs text-brand-800 border border-brand-100 mb-4">
            Configuring <strong>{activeTab === 'base' ? 'Initial Appearance' : 'Mouse Hover Effect'}</strong>. 
            {activeTab === 'hover' && " Hover over the box on the right to see changes."}
          </div>

          {/* Translate */}
          <div className="space-y-4 border-b border-slate-100 pb-4">
            <h3 className="text-[10px] font-black text-slate-400 uppercase">Translate (Position)</h3>
            <div className="space-y-3">
                <div>
                    <div className="flex justify-between text-xs mb-1"><span className="font-semibold text-slate-600">X Axis (px)</span> <span className="font-mono text-slate-400">{activeConfig.translateX}</span></div>
                    <input type="range" min="-100" max="100" value={activeConfig.translateX} onChange={(e) => handleChange('translateX', Number(e.target.value))} className="w-full accent-brand-600" />
                </div>
                <div>
                    <div className="flex justify-between text-xs mb-1"><span className="font-semibold text-slate-600">Y Axis (px)</span> <span className="font-mono text-slate-400">{activeConfig.translateY}</span></div>
                    <input type="range" min="-100" max="100" value={activeConfig.translateY} onChange={(e) => handleChange('translateY', Number(e.target.value))} className="w-full accent-brand-600" />
                </div>
            </div>
          </div>

           {/* Rotate */}
           <div className="space-y-4 border-b border-slate-100 pb-4">
            <h3 className="text-[10px] font-black text-slate-400 uppercase">Rotate (Deg)</h3>
            <div className="space-y-3">
                <div>
                    <div className="flex justify-between text-xs mb-1"><span className="font-semibold text-slate-600">Z Axis (2D Spin)</span> <span className="font-mono text-slate-400">{activeConfig.rotateZ}</span></div>
                    <input type="range" min="-180" max="180" value={activeConfig.rotateZ} onChange={(e) => handleChange('rotateZ', Number(e.target.value))} className="w-full accent-brand-600" />
                </div>
                <div>
                    <div className="flex justify-between text-xs mb-1"><span className="font-semibold text-slate-600">X Axis (3D Flip)</span> <span className="font-mono text-slate-400">{activeConfig.rotateX}</span></div>
                    <input type="range" min="-180" max="180" value={activeConfig.rotateX} onChange={(e) => handleChange('rotateX', Number(e.target.value))} className="w-full accent-brand-600" />
                </div>
                <div>
                    <div className="flex justify-between text-xs mb-1"><span className="font-semibold text-slate-600">Y Axis (3D Flip)</span> <span className="font-mono text-slate-400">{activeConfig.rotateY}</span></div>
                    <input type="range" min="-180" max="180" value={activeConfig.rotateY} onChange={(e) => handleChange('rotateY', Number(e.target.value))} className="w-full accent-brand-600" />
                </div>
            </div>
          </div>

          {/* Scale & Skew */}
          <div className="space-y-4 border-b border-slate-100 pb-4">
            <h3 className="text-[10px] font-black text-slate-400 uppercase">Scale & Skew</h3>
            <div className="space-y-3">
                <div>
                    <div className="flex justify-between text-xs mb-1"><span className="font-semibold text-slate-600">Scale</span> <span className="font-mono text-slate-400">{activeConfig.scale}</span></div>
                    <input type="range" min="0.1" max="2" step="0.05" value={activeConfig.scale} onChange={(e) => handleChange('scale', Number(e.target.value))} className="w-full accent-brand-600" />
                </div>
                <div>
                    <div className="flex justify-between text-xs mb-1"><span className="font-semibold text-slate-600">Skew X (deg)</span> <span className="font-mono text-slate-400">{activeConfig.skewX}</span></div>
                    <input type="range" min="-45" max="45" value={activeConfig.skewX} onChange={(e) => handleChange('skewX', Number(e.target.value))} className="w-full accent-brand-600" />
                </div>
            </div>
          </div>

          {/* Transition Config (Always Visible) */}
          <div className="space-y-4">
            <h3 className="text-[10px] font-black text-slate-400 uppercase">Transition Settings</h3>
            <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                    <label className="block text-xs font-bold text-slate-600">Duration (s)</label>
                    <input 
                        type="number" 
                        step="0.1" 
                        min="0" 
                        value={transition.duration} 
                        onChange={(e) => setTransition(prev => ({...prev, duration: parseFloat(e.target.value)}))}
                        className="w-full bg-slate-50 border border-slate-300 rounded text-sm py-1.5 px-2 font-mono"
                    />
                </div>
                <div className="space-y-1">
                    <label className="block text-xs font-bold text-slate-600">Timing</label>
                    <select 
                        value={transition.timingFunction} 
                        onChange={(e) => setTransition(prev => ({...prev, timingFunction: e.target.value}))}
                        className="w-full bg-slate-50 border border-slate-300 rounded text-sm py-1.5 px-2 font-mono text-xs"
                    >
                        <option value="ease">ease</option>
                        <option value="linear">linear</option>
                        <option value="ease-in">ease-in</option>
                        <option value="ease-out">ease-out</option>
                        <option value="ease-in-out">ease-in-out</option>
                        <option value="cubic-bezier(0.4, 0, 0.2, 1)">elastic</option>
                    </select>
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

      {/* Preview */}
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
                 <pre className="p-4 text-xs font-mono text-slate-600 leading-relaxed overflow-x-auto bg-slate-50/50 max-h-40">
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
                 <pre className="p-4 text-xs font-mono text-slate-600 leading-relaxed overflow-x-auto bg-slate-50/50 max-h-40">
                   {generateHTML()}
                 </pre>
               </div>
             </div>
           </div>
        )}

        <div className="flex-1 bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden relative flex flex-col items-center justify-center p-10">
            {/* Perspective Container */}
            <div style={{ perspective: '1000px' }}>
                <div 
                    className="w-48 h-64 rounded-xl shadow-xl flex items-center justify-center cursor-pointer relative"
                    style={{
                        background: 'linear-gradient(135deg, #6366f1, #a855f7)',
                        transition: `transform ${transition.duration}s ${transition.timingFunction}`,
                        transform: getTransformString(isHovering ? hoverState : baseState),
                    }}
                    onMouseEnter={() => setIsHovering(true)}
                    onMouseLeave={() => setIsHovering(false)}
                >
                    <div className="text-center text-white">
                        <MousePointer2 className="mx-auto mb-2 opacity-80" />
                        <span className="font-bold text-lg">Hover Me</span>
                    </div>
                </div>
            </div>
            
            <p className="mt-8 text-slate-400 text-sm">
                State: <span className={`font-bold ${isHovering ? 'text-brand-600' : 'text-slate-600'}`}>{isHovering ? 'Hover Active' : 'Base'}</span>
            </p>
        </div>
      </div>
    </div>
  );
};

export default TransformsBuilder;