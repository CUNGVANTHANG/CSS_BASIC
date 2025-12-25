import React, { useState } from 'react';
import { Code, Check, Copy, RotateCcw, MousePointerClick, ListOrdered, BoxSelect, Sparkles, Quote, Type, Highlighter } from 'lucide-react';

type ModuleType = 'state' | 'structure' | 'elements';
type ElementPattern = 'decoration' | 'quote' | 'drop-cap' | 'selection';

// --- State Configurations ---
interface StateConfig {
  pseudo: 'hover' | 'active' | 'focus' | 'disabled';
  property: string;
  value: string;
}

interface StructureConfig {
  pseudo: 'first-child' | 'last-child' | 'nth-child' | 'odd' | 'even';
  nthFormula: string; // for nth-child
  highlightColor: string;
}

interface ElementsConfig {
  pattern: ElementPattern;
  content: string; // for decoration/quote
  color: string;
  bgColor: string; // for selection
  size: string;
  position: 'before' | 'after'; // for decoration
}

const DEFAULT_STATE: StateConfig = { pseudo: 'hover', property: 'transform', value: 'scale(1.1)' };
const DEFAULT_STRUCTURE: StructureConfig = { pseudo: 'nth-child', nthFormula: '2n', highlightColor: '#ec4899' };
const DEFAULT_ELEMENTS: ElementsConfig = { 
    pattern: 'decoration', 
    content: '★', 
    color: '#f59e0b', 
    bgColor: '#fcd34d',
    size: '20px',
    position: 'before'
};

