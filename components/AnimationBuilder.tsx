import React, { useState, useEffect } from 'react';
import { RotateCcw, Code, Copy, Check, Play, Square, Repeat, Clock, FastForward } from 'lucide-react';

interface AnimationConfig {
  name: string;
  duration: number; // seconds
  timingFunction: string;
  delay: number; // seconds
  iterationCount: string; // 'infinite' or number string
  direction: string;
  fillMode: string;
}

const PRESET_ANIMATIONS = [
  { 
    label: 'Bounce', 
    name: 'bounce', 
    keyframes: `@keyframes bounce {
  0%, 100% { transform: translateY(-25%); animation-timing-function: cubic-bezier(0.8,0,1,1); }
  50% { transform: translateY(0); animation-timing-function: cubic-bezier(0,0,0.2,1); }
}` 
  },
  { 
    label: 'Spin', 
    name: 'spin', 
    keyframes: `@keyframes spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}` 
  },
  { 
    label: 'Pulse', 
    name: 'pulse', 
    keyframes: `@keyframes pulse {
  0%, 100% { opacity: 1; transform: scale(1); }
  50% { opacity: .5; transform: scale(0.95); }
}` 
  },
  { 
    label: 'Shake', 
    name: 'shake', 
    keyframes: `@keyframes shake {
  0%, 100% { transform: translateX(0); }
  25% { transform: translateX(-10px) rotate(-5deg); }
  75% { transform: translateX(10px) rotate(5deg); }
}` 
  },
  { 
    label: 'Fade In Up', 
    name: 'fadeInUp', 
    keyframes: `@keyframes fadeInUp {
  from { opacity: 0; transform: translate3d(0, 100%, 0); }
  to { opacity: 1; transform: translate3d(0, 0, 0); }
}` 
  },
];

const DEFAULT_CONFIG: AnimationConfig = {
  name: 'bounce',
  duration: 1,
  timingFunction: 'ease-in-out',
  delay: 0,
  iterationCount: 'infinite',
  direction: 'normal',
  fillMode: 'none',
};

