import React, { useState } from 'react';
import { RotateCcw, Code, Copy, Check, MousePointerClick, Hash, Tag, BoxSelect, ArrowRight } from 'lucide-react';

interface SelectorPreset {
  label: string;
  selector: string;
  description: string;
  category: 'basic' | 'combinator' | 'attribute';
}

const PRESETS: SelectorPreset[] = [
  // Basic
  { label: 'Element / Tag', selector: 'p', description: 'Selects all <p> elements.', category: 'basic' },
  { label: 'Class', selector: '.text', description: 'Selects all elements with class="text".', category: 'basic' },
  { label: 'ID', selector: '#main', description: 'Selects the single element with id="main".', category: 'basic' },
  { label: 'Universal', selector: '*', description: 'Selects ALL elements in the container.', category: 'basic' },
  // Combinator
  { label: 'Descendant', selector: 'div p', description: 'Selects <p> elements anywhere inside a <div>.', category: 'combinator' },
  { label: 'Direct Child', selector: '#main > p', description: 'Selects <p> that are direct children of #main.', category: 'combinator' },
  { label: 'Adjacent Sibling', selector: 'h2 + p', description: 'Selects <p> that comes immediately after an <h2>.', category: 'combinator' },
  { label: 'General Sibling', selector: 'h2 ~ p', description: 'Selects all <p> that come after an <h2> (siblings).', category: 'combinator' },
  // Attribute
  { label: 'Attribute Name', selector: '[data-role]', description: 'Selects elements with the "data-role" attribute.', category: 'attribute' },
  { label: 'Attribute Value', selector: '[type="submit"]', description: 'Selects elements with type="submit".', category: 'attribute' },
];