const PseudoBuilder: React.FC = () => {
  const [activeModule, setActiveModule] = useState<ModuleType>('state');
  const [stateConfig, setStateConfig] = useState<StateConfig>(DEFAULT_STATE);
  const [structureConfig, setStructureConfig] = useState<StructureConfig>(DEFAULT_STRUCTURE);
  const [elementsConfig, setElementsConfig] = useState<ElementsConfig>(DEFAULT_ELEMENTS);
  
  const [showMarkup, setShowMarkup] = useState(false);
  const [copiedCSS, setCopiedCSS] = useState(false);
  const [copiedHTML, setCopiedHTML] = useState(false);

  // --- Handlers ---
  const reset = () => {
    setStateConfig(DEFAULT_STATE);
    setStructureConfig(DEFAULT_STRUCTURE);
    setElementsConfig(DEFAULT_ELEMENTS);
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

  // --- HTML Generation ---
  const generateHTML = () => {
    if (activeModule === 'state') {
        const text = stateConfig.pseudo === 'hover' ? 'Hover Me' : 
                     stateConfig.pseudo === 'active' ? 'Click Me' :
                     stateConfig.pseudo === 'focus' ? 'Focus Me' : 'Disabled';
        const disabledAttr = stateConfig.pseudo === 'disabled' ? ' disabled' : '';
        return `<button class="interactive-btn"${disabledAttr}>\n  ${text}\n</button>`;
    }

    if (activeModule === 'structure') {
        return `<ul class="list">
  <li class="list-item">Item 1</li>
  <li class="list-item">Item 2</li>
  <li class="list-item">Item 3</li>
  <li class="list-item">Item 4</li>
  <li class="list-item">Item 5</li>
  <!-- ... more items -->
</ul>`;
    }

    if (activeModule === 'elements') {
        const { pattern } = elementsConfig;
        
        if (pattern === 'decoration') {
            return `<h3 class="heading">\n  Decorated Heading\n</h3>`;
        }
        if (pattern === 'quote') {
            return `<div class="quote-box">
  <p>"CSS pseudo-elements allow you to..."</p>
  <p>— Web Developer</p>
</div>`;
        }
        if (pattern === 'drop-cap') {
            return `<div class="article">
  <p>Once upon a time in the world of web...</p>
</div>`;
        }
        if (pattern === 'selection') {
            return `<div class="selectable">
  <h3>Highlight Me!</h3>
  <p>Click and drag your mouse...</p>
</div>`;
        }
    }
    return '';
  };

  // --- CSS Generation ---
  const generateCSS = () => {
    if (activeModule === 'state') {
        const selector = `.interactive-btn:${stateConfig.pseudo}`;
        let props = '';
        if (stateConfig.property === 'transform') props = `  transform: ${stateConfig.value};`;
        if (stateConfig.property === 'background') props = `  background: ${stateConfig.value};`;
        if (stateConfig.property === 'box-shadow') props = `  box-shadow: ${stateConfig.value};`;
        if (stateConfig.property === 'opacity') props = `  opacity: ${stateConfig.value};`;
        
        return `.interactive-btn {\n  padding: 12px 24px;\n  transition: all 0.2s ease;\n}\n\n${selector} {\n${props}\n}`;
    }
    
    if (activeModule === 'structure') {
        let pseudo: string = structureConfig.pseudo;
        if (structureConfig.pseudo === 'odd') pseudo = 'nth-child(odd)';
        else if (structureConfig.pseudo === 'even') pseudo = 'nth-child(even)';
        else if (structureConfig.pseudo === 'nth-child') pseudo = `nth-child(${structureConfig.nthFormula})`;

        return `.list-item:${pseudo} {\n  background-color: ${structureConfig.highlightColor};\n  color: white;\n  transform: translateX(5px);\n}`;
    }

    if (activeModule === 'elements') {
        const { pattern, position, content, color, size, bgColor } = elementsConfig;

        if (pattern === 'decoration') {
            return `.heading::${position} {\n  content: "${content}";\n  color: ${color};\n  font-size: ${size};\n  margin-${position === 'before' ? 'right' : 'left'}: 8px;\n  vertical-align: middle;\n}`;
        }
        
        if (pattern === 'quote') {
             return `.quote-box {\n  position: relative;\n  padding: 20px;\n  background: #f8fafc;\n  border-left: 4px solid ${color};\n}\n\n.quote-box::before {\n  content: "${content}";\n  color: ${color};\n  font-size: ${size};\n  position: absolute;\n  top: -10px;\n  left: 10px;\n  font-family: serif;\n  opacity: 0.3;\n}`;
        }

        if (pattern === 'drop-cap') {
            return `.article::first-letter {\n  float: left;\n  font-size: ${size};\n  color: ${color};\n  line-height: 0.8;\n  padding-right: 8px;\n  font-weight: bold;\n}`;
        }

        if (pattern === 'selection') {
            return `.selectable::selection {\n  background-color: ${bgColor};\n  color: ${color};\n}`;
        }
    }
    return '';
  };

  return (
    <div className="flex flex-col lg:flex-row h-full bg-slate-50 text-slate-800 font-sans">
      {/* Sidebar */}
      <div className="w-full lg:w-80 bg-white border-r border-slate-200 flex flex-col shrink-0 z-10">
        {/* Module Tabs */}
        <div className="flex border-b border-slate-200">
          <button onClick={() => setActiveModule('state')} className={`flex-1 py-3 text-[10px] font-bold uppercase tracking-wider transition-colors border-b-2 flex flex-col items-center gap-1 ${activeModule === 'state' ? 'border-brand-600 text-brand-600 bg-brand-50' : 'border-transparent text-slate-500 hover:bg-slate-50'}`}>
             <MousePointerClick size={16} /> State
          </button>
          <button onClick={() => setActiveModule('structure')} className={`flex-1 py-3 text-[10px] font-bold uppercase tracking-wider transition-colors border-b-2 flex flex-col items-center gap-1 ${activeModule === 'structure' ? 'border-brand-600 text-brand-600 bg-brand-50' : 'border-transparent text-slate-500 hover:bg-slate-50'}`}>
             <ListOrdered size={16} /> Structure
          </button>
          <button onClick={() => setActiveModule('elements')} className={`flex-1 py-3 text-[10px] font-bold uppercase tracking-wider transition-colors border-b-2 flex flex-col items-center gap-1 ${activeModule === 'elements' ? 'border-brand-600 text-brand-600 bg-brand-50' : 'border-transparent text-slate-500 hover:bg-slate-50'}`}>
             <BoxSelect size={16} /> Elements
          </button>
        </div>

        {/* Configuration Area */}
        <div className="flex-1 overflow-y-auto p-5 space-y-6 scrollbar-thin scrollbar-thumb-slate-300">
            
            {/* STATE CONFIG */}
            {activeModule === 'state' && (
                <div className="space-y-6 animate-in fade-in duration-300">
                    <div className="bg-blue-50 p-3 rounded text-xs text-blue-800 border border-blue-100">
                        <strong>Pseudo-classes</strong> define a special state of an element.
                    </div>

                    <div className="space-y-3">
                        <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide">Pseudo Class</label>
                        <div className="grid grid-cols-2 gap-2">
                           {['hover', 'active', 'focus', 'disabled'].map(p => (
                               <button 
                                 key={p}
                                 onClick={() => setStateConfig(prev => ({...prev, pseudo: p as any}))}
                                 className={`py-2 px-3 text-xs border rounded transition-all capitalize ${stateConfig.pseudo === p ? 'bg-brand-600 text-white border-brand-600' : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'}`}
                               >
                                 :{p}
                               </button>
                           ))}
                        </div>
                    </div>

                    <div className="space-y-3">
                        <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide">Effect Property</label>
                        <select 
                            value={stateConfig.property}
                            onChange={(e) => setStateConfig(prev => ({...prev, property: e.target.value}))}
                            className="w-full bg-slate-50 border border-slate-300 rounded text-sm py-2 px-3"
                        >
                            <option value="transform">Transform</option>
                            <option value="background">Background</option>
                            <option value="box-shadow">Box Shadow</option>
                            <option value="opacity">Opacity</option>
                        </select>
                    </div>

                    <div className="space-y-3">
                        <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide">Effect Value</label>
                        {stateConfig.property === 'transform' && (
                            <select value={stateConfig.value} onChange={(e) => setStateConfig(prev => ({...prev, value: e.target.value}))} className="w-full bg-slate-50 border border-slate-300 rounded text-sm py-2 px-3">
                                <option value="scale(1.1)">scale(1.1)</option>
                                <option value="scale(0.9)">scale(0.9)</option>
                                <option value="translateY(-5px)">translateY(-5px)</option>
                                <option value="rotate(5deg)">rotate(5deg)</option>
                            </select>
                        )}
                        {stateConfig.property === 'background' && (
                            <div className="flex items-center gap-2">
                                <input type="color" value={stateConfig.value.startsWith('#') ? stateConfig.value : '#3b82f6'} onChange={(e) => setStateConfig(prev => ({...prev, value: e.target.value}))} className="h-9 w-9 border rounded cursor-pointer" />
                                <span className="text-xs text-slate-500">Choose Color</span>
                            </div>
                        )}
                        {stateConfig.property === 'box-shadow' && (
                            <select value={stateConfig.value} onChange={(e) => setStateConfig(prev => ({...prev, value: e.target.value}))} className="w-full bg-slate-50 border border-slate-300 rounded text-sm py-2 px-3">
                                <option value="0 10px 15px -3px rgba(0,0,0,0.2)">Large Shadow</option>
                                <option value="0 0 0 4px rgba(59, 130, 246, 0.5)">Ring</option>
                                <option value="inset 0 2px 4px 0 rgba(0,0,0,0.1)">Inset</option>
                            </select>
                        )}
                         {stateConfig.property === 'opacity' && (
                            <input type="range" min="0" max="1" step="0.1" value={stateConfig.value} onChange={(e) => setStateConfig(prev => ({...prev, value: e.target.value}))} className="w-full accent-brand-600" />
                        )}
                    </div>
                </div>
            )}

            {/* STRUCTURE CONFIG */}
            {activeModule === 'structure' && (
                <div className="space-y-6 animate-in fade-in duration-300">
                     <div className="bg-pink-50 p-3 rounded text-xs text-pink-800 border border-pink-100">
                        Target elements based on their position in the DOM.
                    </div>
                     <div className="space-y-3">
                        <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide">Selector</label>
                        <select 
                            value={structureConfig.pseudo}
                            onChange={(e) => setStructureConfig(prev => ({...prev, pseudo: e.target.value as any}))}
                            className="w-full bg-slate-50 border border-slate-300 rounded text-sm py-2 px-3"
                        >
                            <option value="first-child">:first-child</option>
                            <option value="last-child">:last-child</option>
                            <option value="odd">:nth-child(odd)</option>
                            <option value="even">:nth-child(even)</option>
                            <option value="nth-child">:nth-child(n)</option>
                        </select>
                    </div>

                    {structureConfig.pseudo === 'nth-child' && (
                         <div className="space-y-3">
                            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide">Formula (an + b)</label>
                            <input 
                                type="text" 
                                value={structureConfig.nthFormula}
                                onChange={(e) => setStructureConfig(prev => ({...prev, nthFormula: e.target.value}))}
                                placeholder="e.g. 2n, 3n+1, 5"
                                className="w-full bg-white border border-slate-300 rounded text-sm py-2 px-3 font-mono"
                            />
                            <p className="text-[10px] text-slate-400">Try: 2n (every 2nd), 3n+1 (1, 4, 7...), or just 3.</p>
                        </div>
                    )}

                    <div className="space-y-3">
                         <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide">Highlight Color</label>
                         <div className="flex items-center gap-2">
                                <input type="color" value={structureConfig.highlightColor} onChange={(e) => setStructureConfig(prev => ({...prev, highlightColor: e.target.value}))} className="h-9 w-9 border rounded cursor-pointer" />
                                <span className="text-xs text-slate-500 font-mono">{structureConfig.highlightColor}</span>
                         </div>
                    </div>
                </div>
            )}

            {/* ELEMENTS CONFIG */}
            {activeModule === 'elements' && (
                 <div className="space-y-6 animate-in fade-in duration-300">
                     <div className="bg-amber-50 p-3 rounded text-xs text-amber-800 border border-amber-100 mb-4">
                        Select a common pattern to see how <strong>Pseudo-elements</strong> are used in real scenarios.
                    </div>

                    {/* Pattern Selection Grid */}
                    <div className="grid grid-cols-2 gap-2">
                        <button 
                            onClick={() => setElementsConfig({ ...DEFAULT_ELEMENTS, pattern: 'decoration' })}
                            className={`p-3 rounded border text-left transition-all ${elementsConfig.pattern === 'decoration' ? 'bg-brand-50 border-brand-500 ring-1 ring-brand-500' : 'bg-white border-slate-200 hover:border-slate-300'}`}
                        >
                            <div className="flex items-center gap-2 mb-1 text-brand-600">
                                <Sparkles size={16} />
                                <span className="text-xs font-bold uppercase">Decoration</span>
                            </div>
                            <p className="text-[10px] text-slate-500 leading-tight">Add icons or shapes before/after text.</p>
                        </button>
                        
                        <button 
                            onClick={() => setElementsConfig({ ...DEFAULT_ELEMENTS, pattern: 'quote', content: '"', size: '60px', color: '#cbd5e1' })}
                            className={`p-3 rounded border text-left transition-all ${elementsConfig.pattern === 'quote' ? 'bg-brand-50 border-brand-500 ring-1 ring-brand-500' : 'bg-white border-slate-200 hover:border-slate-300'}`}
                        >
                            <div className="flex items-center gap-2 mb-1 text-brand-600">
                                <Quote size={16} />
                                <span className="text-xs font-bold uppercase">Quotes</span>
                            </div>
                            <p className="text-[10px] text-slate-500 leading-tight">Stylized blockquotes with ::before.</p>
                        </button>

                        <button 
                            onClick={() => setElementsConfig({ ...DEFAULT_ELEMENTS, pattern: 'drop-cap', size: '4rem', color: '#334155' })}
                            className={`p-3 rounded border text-left transition-all ${elementsConfig.pattern === 'drop-cap' ? 'bg-brand-50 border-brand-500 ring-1 ring-brand-500' : 'bg-white border-slate-200 hover:border-slate-300'}`}
                        >
                            <div className="flex items-center gap-2 mb-1 text-brand-600">
                                <Type size={16} />
                                <span className="text-xs font-bold uppercase">Drop Cap</span>
                            </div>
                            <p className="text-[10px] text-slate-500 leading-tight">Style the first letter of a paragraph.</p>
                        </button>

                        <button 
                            onClick={() => setElementsConfig({ ...DEFAULT_ELEMENTS, pattern: 'selection', color: '#ffffff', bgColor: '#f59e0b' })}
                            className={`p-3 rounded border text-left transition-all ${elementsConfig.pattern === 'selection' ? 'bg-brand-50 border-brand-500 ring-1 ring-brand-500' : 'bg-white border-slate-200 hover:border-slate-300'}`}
                        >
                            <div className="flex items-center gap-2 mb-1 text-brand-600">
                                <Highlighter size={16} />
                                <span className="text-xs font-bold uppercase">Selection</span>
                            </div>
                            <p className="text-[10px] text-slate-500 leading-tight">Custom text highlight colors.</p>
                        </button>
                    </div>
                     
                    <div className="h-px bg-slate-200 my-2"></div>

                    {/* Dynamic Inputs based on Pattern */}
                    
                    {elementsConfig.pattern === 'decoration' && (
                        <>
                            <div className="space-y-3">
                                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide">Position</label>
                                <div className="flex border border-slate-300 rounded overflow-hidden">
                                    <button onClick={() => setElementsConfig(prev => ({...prev, position: 'before'}))} className={`flex-1 py-1.5 text-xs font-medium ${elementsConfig.position === 'before' ? 'bg-brand-600 text-white' : 'bg-white hover:bg-slate-50'}`}>::before</button>
                                    <button onClick={() => setElementsConfig(prev => ({...prev, position: 'after'}))} className={`flex-1 py-1.5 text-xs font-medium ${elementsConfig.position === 'after' ? 'bg-brand-600 text-white' : 'bg-white hover:bg-slate-50'}`}>::after</button>
                                </div>
                            </div>
                            <div className="space-y-3">
                                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide">Content</label>
                                <input type="text" value={elementsConfig.content} onChange={(e) => setElementsConfig(prev => ({...prev, content: e.target.value}))} className="w-full bg-white border border-slate-300 rounded text-sm py-2 px-3" />
                            </div>
                        </>
                    )}

                    {elementsConfig.pattern === 'quote' && (
                        <div className="space-y-3">
                             <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide">Quote Symbol</label>
                             <input type="text" value={elementsConfig.content} onChange={(e) => setElementsConfig(prev => ({...prev, content: e.target.value}))} className="w-full bg-white border border-slate-300 rounded text-sm py-2 px-3" />
                        </div>
                    )}

                    {(elementsConfig.pattern === 'selection') ? (
                         <div className="space-y-3">
                            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide">Background Color</label>
                            <div className="flex items-center gap-2">
                                <input type="color" value={elementsConfig.bgColor} onChange={(e) => setElementsConfig(prev => ({...prev, bgColor: e.target.value}))} className="h-9 w-9 border rounded cursor-pointer" />
                                <span className="text-xs text-slate-500">{elementsConfig.bgColor}</span>
                            </div>
                        </div>
                    ) : (
                        <div className="space-y-3">
                            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide">Size</label>
                            <input type="text" value={elementsConfig.size} onChange={(e) => setElementsConfig(prev => ({...prev, size: e.target.value}))} className="w-full bg-white border border-slate-300 rounded text-sm py-2 px-3" />
                        </div>
                    )}
                    
                    <div className="space-y-3">
                         <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide">Color</label>
                         <div className="flex items-center gap-2">
                                <input type="color" value={elementsConfig.color} onChange={(e) => setElementsConfig(prev => ({...prev, color: e.target.value}))} className="h-9 w-9 border rounded cursor-pointer" />
                                <span className="text-xs text-slate-500">{elementsConfig.color}</span>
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
      <div className="flex-1 bg-slate-100 p-4 lg:p-8 overflow-auto flex flex-col gap-6 relative">
          
          <style>
              {generateCSS()}
          </style>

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

        <div className="flex-1 bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden relative flex flex-col items-center justify-center p-10">
            
            {/* STATE PREVIEW */}
            {activeModule === 'state' && (
                <div className="text-center space-y-8">
                     <button 
                        className="interactive-btn px-8 py-4 bg-white border border-slate-300 shadow-sm rounded-lg text-slate-700 font-bold text-lg cursor-pointer select-none"
                        disabled={stateConfig.pseudo === 'disabled'}
                     >
                        {stateConfig.pseudo === 'hover' && "Hover Me"}
                        {stateConfig.pseudo === 'active' && "Click Me"}
                        {stateConfig.pseudo === 'focus' && "Focus Me (Click)"}
                        {stateConfig.pseudo === 'disabled' && "I am Disabled"}
                     </button>
                     <p className="text-sm text-slate-400">
                        {stateConfig.pseudo === 'hover' && "Move your mouse over the button."}
                        {stateConfig.pseudo === 'active' && "Click and hold the button."}
                        {stateConfig.pseudo === 'focus' && "Click to focus the button."}
                        {stateConfig.pseudo === 'disabled' && "Button interactions are disabled."}
                     </p>
                </div>
            )}

            {/* STRUCTURE PREVIEW */}
            {activeModule === 'structure' && (
                <div className="w-full max-w-md">
                     <ul className="grid grid-cols-5 gap-3">
                        {Array.from({length: 10}).map((_, i) => (
                             <li key={i} className="pl-4 pt-4 list-item aspect-square rounded-lg bg-slate-100 border border-slate-200 flex items-center justify-center font-mono font-bold text-slate-400 transition-all duration-300">
                                 {i + 1}
                             </li>
                        ))}
                     </ul>
                     <p className="text-center mt-8 text-sm text-slate-400">
                        Highlighting elements based on index.
                     </p>
                </div>
            )}

            {/* ELEMENTS PREVIEW */}
            {activeModule === 'elements' && (
                <div className="w-full max-w-lg">
                     
                     {elementsConfig.pattern === 'decoration' && (
                        <div className="p-6 border border-slate-100 rounded-lg shadow-sm text-center">
                            <h3 className="heading text-2xl font-bold text-slate-800">Decorated Heading</h3>
                            <p className="text-slate-500 mt-2">Using pseudo-elements to add icons without extra HTML.</p>
                        </div>
                     )}

                     {elementsConfig.pattern === 'quote' && (
                        <div className="quote-box rounded-r-lg">
                            <p className="text-lg text-slate-700 italic font-serif leading-relaxed">
                                "CSS pseudo-elements allow you to style specific parts of an element, or insert content before or after it, without modifying the DOM."
                            </p>
                            <p className="mt-4 text-sm font-bold text-slate-500">— Web Developer</p>
                        </div>
                     )}

                     {elementsConfig.pattern === 'drop-cap' && (
                        <div className="article p-6 border border-slate-100 rounded-lg shadow-sm">
                            <p className="text-slate-600 leading-relaxed text-lg">
                                Once upon a time in the world of web design, creating a drop cap required wrapping the first letter in a span tag. Now, thanks to the <code>::first-letter</code> pseudo-element, we can style the opening character of a block of text elegantly and purely with CSS.
                            </p>
                        </div>
                     )}

                    {elementsConfig.pattern === 'selection' && (
                        <div className="selectable p-8 border border-slate-100 rounded-lg shadow-sm text-center">
                            <h3 className="text-xl font-bold mb-3 text-slate-800">Highlight Me!</h3>
                            <p className="text-slate-600 mb-4">
                                Click and drag your mouse over this text to see the custom selection color.
                            </p>
                            <p className="text-sm text-slate-400">
                                The <code>::selection</code> pseudo-element controls the appearance of text that has been highlighted by the user.
                            </p>
                        </div>
                     )}

                </div>
            )}
        </div>
      </div>
    </div>
  );
};

export default PseudoBuilder;