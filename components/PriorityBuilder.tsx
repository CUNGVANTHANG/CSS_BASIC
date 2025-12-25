import React, { useState } from 'react';
import { RotateCcw, Code, Copy, Check, ShieldAlert, FileCode, FileJson, AlignLeft, Info } from 'lucide-react';

const PriorityBuilder: React.FC = () => {
  // State for enabling different CSS sources
  const [useExternal, setUseExternal] = useState(true);
  const [useInternal, setUseInternal] = useState(true);
  const [useInline, setUseInline] = useState(true);
  
  // State for special specificity hacks
  const [useImportantExternal, setUseImportantExternal] = useState(false);
  const [useImportantInternal, setUseImportantInternal] = useState(false);

  // Visual state for copied feedback
  const [showMarkup, setShowMarkup] = useState(true);
  const [copiedCSS, setCopiedCSS] = useState(false);
  const [copiedHTML, setCopiedHTML] = useState(false);

  const reset = () => {
    setUseExternal(true);
    setUseInternal(true);
    setUseInline(true);
    setUseImportantExternal(false);
    setUseImportantInternal(false);
  };

  // Determine winning style logic
  // Order of Priority (Lowest to Highest):
  // 1. Browser Default
  // 2. External CSS
  // 3. Internal CSS (assuming it's loaded after external)
  // 4. Inline CSS
  // 5. !important
  
  const getWinningSource = () => {
    // !important Logic
    if (useImportantInternal && useInternal) return 'internal-important';
    if (useImportantExternal && useExternal) return 'external-important';
    
    // Normal Cascade
    if (useInline) return 'inline';
    if (useInternal) return 'internal';
    if (useExternal) return 'external';
    return 'default';
  };

  const winner = getWinningSource();

  const getWinningColor = () => {
    switch (winner) {
      case 'internal-important': return '#10b981'; // Green
      case 'external-important': return '#3b82f6'; // Blue
      case 'inline': return '#f97316'; // Orange
      case 'internal': return '#10b981'; // Green
      case 'external': return '#3b82f6'; // Blue
      default: return '#e2e8f0'; // Slate 200 (Default)
    }
  };

  const getExplanation = () => {
    switch (winner) {
      case 'internal-important':
        return "The INTERNAL style wins because it has the !important flag, overriding inline and external styles.";
      case 'external-important':
        return "The EXTERNAL style wins because !important breaks the normal cascade rules.";
      case 'inline':
        return "INLINE style wins. It is attached directly to the element, so it has higher specificity than Internal or External CSS.";
      case 'internal':
        return "INTERNAL style wins. It sits in the <head> of the document, overriding the External file (assuming it's loaded later or equal specificity).";
      case 'external':
        return "EXTERNAL style wins. It's the only rule applied currently.";
      default:
        return "No custom styles applied. Browser default styles are used.";
    }
  };

  // Code Generation
  const generateExternalCSS = () => {
    return `/* style.css */\n.target-box {\n  background-color: blue${useImportantExternal ? ' !important' : ''};\n  color: white;\n}`;
  };

  const generateInternalCSS = () => {
    if (!useInternal) return `<!-- Internal Styles Disabled -->`;
    return `<style>\n  /* In <head> */\n  .target-box {\n    background-color: green${useImportantInternal ? ' !important' : ''};\n  }\n</style>`;
  };

  const generateHTML = () => {
    const inlineStyle = useInline ? ' style="background-color: orange;"' : '';
    return `<div class="target-box"${inlineStyle}>\n  Check my Color\n</div>`;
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
           <h2 className="text-xs font-bold uppercase text-slate-500 tracking-wider">Priority Levels</h2>
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-8 scrollbar-thin scrollbar-thumb-slate-300">
          
          {/* External Section */}
          <div className={`transition-all duration-300 ${!useExternal ? 'opacity-50' : ''}`}>
             <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2 text-blue-600 font-bold text-sm">
                   <FileCode size={16} />
                   <h3>External CSS</h3>
                </div>
                <input 
                  type="checkbox" 
                  checked={useExternal} 
                  onChange={(e) => setUseExternal(e.target.checked)} 
                  className="accent-blue-600 w-4 h-4"
                />
             </div>
             <div className="bg-slate-50 border border-slate-200 rounded p-3 text-xs font-mono text-slate-600">
                .box &#123; <br/>
                &nbsp;&nbsp;background: <span className="text-blue-600 font-bold">blue</span>
                {useImportantExternal ? <span className="text-purple-600 font-bold"> !important</span> : ''};<br/>
                &#125;
             </div>
             <label className="flex items-center gap-2 mt-2 cursor-pointer select-none">
                <input 
                   type="checkbox" 
                   checked={useImportantExternal}
                   disabled={!useExternal}
                   onChange={(e) => setUseImportantExternal(e.target.checked)}
                   className="accent-purple-600 rounded"
                />
                <span className="text-xs text-purple-600 font-bold flex items-center gap-1">
                   <ShieldAlert size={12} /> Add !important
                </span>
             </label>
          </div>

          {/* Internal Section */}
          <div className={`transition-all duration-300 ${!useInternal ? 'opacity-50' : ''}`}>
             <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2 text-emerald-600 font-bold text-sm">
                   <FileJson size={16} />
                   <h3>Internal CSS</h3>
                </div>
                <input 
                  type="checkbox" 
                  checked={useInternal} 
                  onChange={(e) => setUseInternal(e.target.checked)} 
                  className="accent-emerald-600 w-4 h-4"
                />
             </div>
             <div className="bg-slate-50 border border-slate-200 rounded p-3 text-xs font-mono text-slate-600">
                &lt;style&gt;<br/>
                .box &#123; <br/>
                &nbsp;&nbsp;background: <span className="text-emerald-600 font-bold">green</span>
                {useImportantInternal ? <span className="text-purple-600 font-bold"> !important</span> : ''};<br/>
                &#125;<br/>
                &lt;/style&gt;
             </div>
             <label className="flex items-center gap-2 mt-2 cursor-pointer select-none">
                <input 
                   type="checkbox" 
                   checked={useImportantInternal}
                   disabled={!useInternal}
                   onChange={(e) => setUseImportantInternal(e.target.checked)}
                   className="accent-purple-600 rounded"
                />
                <span className="text-xs text-purple-600 font-bold flex items-center gap-1">
                   <ShieldAlert size={12} /> Add !important
                </span>
             </label>
          </div>

          {/* Inline Section */}
          <div className={`transition-all duration-300 ${!useInline ? 'opacity-50' : ''}`}>
             <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2 text-orange-500 font-bold text-sm">
                   <AlignLeft size={16} />
                   <h3>Inline Style</h3>
                </div>
                <input 
                  type="checkbox" 
                  checked={useInline} 
                  onChange={(e) => setUseInline(e.target.checked)} 
                  className="accent-orange-500 w-4 h-4"
                />
             </div>
             <div className="bg-slate-50 border border-slate-200 rounded p-3 text-xs font-mono text-slate-600 break-all">
                &lt;div style="background: <span className="text-orange-500 font-bold">orange</span>"&gt;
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
        
        {/* Explanation Banner */}
        <div className={`px-4 py-3 rounded-lg border flex items-start gap-3 shadow-sm transition-colors duration-300 ${
            winner === 'external-important' || winner === 'internal-important' ? 'bg-purple-50 border-purple-200 text-purple-900' :
            winner === 'inline' ? 'bg-orange-50 border-orange-200 text-orange-900' :
            winner === 'internal' ? 'bg-emerald-50 border-emerald-200 text-emerald-900' :
            winner === 'external' ? 'bg-blue-50 border-blue-200 text-blue-900' :
            'bg-slate-50 border-slate-200 text-slate-600'
        }`}>
            <Info size={20} className="shrink-0 mt-0.5" />
            <p className="text-sm leading-relaxed font-medium">
                {getExplanation()}
            </p>
        </div>

        {showMarkup && (
           <div className="w-full bg-white rounded-lg shadow-lg border border-slate-200 overflow-hidden shrink-0 animate-in slide-in-from-top-4 duration-300">
             <div className="bg-slate-900 px-4 py-2 border-b border-slate-800 flex justify-between items-center">
               <h3 className="text-white font-bold text-sm tracking-wide">Source Code</h3>
             </div>
             <div className="grid grid-cols-1 lg:grid-cols-2 divide-y lg:divide-y-0 lg:divide-x divide-slate-200">
               {/* CSS Pane */}
               <div className="relative group">
                 <div className="absolute top-2 right-2 flex gap-2">
                    <span className="text-[10px] font-bold text-slate-400 uppercase bg-slate-100 px-1.5 rounded">External CSS</span>
                    <button onClick={() => copyToClipboard(generateExternalCSS(), 'css')} className="p-1 hover:bg-slate-100 rounded text-slate-400 hover:text-brand-600">
                      {copiedCSS ? <Check size={14} /> : <Copy size={14} />}
                    </button>
                 </div>
                 <pre className="p-4 pt-8 text-xs font-mono text-slate-600 leading-relaxed overflow-x-auto bg-slate-50/50 h-full min-h-[120px]">
                   {generateExternalCSS()}
                 </pre>
               </div>
               {/* HTML Pane */}
               <div className="relative group">
                 <div className="absolute top-2 right-2 flex gap-2">
                    <span className="text-[10px] font-bold text-slate-400 uppercase bg-slate-100 px-1.5 rounded">HTML File</span>
                    <button onClick={() => copyToClipboard(generateHTML(), 'html')} className="p-1 hover:bg-slate-100 rounded text-slate-400 hover:text-brand-600">
                      {copiedHTML ? <Check size={14} /> : <Copy size={14} />}
                    </button>
                 </div>
                 <pre className="p-4 pt-8 text-xs font-mono text-slate-600 leading-relaxed overflow-x-auto bg-slate-50/50 h-full min-h-[120px]">
                   {generateInternalCSS()}
                   {'\n\n'}
                   {generateHTML()}
                 </pre>
               </div>
             </div>
           </div>
        )}

        {/* Visual Preview */}
        <div className="flex-1 bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden relative flex flex-col items-center justify-center p-10">
            
            <div className="flex flex-col items-center gap-6">
                
                {/* Flow Visualization */}
                <div className="flex items-center gap-2 text-[10px] text-slate-400 font-bold uppercase tracking-widest mb-4">
                    <span>Low Priority</span>
                    <div className="h-px w-12 bg-slate-300"></div>
                    <span>Visual Result</span>
                    <div className="h-px w-12 bg-slate-300"></div>
                    <span>High Priority</span>
                </div>

                <div 
                    className="w-48 h-48 rounded-xl shadow-xl flex items-center justify-center transition-all duration-500 ease-out border-4 border-white ring-1 ring-slate-200"
                    style={{
                        backgroundColor: getWinningColor(),
                    }}
                >
                    <div className="text-center text-white drop-shadow-md">
                        <span className="block text-2xl font-bold capitalize">{winner.replace('-', ' ')}</span>
                        <span className="block text-xs opacity-90 mt-1">Wins!</span>
                    </div>
                </div>

                {/* Legend */}
                <div className="flex gap-4 mt-8">
                    {useExternal && (
                        <div className={`flex items-center gap-2 text-xs font-medium ${winner === 'external' ? 'opacity-100' : 'opacity-40 grayscale'}`}>
                            <div className="w-3 h-3 rounded-full bg-blue-500"></div> External
                        </div>
                    )}
                    {useInternal && (
                        <div className={`flex items-center gap-2 text-xs font-medium ${winner === 'internal' ? 'opacity-100' : 'opacity-40 grayscale'}`}>
                            <div className="w-3 h-3 rounded-full bg-emerald-500"></div> Internal
                        </div>
                    )}
                    {useInline && (
                         <div className={`flex items-center gap-2 text-xs font-medium ${winner === 'inline' ? 'opacity-100' : 'opacity-40 grayscale'}`}>
                            <div className="w-3 h-3 rounded-full bg-orange-500"></div> Inline
                        </div>
                    )}
                    {(useImportantExternal || useImportantInternal) && (
                        <div className={`flex items-center gap-2 text-xs font-medium ${winner.includes('important') ? 'opacity-100' : 'opacity-40 grayscale'}`}>
                            <div className="w-3 h-3 rounded-full bg-purple-500"></div> !important
                        </div>
                    )}
                </div>

            </div>
        </div>
      </div>
    </div>
  );
};

export default PriorityBuilder;