const SelectorsBuilder: React.FC = () => {
  const [selector, setSelector] = useState<string>('.text');
  const [description, setDescription] = useState<string>('Selects all elements with class="text".');
  const [showMarkup, setShowMarkup] = useState(false);
  const [copiedCSS, setCopiedCSS] = useState(false);
  const [copiedHTML, setCopiedHTML] = useState(false);

  const handlePresetClick = (preset: SelectorPreset) => {
    setSelector(preset.selector);
    setDescription(preset.description);
  };

  const handleCustomInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSelector(e.target.value);
    setDescription('Custom selector');
  };

  const reset = () => {
    setSelector('.text');
    setDescription('Selects all elements with class="text".');
  };

  // We inject this style block dynamically to highlight matching elements
  // We scope it to #preview-area to avoid breaking the rest of the app
  const generateHighlightStyles = () => {
    if (!selector.trim()) return '';
    try {
        // Validation check (basic) to prevent crash on invalid syntax
        document.querySelector(selector); 
        return `
          #preview-area ${selector} {
            outline: 3px solid #f59e0b !important;
            background-color: #fef3c7 !important;
            box-shadow: 0 4px 6px -1px rgba(245, 158, 11, 0.4) !important;
            position: relative;
            z-index: 10;
            transition: all 0.2s ease;
          }
          #preview-area ${selector}::after {
            content: "Match";
            position: absolute;
            top: -10px;
            right: -5px;
            background: #f59e0b;
            color: white;
            font-size: 8px;
            padding: 2px 4px;
            border-radius: 4px;
            font-weight: bold;
            pointer-events: none;
          }
        `;
    } catch (e) {
        return ''; // Invalid selector
    }
  };

  const generateCSS = () => {
    return `/* Your Selector Rule */\n${selector} {\n  /* Property example */\n  color: red;\n  font-weight: bold;\n}`;
  };

  const generateHTML = () => {
    return `<div id="app">
  <header>
    <h1>Welcome</h1>
    <p class="subtitle">CSS Selectors</p>
  </header>
  
  <div id="main">
    <h2>Article Title</h2>
    <p class="text">First paragraph content.</p>
    <p class="text highlight">Second paragraph (highlighted).</p>
    
    <div class="card" data-role="info">
       <p>Card content paragraph.</p>
       <button type="button">Cancel</button>
       <button type="submit">Save</button>
    </div>
  </div>
  
  <footer>
     <p class="text">Footer text.</p>
  </footer>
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
        <div className="p-4 border-b border-slate-200 bg-slate-50">
           <h2 className="text-xs font-bold uppercase text-slate-500 tracking-wider">Target Practice</h2>
        </div>

        <div className="p-4 border-b border-slate-100 bg-white sticky top-0 z-10">
             <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-2">Current Selector</label>
             <div className="relative">
                 <input 
                    type="text" 
                    value={selector}
                    onChange={handleCustomInput}
                    className="w-full bg-slate-50 border-2 border-brand-200 text-brand-700 font-mono font-bold py-3 px-3 rounded-md focus:border-brand-500 focus:outline-none transition-colors"
                    placeholder="e.g. div > p"
                 />
                 <div className="absolute right-3 top-3 text-slate-400">
                    <MousePointerClick size={16} />
                 </div>
             </div>
             <p className="mt-2 text-xs text-slate-500 h-8 leading-tight">{description}</p>
        </div>
        
        <div className="flex-1 overflow-y-auto p-4 space-y-6 scrollbar-thin scrollbar-thumb-slate-300">
          
          {/* Basic */}
          <div className="space-y-2">
             <h3 className="text-[10px] font-black text-slate-400 uppercase flex items-center gap-1"><Tag size={12}/> Basic</h3>
             <div className="grid grid-cols-1 gap-2">
                {PRESETS.filter(p => p.category === 'basic').map(p => (
                   <button 
                     key={p.label}
                     onClick={() => handlePresetClick(p)}
                     className={`text-left px-3 py-2 rounded text-xs border transition-all hover:shadow-sm ${selector === p.selector ? 'bg-brand-50 border-brand-300 text-brand-700 font-bold' : 'bg-white border-slate-200 text-slate-600 hover:border-brand-200'}`}
                   >
                     <div className="flex justify-between items-center">
                        <span>{p.label}</span>
                        <code className="bg-slate-100 px-1 rounded text-[10px] text-slate-500 font-normal">{p.selector}</code>
                     </div>
                   </button>
                ))}
             </div>
          </div>

          {/* Combinators */}
          <div className="space-y-2">
             <h3 className="text-[10px] font-black text-slate-400 uppercase flex items-center gap-1"><ArrowRight size={12}/> Combinators</h3>
             <div className="grid grid-cols-1 gap-2">
                {PRESETS.filter(p => p.category === 'combinator').map(p => (
                   <button 
                     key={p.label}
                     onClick={() => handlePresetClick(p)}
                     className={`text-left px-3 py-2 rounded text-xs border transition-all hover:shadow-sm ${selector === p.selector ? 'bg-brand-50 border-brand-300 text-brand-700 font-bold' : 'bg-white border-slate-200 text-slate-600 hover:border-brand-200'}`}
                   >
                     <div className="flex justify-between items-center">
                        <span>{p.label}</span>
                        <code className="bg-slate-100 px-1 rounded text-[10px] text-slate-500 font-normal">{p.selector}</code>
                     </div>
                   </button>
                ))}
             </div>
          </div>

          {/* Attribute */}
          <div className="space-y-2">
             <h3 className="text-[10px] font-black text-slate-400 uppercase flex items-center gap-1"><Hash size={12}/> Attribute</h3>
             <div className="grid grid-cols-1 gap-2">
                {PRESETS.filter(p => p.category === 'attribute').map(p => (
                   <button 
                     key={p.label}
                     onClick={() => handlePresetClick(p)}
                     className={`text-left px-3 py-2 rounded text-xs border transition-all hover:shadow-sm ${selector === p.selector ? 'bg-brand-50 border-brand-300 text-brand-700 font-bold' : 'bg-white border-slate-200 text-slate-600 hover:border-brand-200'}`}
                   >
                     <div className="flex justify-between items-center">
                        <span>{p.label}</span>
                        <code className="bg-slate-100 px-1 rounded text-[10px] text-slate-500 font-normal">{p.selector}</code>
                     </div>
                   </button>
                ))}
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
         
         {/* Inject Dynamic Styles for Highlighting */}
         <style>
             {generateHighlightStyles()}
             {`
                /* Base Visualization Styles for DOM Tree */
                #preview-area * {
                   margin: 0;
                   padding: 0;
                   box-sizing: border-box;
                }
                #preview-area {
                    font-family: 'Inter', sans-serif;
                }
                
                #preview-area #app {
                    padding: 20px;
                    border: 2px dashed #94a3b8;
                    background: #f8fafc;
                    border-radius: 8px;
                    display: flex;
                    flex-direction: column;
                    gap: 15px;
                }
                
                #preview-area header, #preview-area footer {
                    padding: 10px;
                    background: #e2e8f0;
                    border-radius: 4px;
                    border: 1px solid #cbd5e1;
                }

                #preview-area #main {
                    padding: 15px;
                    background: #fff;
                    border: 1px solid #cbd5e1;
                    border-radius: 4px;
                    display: flex;
                    flex-direction: column;
                    gap: 10px;
                }

                #preview-area .card {
                    padding: 10px;
                    background: #eff6ff;
                    border: 1px solid #bfdbfe;
                    border-radius: 4px;
                }

                #preview-area h1, #preview-area h2 {
                    color: #1e293b;
                }
                #preview-area h1 { font-size: 1.2rem; }
                #preview-area h2 { font-size: 1rem; }

                #preview-area p {
                    padding: 5px;
                    background: #fff;
                    border: 1px solid #e2e8f0;
                    color: #475569;
                    font-size: 0.8rem;
                    border-radius: 2px;
                }
                #preview-area .highlight {
                    border-left: 3px solid #ec4899;
                }
                
                #preview-area button {
                    padding: 4px 10px;
                    font-size: 0.75rem;
                    background: #e2e8f0;
                    border: 1px solid #cbd5e1;
                    border-radius: 4px;
                    margin-right: 5px;
                    cursor: default;
                }
             `}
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
                 <pre className="p-4 text-xs font-mono text-slate-600 leading-relaxed overflow-x-auto bg-slate-50/50 max-h-60">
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
                 <pre className="p-4 text-xs font-mono text-slate-600 leading-relaxed overflow-x-auto bg-slate-50/50 max-h-60">
                   {generateHTML()}
                 </pre>
               </div>
             </div>
           </div>
        )}

        <div className="flex-1 bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden relative flex flex-col p-8">
            <div className="absolute top-0 left-0 bg-slate-100 px-3 py-1 text-[10px] font-bold text-slate-500 uppercase tracking-widest border-b border-r border-slate-200 rounded-br-lg z-10">
                Visual DOM Tree
            </div>
            
            <div className="flex-1 flex justify-center w-full overflow-auto">
                <div id="preview-area" className="w-full max-w-2xl mt-4">
                    {/* Simplified React representation of the HTML Structure to be targeted by styles */}
                    <div id="app">
                        <div className="absolute top-2 right-2 text-[9px] font-mono text-slate-400 opacity-50">#app</div>
                        
                        <header>
                            <div className="absolute top-1 right-2 text-[9px] font-mono text-slate-400 opacity-50">&lt;header&gt;</div>
                            <h1>Welcome</h1>
                            <p className="subtitle">CSS Selectors</p>
                        </header>
                        
                        <div id="main">
                            <div className="absolute top-1 right-2 text-[9px] font-mono text-slate-400 opacity-50">#main</div>
                            <h2>Article Title</h2>
                            <p className="text">First paragraph content.</p>
                            <p className="text highlight">Second paragraph (highlighted).</p>
                            
                            <div className="card" data-role="info">
                                <div className="absolute top-1 right-2 text-[9px] font-mono text-slate-400 opacity-50">.card [data-role="info"]</div>
                                <p>Card content paragraph.</p>
                                <div className="mt-2">
                                    <button type="button">Cancel</button>
                                    <button type="submit">Save</button>
                                </div>
                            </div>
                        </div>
                        
                        <footer>
                            <div className="absolute top-1 right-2 text-[9px] font-mono text-slate-400 opacity-50">&lt;footer&gt;</div>
                            <p className="text">Footer text.</p>
                        </footer>
                    </div>
                </div>
            </div>

            <div className="mt-6 flex items-center justify-center gap-2 text-xs text-slate-400">
                <BoxSelect size={14} />
                <span>Highlighted elements match the selector <strong>{selector}</strong></span>
            </div>
        </div>
      </div>
    </div>
  );
};

export default SelectorsBuilder;