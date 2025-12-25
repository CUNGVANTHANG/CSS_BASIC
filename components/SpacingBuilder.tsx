import React, { useState } from 'react';
import { RotateCcw, Code, Copy, Check, Box, Maximize, Scan, Layers, Lock, Unlock } from 'lucide-react';

interface BoxModelConfig {
  width: number;
  height: number;
  boxSizing: 'content-box' | 'border-box';
  
  paddingTop: number;
  paddingRight: number;
  paddingBottom: number;
  paddingLeft: number;
  
  marginTop: number;
  marginRight: number;
  marginBottom: number;
  marginLeft: number;
  
  borderWidth: number;
  borderStyle: string;
  borderColor: string;
  borderRadius: number;
}

const DEFAULT_CONFIG: BoxModelConfig = {
  width: 200,
  height: 100,
  boxSizing: 'content-box',
  paddingTop: 20,
  paddingRight: 20,
  paddingBottom: 20,
  paddingLeft: 20,
  marginTop: 20,
  marginRight: 20,
  marginBottom: 20,
  marginLeft: 20,
  borderWidth: 4,
  borderStyle: 'solid',
  borderColor: '#3b82f6',
  borderRadius: 4,
};

const SpacingBuilder: React.FC = () => {
  const [config, setConfig] = useState<BoxModelConfig>(DEFAULT_CONFIG);
  const [activeTab, setActiveTab] = useState<'dimensions' | 'padding' | 'border' | 'margin'>('dimensions');
  const [lockPadding, setLockPadding] = useState(true);
  const [lockMargin, setLockMargin] = useState(true);
  const [showMarkup, setShowMarkup] = useState(false);
  const [copiedCSS, setCopiedCSS] = useState(false);

  const handleChange = (key: keyof BoxModelConfig, value: any) => {
    setConfig(prev => ({ ...prev, [key]: value }));
  };

  const handlePaddingChange = (side: string, value: number) => {
    if (lockPadding) {
      setConfig(prev => ({
        ...prev,
        paddingTop: value,
        paddingRight: value,
        paddingBottom: value,
        paddingLeft: value
      }));
    } else {
      handleChange(`padding${side}` as keyof BoxModelConfig, value);
    }
  };

  const handleMarginChange = (side: string, value: number) => {
    if (lockMargin) {
      setConfig(prev => ({
        ...prev,
        marginTop: value,
        marginRight: value,
        marginBottom: value,
        marginLeft: value
      }));
    } else {
      handleChange(`margin${side}` as keyof BoxModelConfig, value);
    }
  };

  const reset = () => {
    setConfig(DEFAULT_CONFIG);
    setLockPadding(true);
    setLockMargin(true);
  };

  const generateCSS = () => {
    let css = `.box {\n  width: ${config.width}px;\n  height: ${config.height}px;`;
    css += `\n  box-sizing: ${config.boxSizing};`;
    
    // Padding
    if (config.paddingTop === config.paddingRight && config.paddingTop === config.paddingBottom && config.paddingTop === config.paddingLeft) {
      css += `\n  padding: ${config.paddingTop}px;`;
    } else {
      css += `\n  padding: ${config.paddingTop}px ${config.paddingRight}px ${config.paddingBottom}px ${config.paddingLeft}px;`;
    }

    // Margin
    if (config.marginTop === config.marginRight && config.marginTop === config.marginBottom && config.marginTop === config.marginLeft) {
      css += `\n  margin: ${config.marginTop}px;`;
    } else {
      css += `\n  margin: ${config.marginTop}px ${config.marginRight}px ${config.marginBottom}px ${config.marginLeft}px;`;
    }

    // Border
    css += `\n  border: ${config.borderWidth}px ${config.borderStyle} ${config.borderColor};`;
    if (config.borderRadius > 0) css += `\n  border-radius: ${config.borderRadius}px;`;
    
    css += `\n  background-color: #e0f2fe;\n}`;
    return css;
  };

  const copyCSS = () => {
    navigator.clipboard.writeText(generateCSS());
    setCopiedCSS(true);
    setTimeout(() => setCopiedCSS(false), 2000);
  };

  return (
    <div className="flex flex-col lg:flex-row h-full bg-slate-50 text-slate-800 font-sans">
      
      {/* Sidebar */}
      <div className="w-full lg:w-96 bg-white border-r border-slate-200 flex flex-col shrink-0 z-10 shadow-lg lg:shadow-none h-full overflow-hidden">
        
        {/* Tabs */}
        <div className="flex border-b border-slate-200 overflow-x-auto scrollbar-none">
          <button onClick={() => setActiveTab('dimensions')} className={`flex-1 min-w-[80px] py-3 text-[10px] font-bold uppercase tracking-wider transition-colors border-b-2 ${activeTab === 'dimensions' ? 'border-brand-600 text-brand-600 bg-brand-50' : 'border-transparent text-slate-500 hover:bg-slate-50'}`}>Dimensions</button>
          <button onClick={() => setActiveTab('padding')} className={`flex-1 min-w-[80px] py-3 text-[10px] font-bold uppercase tracking-wider transition-colors border-b-2 ${activeTab === 'padding' ? 'border-brand-600 text-brand-600 bg-brand-50' : 'border-transparent text-slate-500 hover:bg-slate-50'}`}>Padding</button>
          <button onClick={() => setActiveTab('border')} className={`flex-1 min-w-[80px] py-3 text-[10px] font-bold uppercase tracking-wider transition-colors border-b-2 ${activeTab === 'border' ? 'border-brand-600 text-brand-600 bg-brand-50' : 'border-transparent text-slate-500 hover:bg-slate-50'}`}>Border</button>
          <button onClick={() => setActiveTab('margin')} className={`flex-1 min-w-[80px] py-3 text-[10px] font-bold uppercase tracking-wider transition-colors border-b-2 ${activeTab === 'margin' ? 'border-brand-600 text-brand-600 bg-brand-50' : 'border-transparent text-slate-500 hover:bg-slate-50'}`}>Margin</button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-6 scrollbar-thin scrollbar-thumb-slate-300">
          
          {activeTab === 'dimensions' && (
            <div className="space-y-6 animate-in fade-in duration-300">
               <div className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-600">Box Sizing</label>
                    <div className="flex border border-slate-300 rounded overflow-hidden">
                      <button 
                        onClick={() => handleChange('boxSizing', 'content-box')}
                        className={`flex-1 py-2 text-xs font-medium transition-colors ${config.boxSizing === 'content-box' ? 'bg-brand-600 text-white' : 'bg-white text-slate-600 hover:bg-slate-50'}`}
                      >
                        content-box
                      </button>
                      <button 
                        onClick={() => handleChange('boxSizing', 'border-box')}
                        className={`flex-1 py-2 text-xs font-medium transition-colors ${config.boxSizing === 'border-box' ? 'bg-brand-600 text-white' : 'bg-white text-slate-600 hover:bg-slate-50'}`}
                      >
                        border-box
                      </button>
                    </div>
                    <p className="text-[10px] text-slate-500 leading-relaxed">
                      {config.boxSizing === 'content-box' 
                        ? 'Width includes only the content. Padding and Border are added outside.' 
                        : 'Width includes Content, Padding, and Border.'}
                    </p>
                  </div>

                  <div className="space-y-1">
                    <div className="flex justify-between">
                      <label className="text-xs font-bold text-slate-600">Width (px)</label>
                      <span className="text-xs font-mono text-slate-400">{config.width}</span>
                    </div>
                    <input 
                      type="range" min="50" max="400" value={config.width} 
                      onChange={(e) => handleChange('width', Number(e.target.value))} 
                      className="w-full accent-brand-600"
                    />
                  </div>
                  <div className="space-y-1">
                    <div className="flex justify-between">
                      <label className="text-xs font-bold text-slate-600">Height (px)</label>
                      <span className="text-xs font-mono text-slate-400">{config.height}</span>
                    </div>
                    <input 
                      type="range" min="50" max="300" value={config.height} 
                      onChange={(e) => handleChange('height', Number(e.target.value))} 
                      className="w-full accent-brand-600"
                    />
                  </div>
               </div>
            </div>
          )}

          {activeTab === 'padding' && (
             <div className="space-y-6 animate-in fade-in duration-300">
               <div className="flex items-center justify-between mb-4">
                 <div className="flex items-center gap-2 text-emerald-600 bg-emerald-50 px-2 py-1 rounded border border-emerald-100">
                   <div className="w-3 h-3 bg-emerald-400 rounded-sm"></div>
                   <span className="text-xs font-bold uppercase">Padding Area</span>
                 </div>
                 <button 
                   onClick={() => setLockPadding(!lockPadding)} 
                   className={`p-1.5 rounded transition-colors ${lockPadding ? 'bg-brand-100 text-brand-600' : 'text-slate-400 hover:bg-slate-100'}`}
                   title={lockPadding ? "Unlock sides" : "Lock sides"}
                 >
                   {lockPadding ? <Lock size={16} /> : <Unlock size={16} />}
                 </button>
               </div>

               <div className="grid grid-cols-2 gap-4">
                  {['Top', 'Right', 'Bottom', 'Left'].map(side => (
                    <div key={side} className="space-y-1">
                      <div className="flex justify-between">
                        <label className="text-xs font-bold text-slate-600">{side}</label>
                        <span className="text-xs font-mono text-slate-400">{config[`padding${side}` as keyof BoxModelConfig]}</span>
                      </div>
                      <input 
                        type="range" min="0" max="100" 
                        value={config[`padding${side}` as keyof BoxModelConfig] as number} 
                        onChange={(e) => handlePaddingChange(side, Number(e.target.value))}
                        disabled={lockPadding && side !== 'Top'} 
                        className={`w-full accent-emerald-500 ${lockPadding && side !== 'Top' ? 'opacity-50 cursor-not-allowed' : ''}`}
                      />
                    </div>
                  ))}
               </div>
             </div>
          )}

          {activeTab === 'border' && (
             <div className="space-y-6 animate-in fade-in duration-300">
               <div className="flex items-center gap-2 text-amber-600 bg-amber-50 px-2 py-1 rounded border border-amber-100 mb-4 w-fit">
                 <div className="w-3 h-3 bg-amber-400 rounded-sm"></div>
                 <span className="text-xs font-bold uppercase">Border Area</span>
               </div>
               
               <div className="space-y-4">
                 <div className="space-y-1">
                    <div className="flex justify-between">
                      <label className="text-xs font-bold text-slate-600">Width (px)</label>
                      <span className="text-xs font-mono text-slate-400">{config.borderWidth}</span>
                    </div>
                    <input 
                      type="range" min="0" max="20" 
                      value={config.borderWidth} 
                      onChange={(e) => handleChange('borderWidth', Number(e.target.value))} 
                      className="w-full accent-amber-500"
                    />
                 </div>

                 <div className="grid grid-cols-2 gap-3">
                   <div className="space-y-1">
                     <label className="block text-xs font-bold text-slate-600">Style</label>
                     <select 
                       value={config.borderStyle}
                       onChange={(e) => handleChange('borderStyle', e.target.value)}
                       className="w-full bg-slate-50 border border-slate-300 rounded text-xs py-1.5 px-2"
                     >
                       <option value="solid">Solid</option>
                       <option value="dashed">Dashed</option>
                       <option value="dotted">Dotted</option>
                       <option value="double">Double</option>
                     </select>
                   </div>
                   <div className="space-y-1">
                     <label className="block text-xs font-bold text-slate-600">Color</label>
                     <div className="flex items-center gap-1">
                        <input 
                          type="color" 
                          value={config.borderColor} 
                          onChange={(e) => handleChange('borderColor', e.target.value)}
                          className="h-7 w-8 p-0 border border-slate-300 rounded cursor-pointer"
                        />
                        <span className="text-xs text-slate-400 font-mono">{config.borderColor}</span>
                     </div>
                   </div>
                 </div>

                 <div className="space-y-1">
                    <div className="flex justify-between">
                      <label className="text-xs font-bold text-slate-600">Radius (px)</label>
                      <span className="text-xs font-mono text-slate-400">{config.borderRadius}</span>
                    </div>
                    <input 
                      type="range" min="0" max="50" 
                      value={config.borderRadius} 
                      onChange={(e) => handleChange('borderRadius', Number(e.target.value))} 
                      className="w-full accent-amber-500"
                    />
                 </div>
               </div>
             </div>
          )}

          {activeTab === 'margin' && (
             <div className="space-y-6 animate-in fade-in duration-300">
               <div className="flex items-center justify-between mb-4">
                 <div className="flex items-center gap-2 text-orange-600 bg-orange-50 px-2 py-1 rounded border border-orange-100">
                   <div className="w-3 h-3 bg-orange-400 border border-dashed border-orange-600 rounded-sm"></div>
                   <span className="text-xs font-bold uppercase">Margin Area</span>
                 </div>
                 <button 
                   onClick={() => setLockMargin(!lockMargin)} 
                   className={`p-1.5 rounded transition-colors ${lockMargin ? 'bg-brand-100 text-brand-600' : 'text-slate-400 hover:bg-slate-100'}`}
                   title={lockMargin ? "Unlock sides" : "Lock sides"}
                 >
                   {lockMargin ? <Lock size={16} /> : <Unlock size={16} />}
                 </button>
               </div>

               <div className="grid grid-cols-2 gap-4">
                  {['Top', 'Right', 'Bottom', 'Left'].map(side => (
                    <div key={side} className="space-y-1">
                      <div className="flex justify-between">
                        <label className="text-xs font-bold text-slate-600">{side}</label>
                        <span className="text-xs font-mono text-slate-400">{config[`margin${side}` as keyof BoxModelConfig]}</span>
                      </div>
                      <input 
                        type="range" min="0" max="100" 
                        value={config[`margin${side}` as keyof BoxModelConfig] as number} 
                        onChange={(e) => handleMarginChange(side, Number(e.target.value))}
                        disabled={lockMargin && side !== 'Top'} 
                        className={`w-full accent-orange-500 ${lockMargin && side !== 'Top' ? 'opacity-50 cursor-not-allowed' : ''}`}
                      />
                    </div>
                  ))}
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
                <button onClick={copyCSS} className="p-1 hover:bg-slate-800 rounded text-slate-400 hover:text-brand-400 transition-colors">
                   {copiedCSS ? <Check size={14} /> : <Copy size={14} />}
                </button>
             </div>
             <pre className="p-4 text-xs font-mono text-slate-600 leading-relaxed overflow-x-auto bg-slate-50/50">
               {generateCSS()}
             </pre>
           </div>
        )}

        <div className="flex-1 bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden relative flex flex-col items-center justify-center p-10 overflow-auto">
            {/* Box Model Visualization Container */}
            <div className="relative flex items-center justify-center">
                
                {/* Margin Box */}
                <div 
                  className="flex items-center justify-center relative transition-all duration-300 border border-dashed border-orange-300 bg-orange-100/50"
                  style={{
                    paddingTop: config.marginTop,
                    paddingRight: config.marginRight,
                    paddingBottom: config.marginBottom,
                    paddingLeft: config.marginLeft,
                  }}
                >
                   <div className="absolute top-1 left-2 text-[9px] font-bold text-orange-400 uppercase tracking-widest select-none">Margin</div>

                   {/* Border Box */}
                   <div 
                      className="flex items-center justify-center relative transition-all duration-300 bg-amber-100/50"
                      style={{
                        padding: config.borderWidth,
                        backgroundColor: config.borderColor + '20', // slight tint of border color
                        borderRadius: config.borderRadius,
                      }}
                   >
                     
                     {/* Padding Box */}
                     <div 
                        className="flex items-center justify-center relative transition-all duration-300 bg-emerald-100/50 border border-dashed border-emerald-300"
                        style={{
                           paddingTop: config.paddingTop,
                           paddingRight: config.paddingRight,
                           paddingBottom: config.paddingBottom,
                           paddingLeft: config.paddingLeft,
                           // Adjust radius for nested element roughly
                           borderRadius: Math.max(0, config.borderRadius - config.borderWidth),
                        }}
                     >
                        {/* Content Box */}
                        <div 
                           className="bg-blue-100 flex items-center justify-center relative text-blue-800 font-mono text-xs shadow-sm border border-blue-200"
                           style={{
                              width: config.width,
                              height: config.height,
                              boxSizing: config.boxSizing,
                              // If border-box, visual width includes padding/border, but for this nested visualization, 
                              // we usually want the inner blue box to represent the CONTENT area unless simulating layout.
                              // For simplicity in this visualizer: 
                              // If content-box: width is applied to this div.
                              // If border-box: width applied here would include the padding/border parents, which is hard to simulate with simple nesting.
                              // So we will just simulate the dimensions behavior via style directly on this box for 'content-box' behavior
                              // and adjust if needed, but let's stick to simple sizing.
                           }}
                        >
                           <div className="text-center">
                              <span className="block font-bold">{config.width} × {config.height}</span>
                              <span className="block text-[9px] opacity-70">Content</span>
                           </div>
                           
                           {/* Labels for visualization */}
                           <div className="absolute -top-6 text-emerald-500 text-[9px] font-bold uppercase tracking-widest whitespace-nowrap">Padding</div>
                           {config.borderWidth > 0 && <div className="absolute -left-6 -rotate-90 text-amber-500 text-[9px] font-bold uppercase tracking-widest whitespace-nowrap">Border</div>}
                        </div>
                     </div>
                   </div>
                </div>

                {/* Actual Element Preview (what it really looks like) */}
            </div>
            
             <div className="mt-12 pt-8 border-t border-slate-100 w-full text-center">
                 <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Real Rendering</h4>
                 <div className="flex justify-center">
                    <div 
                        style={{
                            width: config.width,
                            height: config.height,
                            boxSizing: config.boxSizing,
                            paddingTop: config.paddingTop,
                            paddingRight: config.paddingRight,
                            paddingBottom: config.paddingBottom,
                            paddingLeft: config.paddingLeft,
                            borderWidth: config.borderWidth,
                            borderStyle: config.borderStyle,
                            borderColor: config.borderColor,
                            borderRadius: config.borderRadius,
                            marginTop: 0, // Margin doesn't show in this isolated box
                            marginRight: 0,
                            marginBottom: 0,
                            marginLeft: 0,
                            backgroundColor: '#e0f2fe',
                            color: '#0369a1',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontSize: '12px',
                            fontWeight: 'bold',
                            fontFamily: 'monospace',
                        }}
                    >
                        Content
                    </div>
                 </div>
             </div>
        </div>
      </div>
    </div>
  );
};

export default SpacingBuilder;