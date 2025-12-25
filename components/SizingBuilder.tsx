import React, { useState } from 'react';
import { RotateCcw, Code, Copy, Check, Scaling, MoveHorizontal, MoveVertical, AlertCircle } from 'lucide-react';

interface SizeConfig {
  width: number;
  widthUnit: string;
  minWidth: number;
  minWidthUnit: string;
  maxWidth: number;
  maxWidthUnit: string;
  
  height: number;
  heightUnit: string;
  minHeight: number;
  minHeightUnit: string;
  maxHeight: number;
  maxHeightUnit: string;

  overflow: 'visible' | 'hidden' | 'scroll' | 'auto';
}

const DEFAULT_CONFIG: SizeConfig = {
  width: 50,
  widthUnit: '%',
  minWidth: 150,
  minWidthUnit: 'px',
  maxWidth: 400,
  maxWidthUnit: 'px',
  
  height: 150,
  heightUnit: 'px',
  minHeight: 0,
  minHeightUnit: 'none',
  maxHeight: 0,
  maxHeightUnit: 'none',

  overflow: 'visible',
};

const UNITS = ['px', '%', 'vw', 'vh', 'auto', 'none'];

const SizingBuilder: React.FC = () => {
  const [config, setConfig] = useState<SizeConfig>(DEFAULT_CONFIG);
  const [parentWidth, setParentWidth] = useState(100); // Percentage of container
  const [showLongText, setShowLongText] = useState(false);
  
  const [showMarkup, setShowMarkup] = useState(false);
  const [copiedCSS, setCopiedCSS] = useState(false);
  const [copiedHTML, setCopiedHTML] = useState(false);

  const handleChange = (key: keyof SizeConfig, value: any) => {
    setConfig(prev => ({ ...prev, [key]: value }));
  };

  const reset = () => {
    setConfig(DEFAULT_CONFIG);
    setParentWidth(100);
    setShowLongText(false);
  };

  const formatValue = (val: number, unit: string) => {
    if (unit === 'auto' || unit === 'none') return unit;
    return `${val}${unit}`;
  };

  const generateCSS = () => {
    let css = `.parent {\n  width: ${parentWidth}%; /* Adjustable in builder */\n}\n\n`;
    
    css += `.child {\n  background-color: #3b82f6;\n  color: white;\n  padding: 10px;\n  border-radius: 6px;`;
    
    // Widths
    css += `\n  width: ${formatValue(config.width, config.widthUnit)};`;
    if (config.minWidthUnit !== 'none') css += `\n  min-width: ${formatValue(config.minWidth, config.minWidthUnit)};`;
    if (config.maxWidthUnit !== 'none') css += `\n  max-width: ${formatValue(config.maxWidth, config.maxWidthUnit)};`;
    
    // Heights
    css += `\n  height: ${formatValue(config.height, config.heightUnit)};`;
    if (config.minHeightUnit !== 'none') css += `\n  min-height: ${formatValue(config.minHeight, config.minHeightUnit)};`;
    if (config.maxHeightUnit !== 'none') css += `\n  max-height: ${formatValue(config.maxHeight, config.maxHeightUnit)};`;
    
    if (config.overflow !== 'visible') css += `\n  overflow: ${config.overflow};`;
    
    css += `\n}`;
    return css;
  };

  const generateHTML = () => {
    return `<div class="parent">
  <div class="child">
    ${showLongText ? 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.' : 'Content Box'}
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

  const renderUnitSelect = (valueKey: keyof SizeConfig, unitKey: keyof SizeConfig) => (
    <div className="flex rounded-md shadow-sm">
       {(config[unitKey] !== 'auto' && config[unitKey] !== 'none') && (
           <input 
             type="number" 
             value={config[valueKey] as number}
             onChange={(e) => handleChange(valueKey, Number(e.target.value))}
             className="flex-1 min-w-0 block w-full px-3 py-1.5 rounded-l-md border border-slate-300 text-sm font-mono focus:border-brand-500 focus:ring-1 focus:ring-brand-500 outline-none"
           />
       )}
       <select
          value={config[unitKey] as string}
          onChange={(e) => handleChange(unitKey, e.target.value)}
          className={`
            block w-20 px-2 py-1.5 border border-l-0 border-slate-300 bg-slate-50 text-slate-600 text-sm focus:border-brand-500 outline-none cursor-pointer
            ${(config[unitKey] === 'auto' || config[unitKey] === 'none') ? 'rounded-md border-l' : 'rounded-r-md'}
          `}
       >
         {UNITS.map(u => <option key={u} value={u}>{u}</option>)}
       </select>
    </div>
  );

  return (
    <div className="flex flex-col lg:flex-row h-full bg-slate-50 text-slate-800 font-sans">
      
      {/* Sidebar */}
      <div className="w-full lg:w-80 bg-white border-r border-slate-200 flex flex-col shrink-0 z-10 shadow-lg lg:shadow-none h-full overflow-hidden">
        <div className="p-4 border-b border-slate-200 bg-slate-50">
           <h2 className="text-xs font-bold uppercase text-slate-500 tracking-wider flex items-center gap-2">
             <Scaling size={14} /> Sizing & Constraints
           </h2>
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-8 scrollbar-thin scrollbar-thumb-slate-300">
          
          {/* Width Controls */}
          <div className="space-y-4">
             <h3 className="text-[10px] font-black text-slate-400 uppercase flex items-center gap-1">
                <MoveHorizontal size={12} /> Width
             </h3>
             
             <div className="space-y-3">
                <div className="space-y-1">
                   <label className="text-xs font-bold text-slate-700">Width</label>
                   {renderUnitSelect('width', 'widthUnit')}
                </div>
                <div className="space-y-1">
                   <label className="text-xs font-bold text-slate-700">Min-Width</label>
                   {renderUnitSelect('minWidth', 'minWidthUnit')}
                </div>
                <div className="space-y-1">
                   <label className="text-xs font-bold text-slate-700">Max-Width</label>
                   {renderUnitSelect('maxWidth', 'maxWidthUnit')}
                </div>
             </div>
          </div>

          {/* Height Controls */}
          <div className="space-y-4 pt-4 border-t border-slate-100">
             <h3 className="text-[10px] font-black text-slate-400 uppercase flex items-center gap-1">
                <MoveVertical size={12} /> Height
             </h3>
             
             <div className="space-y-3">
                <div className="space-y-1">
                   <label className="text-xs font-bold text-slate-700">Height</label>
                   {renderUnitSelect('height', 'heightUnit')}
                </div>
                <div className="space-y-1">
                   <label className="text-xs font-bold text-slate-700">Min-Height</label>
                   {renderUnitSelect('minHeight', 'minHeightUnit')}
                </div>
                <div className="space-y-1">
                   <label className="text-xs font-bold text-slate-700">Max-Height</label>
                   {renderUnitSelect('maxHeight', 'maxHeightUnit')}
                </div>
             </div>
          </div>

           {/* Overflow */}
           <div className="space-y-3 pt-4 border-t border-slate-100">
             <h3 className="text-[10px] font-black text-slate-400 uppercase">Content & Overflow</h3>
             <div className="space-y-2">
                <label className="flex items-center gap-2 cursor-pointer">
                    <input 
                      type="checkbox" 
                      checked={showLongText} 
                      onChange={(e) => setShowLongText(e.target.checked)}
                      className="rounded accent-brand-600" 
                    />
                    <span className="text-sm text-slate-600">Show Long Text</span>
                </label>
                
                <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-700">Overflow</label>
                    <select 
                       value={config.overflow}
                       onChange={(e) => handleChange('overflow', e.target.value)}
                       className="w-full bg-slate-50 border border-slate-300 rounded text-sm py-2 px-3 focus:border-brand-500 outline-none"
                    >
                        <option value="visible">visible (default)</option>
                        <option value="hidden">hidden</option>
                        <option value="scroll">scroll</option>
                        <option value="auto">auto</option>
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
                 <pre className="p-4 text-xs font-mono text-slate-600 leading-relaxed overflow-x-auto bg-slate-50/50 h-full">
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
                 <pre className="p-4 text-xs font-mono text-slate-600 leading-relaxed overflow-x-auto bg-slate-50/50 h-full">
                   {generateHTML()}
                 </pre>
               </div>
             </div>
           </div>
        )}

        {/* Global Parent Controls */}
        <div className="bg-white px-4 py-2 rounded-lg shadow-sm border border-slate-200 flex items-center gap-4 max-w-xl mx-auto w-full z-10">
           <span className="text-xs font-bold text-slate-500 uppercase flex items-center gap-1">
             <MoveHorizontal size={12}/> Parent Width
           </span>
           <input 
              type="range" min="20" max="100" value={parentWidth} 
              onChange={(e) => setParentWidth(Number(e.target.value))} 
              className="flex-1 accent-slate-600"
           />
           <span className="text-xs font-mono text-slate-500 w-10 text-right">{parentWidth}%</span>
        </div>

        {/* Visual Playground */}
        <div className="flex-1 bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden relative flex flex-col items-center justify-start p-8 overflow-y-auto">
             
             {/* THE PARENT */}
             <div 
               className="border-2 border-dashed border-slate-300 relative transition-all duration-300 flex flex-col gap-2"
               style={{
                  width: `${parentWidth}%`,
                  minHeight: '200px'
               }}
             >
                <div className="absolute -top-3 left-2 bg-white px-2 text-[10px] text-slate-400 font-mono uppercase tracking-widest border border-slate-200 rounded">Parent Container</div>
                
                {/* THE CHILD (TARGET) */}
                <div 
                   className="bg-brand-500 text-white rounded-md shadow-sm p-4 text-sm transition-all duration-300 relative"
                   style={{
                      width: formatValue(config.width, config.widthUnit),
                      minWidth: formatValue(config.minWidth, config.minWidthUnit),
                      maxWidth: formatValue(config.maxWidth, config.maxWidthUnit),
                      height: formatValue(config.height, config.heightUnit),
                      minHeight: formatValue(config.minHeight, config.minHeightUnit),
                      maxHeight: formatValue(config.maxHeight, config.maxHeightUnit),
                      overflow: config.overflow
                   }}
                >
                   {showLongText ? (
                      <p className="leading-relaxed text-brand-50 text-xs">
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.
                      </p>
                   ) : (
                      <div className="flex items-center justify-center h-full opacity-80">
                         Content Box
                      </div>
                   )}
                   
                   {/* Info Tooltip Overlay */}
                   <div className="absolute bottom-1 right-1 bg-black/20 px-1.5 py-0.5 rounded text-[8px] font-mono opacity-0 hover:opacity-100 transition-opacity pointer-events-none">
                      Child
                   </div>
                </div>

                <div className="mt-4 p-2 bg-slate-50 rounded border border-slate-100 text-[10px] text-slate-500">
                    <div className="flex items-center gap-1.5 mb-1 font-bold text-slate-600"><AlertCircle size={10} /> Observations</div>
                    <ul className="list-disc pl-4 space-y-1">
                       <li>If <strong>Width</strong> is %, it relates to the Parent. Resize the Parent slider above!</li>
                       <li><strong>Max-Width</strong> stops the element from growing beyond a specific size, even if Width is 100%.</li>
                       <li><strong>Min-Width</strong> forces the element to be at least this wide, causing overflow if parent is smaller.</li>
                    </ul>
                </div>
             </div>

        </div>
      </div>
    </div>
  );
};

export default SizingBuilder;