const AnimationBuilder: React.FC = () => {
  const [config, setConfig] = useState<AnimationConfig>(DEFAULT_CONFIG);
  const [isPlaying, setIsPlaying] = useState(true);
  const [replayKey, setReplayKey] = useState(0); // Used to force re-render for animation restart
  
  const [showMarkup, setShowMarkup] = useState(false);
  const [copiedCSS, setCopiedCSS] = useState(false);
  const [copiedHTML, setCopiedHTML] = useState(false);

  const handleConfigChange = (key: keyof AnimationConfig, value: any) => {
    setConfig(prev => ({ ...prev, [key]: value }));
    // Force replay on change for better feedback if it's not infinite
    if (config.iterationCount !== 'infinite' && isPlaying) {
       replay();
    }
  };

  const replay = () => {
    setIsPlaying(false);
    setTimeout(() => {
        setReplayKey(prev => prev + 1);
        setIsPlaying(true);
    }, 50);
  };

  const togglePlay = () => {
    setIsPlaying(!isPlaying);
  };

  const reset = () => {
    setConfig(DEFAULT_CONFIG);
    replay();
  };

  const currentKeyframes = PRESET_ANIMATIONS.find(a => a.name === config.name)?.keyframes || '';

  const generateCSS = () => {
    let css = `.box {\n  width: 100px;\n  height: 100px;\n  background: linear-gradient(135deg, #f59e0b, #ef4444);\n  border-radius: 12px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  color: white;\n  font-weight: bold;\n  box-shadow: 0 10px 15px -3px rgba(0,0,0,0.1);\n`;
    
    css += `\n  /* Animation Properties */`;
    css += `\n  animation-name: ${config.name};`;
    css += `\n  animation-duration: ${config.duration}s;`;
    css += `\n  animation-timing-function: ${config.timingFunction};`;
    if (config.delay > 0) css += `\n  animation-delay: ${config.delay}s;`;
    css += `\n  animation-iteration-count: ${config.iterationCount};`;
    if (config.direction !== 'normal') css += `\n  animation-direction: ${config.direction};`;
    if (config.fillMode !== 'none') css += `\n  animation-fill-mode: ${config.fillMode};`;
    
    css += `\n}\n\n`;
    css += currentKeyframes;
    
    return css;
  };

  const generateHTML = () => {
    return `<div class="box">Animate</div>`;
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
        <div className="p-4 border-b border-slate-200 bg-slate-50">
           <h2 className="text-xs font-bold uppercase text-slate-500 tracking-wider flex items-center gap-2">
             <Repeat size={14} /> Animation Controls
           </h2>
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-6 scrollbar-thin scrollbar-thumb-slate-300">
          
          <div className="space-y-4">
             {/* Animation Type */}
             <div className="space-y-1.5">
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide">Effect</label>
                <div className="grid grid-cols-2 gap-2">
                    {PRESET_ANIMATIONS.map(anim => (
                        <button
                            key={anim.name}
                            onClick={() => handleConfigChange('name', anim.name)}
                            className={`py-2 px-2 text-xs border rounded transition-all ${config.name === anim.name ? 'bg-brand-600 text-white border-brand-600' : 'bg-white text-slate-600 hover:bg-slate-50'}`}
                        >
                            {anim.label}
                        </button>
                    ))}
                </div>
             </div>

             {/* Timing */}
             <div className="space-y-3 pt-2 border-t border-slate-100">
                <h3 className="text-[10px] font-black text-slate-400 uppercase flex items-center gap-1"><Clock size={12}/> Timing</h3>
                
                <div className="space-y-1">
                    <div className="flex justify-between">
                       <label className="text-xs font-bold text-slate-600">Duration (s)</label>
                       <span className="text-xs font-mono text-slate-400">{config.duration}s</span>
                    </div>
                    <input 
                       type="range" min="0.1" max="5" step="0.1"
                       value={config.duration} 
                       onChange={(e) => handleConfigChange('duration', Number(e.target.value))} 
                       className="w-full accent-brand-600 h-1.5"
                    />
                </div>

                <div className="space-y-1">
                    <div className="flex justify-between">
                       <label className="text-xs font-bold text-slate-600">Delay (s)</label>
                       <span className="text-xs font-mono text-slate-400">{config.delay}s</span>
                    </div>
                    <input 
                       type="range" min="0" max="3" step="0.1"
                       value={config.delay} 
                       onChange={(e) => handleConfigChange('delay', Number(e.target.value))} 
                       className="w-full accent-brand-600 h-1.5"
                    />
                </div>

                <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-slate-600">Timing Function</label>
                    <select 
                       value={config.timingFunction}
                       onChange={(e) => handleConfigChange('timingFunction', e.target.value)}
                       className="w-full bg-slate-50 border border-slate-300 rounded text-sm py-1.5 px-2 font-mono"
                    >
                        <option value="linear">linear</option>
                        <option value="ease">ease</option>
                        <option value="ease-in">ease-in</option>
                        <option value="ease-out">ease-out</option>
                        <option value="ease-in-out">ease-in-out</option>
                        <option value="steps(4)">steps(4)</option>
                    </select>
                </div>
             </div>

             {/* Playback */}
             <div className="space-y-3 pt-2 border-t border-slate-100">
                <h3 className="text-[10px] font-black text-slate-400 uppercase flex items-center gap-1"><FastForward size={12}/> Playback</h3>
                
                <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-slate-600">Iteration</label>
                    <div className="flex gap-2">
                        <button onClick={() => handleConfigChange('iterationCount', '1')} className={`flex-1 py-1 text-xs border rounded ${config.iterationCount === '1' ? 'bg-slate-700 text-white' : 'bg-white'}`}>1</button>
                        <button onClick={() => handleConfigChange('iterationCount', '3')} className={`flex-1 py-1 text-xs border rounded ${config.iterationCount === '3' ? 'bg-slate-700 text-white' : 'bg-white'}`}>3</button>
                        <button onClick={() => handleConfigChange('iterationCount', 'infinite')} className={`flex-1 py-1 text-xs border rounded ${config.iterationCount === 'infinite' ? 'bg-slate-700 text-white' : 'bg-white'}`}>Loop</button>
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-2">
                    <div className="space-y-1.5">
                        <label className="block text-xs font-bold text-slate-600">Direction</label>
                        <select 
                           value={config.direction}
                           onChange={(e) => handleConfigChange('direction', e.target.value)}
                           className="w-full bg-slate-50 border border-slate-300 rounded text-xs py-1.5 px-2"
                        >
                            <option value="normal">Normal</option>
                            <option value="reverse">Reverse</option>
                            <option value="alternate">Alternate</option>
                            <option value="alternate-reverse">Alt-Reverse</option>
                        </select>
                    </div>
                    <div className="space-y-1.5">
                        <label className="block text-xs font-bold text-slate-600">Fill Mode</label>
                        <select 
                           value={config.fillMode}
                           onChange={(e) => handleConfigChange('fillMode', e.target.value)}
                           className="w-full bg-slate-50 border border-slate-300 rounded text-xs py-1.5 px-2"
                        >
                            <option value="none">None</option>
                            <option value="forwards">Forwards</option>
                            <option value="backwards">Backwards</option>
                            <option value="both">Both</option>
                        </select>
                    </div>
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
         
         <style>
             {currentKeyframes}
         </style>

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

        <div className="flex-1 bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden relative flex flex-col items-center justify-center p-10">
            
            {/* The Stage */}
            <div className="w-full max-w-lg aspect-video bg-slate-50 border border-dashed border-slate-300 rounded-xl flex items-center justify-center relative overflow-hidden">
                <div 
                    key={replayKey}
                    className="w-24 h-24 bg-gradient-to-br from-amber-400 to-rose-500 rounded-xl shadow-xl flex items-center justify-center text-white font-bold text-lg select-none"
                    style={{
                        animationName: isPlaying ? config.name : 'none',
                        animationDuration: `${config.duration}s`,
                        animationTimingFunction: config.timingFunction,
                        animationDelay: `${config.delay}s`,
                        animationIterationCount: config.iterationCount,
                        animationDirection: config.direction,
                        animationFillMode: config.fillMode,
                    }}
                >
                    Animate
                </div>
            </div>

            {/* Play Controls */}
            <div className="mt-8 flex gap-4">
                <button 
                    onClick={togglePlay}
                    className={`flex items-center gap-2 px-6 py-2 rounded-full font-bold shadow-sm transition-all ${isPlaying ? 'bg-slate-100 text-slate-600 hover:bg-slate-200' : 'bg-brand-600 text-white hover:bg-brand-700 hover:shadow-md'}`}
                >
                    {isPlaying ? <Square size={16} fill="currentColor" /> : <Play size={16} fill="currentColor" />}
                    {isPlaying ? 'Pause' : 'Play'}
                </button>
                <button 
                    onClick={replay}
                    className="flex items-center gap-2 px-6 py-2 rounded-full font-bold bg-white border border-slate-200 text-slate-600 hover:border-brand-300 hover:text-brand-600 transition-all shadow-sm"
                >
                    <RotateCcw size={16} /> Replay
                </button>
            </div>

        </div>
      </div>
    </div>
  );
};

export default AnimationBuilder;