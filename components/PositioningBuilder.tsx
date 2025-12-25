import React, { useState } from 'react';
import { RotateCcw, Code, Copy, Check, Move, ArrowUp, ArrowDown, ArrowLeft, ArrowRight, Eye, MousePointer2 } from 'lucide-react';

interface PositionState {
  position: 'static' | 'relative' | 'absolute' | 'fixed' | 'sticky';
  zIndex: number;
}

interface OffsetState {
  top: string;
  right: string;
  bottom: string;
  left: string;
}

const DEFAULT_POS: PositionState = {
  position: 'relative',
  zIndex: 10,
};

const DEFAULT_OFFSETS: OffsetState = {
  top: 'auto',
  left: 'auto',
  right: 'auto',
  bottom: 'auto',
};

const PositioningBuilder: React.FC = () => {
  const [posState, setPosState] = useState<PositionState>(DEFAULT_POS);
  const [offsets, setOffsets] = useState<OffsetState>(DEFAULT_OFFSETS);
  const [parentPosition, setParentPosition] = useState<'relative' | 'static'>('relative');
  const [showMarkup, setShowMarkup] = useState(false);
  const [copiedCSS, setCopiedCSS] = useState(false);
  const [copiedHTML, setCopiedHTML] = useState(false);
  const [activeTab, setActiveTab] = useState<'element' | 'offsets' | 'parent'>('element');

  const handlePosChange = (key: keyof PositionState, value: any) => {
    setPosState(prev => ({ ...prev, [key]: value }));
  };

  const toggleAuto = (key: keyof OffsetState) => {
    setOffsets(prev => ({
      ...prev,
      [key]: prev[key] === 'auto' ? '0px' : 'auto'
    }));
  };

  const updateOffsetValue = (key: keyof OffsetState, val: number) => {
    setOffsets(prev => ({ ...prev, [key]: `${val}px` }));
  };

  const getNumericValue = (val: string) => {
    if (val === 'auto') return 0;
    return parseInt(val.replace('px', '')) || 0;
  };

  const reset = () => {
    setPosState(DEFAULT_POS);
    setOffsets(DEFAULT_OFFSETS);
    setParentPosition('relative');
  };

  const generateCSS = () => {
    let css = `/* Parent Container */\n.parent {\n  position: ${parentPosition};\n  height: 400px;\n  background: #fff;\n  border: 2px dashed #cbd5e1;\n  padding: 1rem;\n  overflow: auto;\n}\n\n`;
    
    css += `/* Siblings (Context) */\n.sibling {\n  padding: 1rem;\n  background: #f1f5f9;\n  color: #64748b;\n  text-align: center;\n  border-radius: 4px;\n  margin-bottom: 1rem;\n}\n\n`;

    css += `/* Target Element */\n.box {`;
    css += `\n  width: 100px;\n  height: 100px;\n  background: #f43f5e;\n  color: white;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  border-radius: 8px;\n  font-weight: bold;\n  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);`;
    css += `\n  position: ${posState.position};`;
    
    if (posState.position !== 'static') {
      if (offsets.top !== 'auto') css += `\n  top: ${offsets.top};`;
      if (offsets.right !== 'auto') css += `\n  right: ${offsets.right};`;
      if (offsets.bottom !== 'auto') css += `\n  bottom: ${offsets.bottom};`;
      if (offsets.left !== 'auto') css += `\n  left: ${offsets.left};`;
      if (posState.zIndex !== 0) css += `\n  z-index: ${posState.zIndex};`;
    }
    
    css += `\n}`;
    return css;
  };

  const generateHTML = () => {
    return `<div class="parent">
  <div class="sibling">Sibling 1</div>
  <div class="box">Box</div>
  <div class="sibling">Sibling 2</div>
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

  const isFlowRemoved = ['absolute', 'fixed'].includes(posState.position);

  return (
    <div className="flex flex-col lg:flex-row h-full bg-slate-50 text-slate-800 font-sans">
      
      {/* Sidebar */}
      <div className="w-full lg:w-80 bg-white border-r border-slate-200 flex flex-col shrink-0 z-10 shadow-lg lg:shadow-none h-full overflow-hidden">
        
        {/* Tabs */}
        <div className="flex border-b border-slate-200">
          <button onClick={() => setActiveTab('element')} className={`flex-1 py-3 text-[10px] font-bold uppercase tracking-wider transition-colors border-b-2 ${activeTab === 'element' ? 'border-brand-600 text-brand-600 bg-brand-50' : 'border-transparent text-slate-500 hover:bg-slate-50'}`}>Position</button>
          <button onClick={() => setActiveTab('offsets')} className={`flex-1 py-3 text-[10px] font-bold uppercase tracking-wider transition-colors border-b-2 ${activeTab === 'offsets' ? 'border-brand-600 text-brand-600 bg-brand-50' : 'border-transparent text-slate-500 hover:bg-slate-50'}`}>Offsets</button>
          <button onClick={() => setActiveTab('parent')} className={`flex-1 py-3 text-[10px] font-bold uppercase tracking-wider transition-colors border-b-2 ${activeTab === 'parent' ? 'border-brand-600 text-brand-600 bg-brand-50' : 'border-transparent text-slate-500 hover:bg-slate-50'}`}>Parent</button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-6 scrollbar-thin scrollbar-thumb-slate-300">
          
          {/* ELEMENT TAB */}
          {activeTab === 'element' && (
            <div className="space-y-6 animate-in fade-in duration-300">
               <div className="space-y-4">
                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide">position</label>
                    <select
                       value={posState.position}
                       onChange={(e) => handlePosChange('position', e.target.value)}
                       className="w-full bg-slate-50 border border-slate-300 text-slate-700 py-2 px-3 rounded text-sm focus:border-brand-500 focus:ring-1 focus:ring-brand-500"
                    >
                       <option value="static">static</option>
                       <option value="relative">relative</option>
                       <option value="absolute">absolute</option>
                       <option value="fixed">fixed</option>
                       <option value="sticky">sticky</option>
                    </select>
                    
                    <div className="mt-2 bg-blue-50 p-3 rounded text-xs text-blue-800 border border-blue-100 leading-relaxed space-y-1">
                       {posState.position === 'static' && <p><strong>Default.</strong> Element is part of the normal document flow. Top/Left/Right/Bottom/Z-Index have <strong>no effect</strong>.</p>}
                       {posState.position === 'relative' && <p><strong>In Flow + Offset.</strong> Element occupies its original space in flow, but can be visually shifted. It acts as a reference point for absolute children.</p>}
                       {posState.position === 'absolute' && <p><strong>Removed from Flow.</strong> Element floats freely. It positions itself relative to the nearest <strong>positioned</strong> ancestor (e.g. the relative Parent).</p>}
                       {posState.position === 'fixed' && <p><strong>Viewport Relative.</strong> Element is removed from flow and fixed to the viewport. It stays in place when scrolling. Perfect for overlays.</p>}
                       {posState.position === 'sticky' && <p><strong>Hybrid.</strong> Acts like <code>relative</code> until you scroll past a threshold (e.g., top: 20px), then it becomes <code>fixed</code> within its parent container.</p>}
                    </div>
                  </div>

                  <div className={`space-y-1.5 ${posState.position === 'static' ? 'opacity-50 pointer-events-none' : ''}`}>
                     <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide">z-index</label>
                     <div className="flex items-center gap-3">
                        <input 
                          type="range" min="-10" max="100" 
                          value={posState.zIndex}
                          onChange={(e) => handlePosChange('zIndex', Number(e.target.value))}
                          className="flex-1 accent-brand-600"
                        />
                        <span className="text-xs font-mono text-slate-500 w-8 text-right">{posState.zIndex}</span>
                     </div>
                  </div>
               </div>
            </div>
          )}

          {/* OFFSETS TAB */}
          {activeTab === 'offsets' && (
             <div className="space-y-6 animate-in fade-in duration-300">
                {posState.position === 'static' && (
                   <div className="bg-amber-50 text-amber-800 p-3 rounded border border-amber-200 text-xs flex items-center gap-2">
                      <Move size={16} />
                      <span>Offsets do not apply to <strong>static</strong> positioning. Change position to relative, absolute, or fixed.</span>
                   </div>
                )}
                
                <div className={`space-y-4 ${posState.position === 'static' ? 'opacity-40 pointer-events-none' : ''}`}>
                   
                   {/* Top */}
                   <div className="space-y-1">
                      <div className="flex justify-between items-center">
                         <label className="text-xs font-bold text-slate-600 flex items-center gap-1"><ArrowUp size={12} /> Top</label>
                         <button onClick={() => toggleAuto('top')} className={`text-[10px] px-1.5 py-0.5 rounded border ${offsets.top === 'auto' ? 'bg-brand-100 text-brand-700 border-brand-200' : 'bg-white text-slate-400 border-slate-200'}`}>
                            Auto
                         </button>
                      </div>
                      <div className="flex items-center gap-2">
                         <input 
                           type="range" min="-100" max="300" 
                           value={getNumericValue(offsets.top)}
                           disabled={offsets.top === 'auto'}
                           onChange={(e) => updateOffsetValue('top', Number(e.target.value))}
                           className="flex-1 accent-rose-500 h-1.5"
                         />
                         <span className="text-xs font-mono text-slate-500 w-12 text-right">{offsets.top}</span>
                      </div>
                   </div>

                   {/* Right */}
                   <div className="space-y-1">
                      <div className="flex justify-between items-center">
                         <label className="text-xs font-bold text-slate-600 flex items-center gap-1"><ArrowRight size={12} /> Right</label>
                         <button onClick={() => toggleAuto('right')} className={`text-[10px] px-1.5 py-0.5 rounded border ${offsets.right === 'auto' ? 'bg-brand-100 text-brand-700 border-brand-200' : 'bg-white text-slate-400 border-slate-200'}`}>
                            Auto
                         </button>
                      </div>
                      <div className="flex items-center gap-2">
                         <input 
                           type="range" min="-100" max="300" 
                           value={getNumericValue(offsets.right)}
                           disabled={offsets.right === 'auto'}
                           onChange={(e) => updateOffsetValue('right', Number(e.target.value))}
                           className="flex-1 accent-rose-500 h-1.5"
                         />
                         <span className="text-xs font-mono text-slate-500 w-12 text-right">{offsets.right}</span>
                      </div>
                   </div>

                   {/* Bottom */}
                   <div className="space-y-1">
                      <div className="flex justify-between items-center">
                         <label className="text-xs font-bold text-slate-600 flex items-center gap-1"><ArrowDown size={12} /> Bottom</label>
                         <button onClick={() => toggleAuto('bottom')} className={`text-[10px] px-1.5 py-0.5 rounded border ${offsets.bottom === 'auto' ? 'bg-brand-100 text-brand-700 border-brand-200' : 'bg-white text-slate-400 border-slate-200'}`}>
                            Auto
                         </button>
                      </div>
                      <div className="flex items-center gap-2">
                         <input 
                           type="range" min="-100" max="300" 
                           value={getNumericValue(offsets.bottom)}
                           disabled={offsets.bottom === 'auto'}
                           onChange={(e) => updateOffsetValue('bottom', Number(e.target.value))}
                           className="flex-1 accent-rose-500 h-1.5"
                         />
                         <span className="text-xs font-mono text-slate-500 w-12 text-right">{offsets.bottom}</span>
                      </div>
                   </div>

                   {/* Left */}
                   <div className="space-y-1">
                      <div className="flex justify-between items-center">
                         <label className="text-xs font-bold text-slate-600 flex items-center gap-1"><ArrowLeft size={12} /> Left</label>
                         <button onClick={() => toggleAuto('left')} className={`text-[10px] px-1.5 py-0.5 rounded border ${offsets.left === 'auto' ? 'bg-brand-100 text-brand-700 border-brand-200' : 'bg-white text-slate-400 border-slate-200'}`}>
                            Auto
                         </button>
                      </div>
                      <div className="flex items-center gap-2">
                         <input 
                           type="range" min="-100" max="300" 
                           value={getNumericValue(offsets.left)}
                           disabled={offsets.left === 'auto'}
                           onChange={(e) => updateOffsetValue('left', Number(e.target.value))}
                           className="flex-1 accent-rose-500 h-1.5"
                         />
                         <span className="text-xs font-mono text-slate-500 w-12 text-right">{offsets.left}</span>
                      </div>
                   </div>

                </div>
             </div>
          )}

          {/* PARENT TAB */}
          {activeTab === 'parent' && (
             <div className="space-y-6 animate-in fade-in duration-300">
                <div className="space-y-1.5">
                   <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide">Parent Position</label>
                   <div className="flex border border-slate-300 rounded overflow-hidden">
                      <button 
                         onClick={() => setParentPosition('relative')}
                         className={`flex-1 py-2 text-xs font-medium transition-colors ${parentPosition === 'relative' ? 'bg-brand-600 text-white' : 'bg-white text-slate-600 hover:bg-slate-50'}`}
                      >
                         relative
                      </button>
                      <button 
                         onClick={() => setParentPosition('static')}
                         className={`flex-1 py-2 text-xs font-medium transition-colors ${parentPosition === 'static' ? 'bg-brand-600 text-white' : 'bg-white text-slate-600 hover:bg-slate-50'}`}
                      >
                         static
                      </button>
                   </div>
                   
                   <div className="mt-3 text-xs text-slate-600 leading-relaxed bg-slate-50 p-3 rounded border border-slate-200">
                      <p className="mb-2"><strong>Why this matters:</strong></p>
                      <ul className="list-disc pl-4 space-y-1">
                        <li>
                            If Parent is <code>relative</code>, an absolute child stays inside this parent.
                        </li>
                        <li>
                            If Parent is <code>static</code>, an absolute child ignores this parent and looks for the next positioned ancestor (or the viewport).
                        </li>
                      </ul>
                   </div>
                </div>
             </div>
          )}
        </div>

        {/* Footer */}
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
      <div className="flex-1 bg-slate-100 p-0 overflow-hidden flex flex-col relative items-center justify-center">
        
        {showMarkup && (
           <div className="absolute top-4 left-4 right-4 z-50 bg-white rounded-lg shadow-lg border border-slate-200 overflow-hidden animate-in slide-in-from-top-4 duration-300 max-w-4xl mx-auto">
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
                 <pre className="p-4 text-xs font-mono text-slate-600 leading-relaxed overflow-x-auto bg-slate-50/50 max-h-60">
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
                 <pre className="p-4 text-xs font-mono text-slate-600 leading-relaxed overflow-x-auto bg-slate-50/50 max-h-60">
                   {generateHTML()}
                 </pre>
               </div>
             </div>
           </div>
        )}

        <div className="flex flex-col items-center gap-2 mb-4">
             <div className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
                <MousePointer2 size={14} />
                Interactive Scroll Demo
             </div>
        </div>

        {/* Laptop Simulator */}
        <div className="relative flex flex-col items-center w-full max-w-[800px] px-4 animate-in fade-in zoom-in-95 duration-500">
            {/* Screen Lid */}
            <div 
                className="w-full aspect-[16/10] max-h-[600px] bg-white rounded-t-xl border-[12px] border-b-[24px] border-slate-800 relative overflow-hidden flex flex-col transform scale-100 shadow-2xl"
                style={{ transform: 'translateZ(0)' }} 
            >
                {/* Webcam Notch */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-4 bg-slate-800 rounded-b-lg flex items-center justify-center z-50 pointer-events-none">
                     <div className="w-1.5 h-1.5 bg-slate-900 rounded-full border border-slate-600 opacity-50"></div>
                </div>

                {/* Browser Toolbar */}
                <div className="h-10 bg-slate-100 border-b border-slate-200 flex items-center px-4 gap-3 shrink-0 z-20 relative">
                    <div className="flex gap-1.5">
                        <div className="w-3 h-3 rounded-full bg-red-400"></div>
                        <div className="w-3 h-3 rounded-full bg-amber-400"></div>
                        <div className="w-3 h-3 rounded-full bg-emerald-400"></div>
                    </div>
                    {/* Address Bar */}
                    <div className="flex-1 max-w-2xl mx-auto bg-white h-7 rounded-md border border-slate-200 flex items-center px-3 text-[10px] text-slate-400 font-mono shadow-sm">
                        <span className="text-slate-300 mr-2">🔒</span>
                        localhost:3000/demo/positioning
                    </div>
                </div>

                {/* Viewport Content */}
                <div className="flex-1 overflow-y-auto scrollbar-thin scrollbar-thumb-slate-300 relative bg-slate-50">
                    
                    {/* Scroll Content */}
                    <div className="flex flex-col items-center min-h-[1200px] p-8 pt-12">
                       
                       <p className="text-center text-slate-400 text-xs mb-8">
                         Scroll down inside this laptop screen to see the effects ↓
                       </p>

                       {/* PARENT CONTAINER - Constrained width for better look on laptop screen */}
                       <div 
                          className="relative bg-white border-2 border-dashed border-slate-300 w-full max-w-[400px] min-h-[400px] rounded-lg p-4 transition-colors duration-300 flex flex-col gap-4 shadow-sm"
                          style={{ position: parentPosition }}
                       >
                           {/* Parent Label */}
                           <div className="absolute -top-3 left-4 bg-slate-200 px-2 py-0.5 rounded text-[10px] text-slate-600 font-bold uppercase border border-slate-300">
                             Parent ({parentPosition})
                           </div>

                           {/* SIBLING 1 */}
                           <div className="w-full p-4 bg-slate-100 rounded border border-slate-200 text-xs text-slate-500 text-center">
                              <span className="font-bold">Sibling 1</span>
                              <p className="mt-1 opacity-75">I am a block element in the flow.</p>
                           </div>

                           {/* THE TARGET CHILD */}
                           <div 
                                className="bg-rose-500 text-white rounded-lg shadow-lg flex items-center justify-center font-bold text-sm transition-all duration-300"
                                style={{
                                    position: posState.position,
                                    width: '100px',
                                    height: '100px',
                                    top: offsets.top,
                                    right: offsets.right,
                                    bottom: offsets.bottom,
                                    left: offsets.left,
                                    zIndex: posState.zIndex,
                                    // Center it horizontally if static/relative for better demo
                                    alignSelf: 'center', 
                                    flexShrink: 0,
                                }}
                            >
                                <div className="text-center">
                                    <div className="uppercase text-[9px] opacity-75">{posState.position}</div>
                                    <div>Box</div>
                                </div>
                            </div>
                           
                           {/* VISUAL GHOST FOR ABSOLUTE/FIXED */}
                           {isFlowRemoved && (
                               <div className="w-full h-[100px] border-2 border-dotted border-slate-300 rounded flex items-center justify-center bg-slate-50/50 opacity-50">
                                  <span className="text-[10px] text-slate-400 font-mono text-center px-2">
                                       Space Collapsed<br/>(Element Removed from Flow)
                                  </span>
                               </div>
                           )}

                           {/* SIBLING 2 */}
                           <div className="w-full p-4 bg-slate-100 rounded border border-slate-200 text-xs text-slate-500 text-center">
                              <span className="font-bold">Sibling 2</span>
                              <p className="mt-1 opacity-75">I slide up if the box leaves the flow.</p>
                           </div>
                           
                           {/* Filler to make parent tall for sticky */}
                           <div className="flex-1 min-h-[100px] bg-slate-50/50 rounded flex items-center justify-center">
                               <p className="text-[10px] text-slate-400 italic">More parent content...</p>
                           </div>

                       </div>

                       <p className="mt-12 text-center text-slate-400 text-xs">
                         Keep scrolling...
                       </p>
                       
                       {/* Extra scroll space */}
                       <div className="h-64"></div>

                    </div>
                </div>
                
                {/* Position Indicators (Overlay on Viewport) */}
                <div className="absolute bottom-4 right-4 pointer-events-none z-30">
                    <div className="bg-slate-900/90 text-white px-3 py-1.5 rounded-full text-[10px] font-mono shadow-lg border border-slate-700 backdrop-blur-sm">
                        {posState.position}
                    </div>
                </div>
            </div>

             {/* Laptop Base */}
            <div className="w-[105%] h-5 bg-slate-800 rounded-b-xl shadow-xl relative z-10 flex justify-center border-t border-slate-700">
                 <div className="w-24 h-1 bg-slate-600/50 rounded-full mt-2"></div>
            </div>
        </div>

        <div className="mt-4 text-xs text-slate-400 max-w-sm text-center">
            {posState.position === 'fixed' && "Note: In this demo, 'fixed' is contained within the simulated laptop screen."}
            {posState.position === 'sticky' && "Note: 'sticky' sticks to the scrollable area (the laptop screen) but stays within its Parent container."}
        </div>
      </div>
    </div>
  );
};

export default PositioningBuilder;