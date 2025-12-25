import React, { useState } from 'react';
import { RotateCcw, Code, Copy, Check, Plus, Trash2, Layers } from 'lucide-react';

interface ShadowLayer {
  id: number;
  x: number;
  y: number;
  blur: number;
  spread: number;
  color: string; // Hex code
  opacity: number; // 0-1
  inset: boolean;
}

const DEFAULT_SHADOWS: ShadowLayer[] = [
  { id: 1, x: 0, y: 10, blur: 15, spread: -3, color: '#000000', opacity: 0.1, inset: false },
  { id: 2, x: 0, y: 4, blur: 6, spread: -2, color: '#000000', opacity: 0.05, inset: false }
];

const BoxShadowBuilder: React.FC = () => {
  const [shadows, setShadows] = useState<ShadowLayer[]>(DEFAULT_SHADOWS);
  const [showMarkup, setShowMarkup] = useState(false);
  const [copiedCSS, setCopiedCSS] = useState(false);
  const [copiedHTML, setCopiedHTML] = useState(false);

  const addShadow = () => {
    const newId = shadows.length > 0 ? Math.max(...shadows.map(s => s.id)) + 1 : 1;
    setShadows([...shadows, { id: newId, x: 0, y: 4, blur: 6, spread: 0, color: '#000000', opacity: 0.2, inset: false }]);
  };

  const removeShadow = (id: number) => {
    setShadows(shadows.filter(s => s.id !== id));
  };

  const updateShadow = (id: number, field: keyof ShadowLayer, value: any) => {
    setShadows(prev => prev.map(s => s.id === id ? { ...s, [field]: value } : s));
  };

  const hexToRgb = (hex: string) => {
    // Expand shorthand form (e.g. "03F") to full form (e.g. "0033FF")
    const shorthandRegex = /^#?([a-f\d])([a-f\d])([a-f\d])$/i;
    hex = hex.replace(shorthandRegex, (m, r, g, b) => r + r + g + g + b + b);

    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result ? {
      r: parseInt(result[1], 16),
      g: parseInt(result[2], 16),
      b: parseInt(result[3], 16)
    } : { r: 0, g: 0, b: 0 };
  };

  const generateShadowString = () => {
    if (shadows.length === 0) return 'none';
    return shadows.map(s => {
      const { r, g, b } = hexToRgb(s.color);
      return `${s.inset ? 'inset ' : ''}${s.x}px ${s.y}px ${s.blur}px ${s.spread}px rgba(${r}, ${g}, ${b}, ${s.opacity})`;
    }).join(',\n    ');
  };

  const generateCSS = () => {
    return `.box {\n  width: 200px;\n  height: 200px;\n  background: white;\n  border-radius: 12px;\n  box-shadow: ${generateShadowString()};\n}`;
  };

  const generateHTML = () => {
    return `<div class="box">Shadow Box</div>`;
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
      <div className="w-full lg:w-96 bg-white border-r border-slate-200 flex flex-col shrink-0 z-10 shadow-lg lg:shadow-none h-full overflow-hidden">
        
        <div className="p-4 border-b border-slate-200 bg-slate-50 flex justify-between items-center">
           <h2 className="text-xs font-bold uppercase text-slate-500 tracking-wider flex items-center gap-2">
             <Layers size={14} /> Shadow Layers
           </h2>
           <button onClick={addShadow} className="text-xs flex items-center gap-1 text-brand-600 hover:text-brand-700 font-semibold px-2 py-1 bg-brand-50 hover:bg-brand-100 rounded transition-colors">
             <Plus size={14} /> Add Layer
           </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-thin scrollbar-thumb-slate-300 bg-slate-50/50">
          
          {shadows.length === 0 && (
             <div className="text-center py-10 text-slate-400 text-sm italic">No shadow layers defined.</div>
          )}

          {shadows.map((layer, index) => (
            <div key={layer.id} className="bg-white border border-slate-200 rounded-lg p-3 shadow-sm animate-in slide-in-from-left-2 duration-300">
              <div className="flex justify-between items-center mb-3 border-b border-slate-100 pb-2">
                <span className="text-xs font-bold text-slate-500">Layer {index + 1}</span>
                <button onClick={() => removeShadow(layer.id)} className="text-slate-300 hover:text-red-500 transition-colors">
                  <Trash2 size={14} />
                </button>
              </div>

              <div className="space-y-3">
                 {/* Offsets */}
                 <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1">
                        <label className="text-[10px] uppercase font-bold text-slate-400">X Offset: {layer.x}px</label>
                        <input 
                           type="range" min="-50" max="50" value={layer.x} 
                           onChange={(e) => updateShadow(layer.id, 'x', Number(e.target.value))} 
                           className="w-full accent-brand-600 h-1.5"
                        />
                    </div>
                    <div className="space-y-1">
                        <label className="text-[10px] uppercase font-bold text-slate-400">Y Offset: {layer.y}px</label>
                        <input 
                           type="range" min="-50" max="50" value={layer.y} 
                           onChange={(e) => updateShadow(layer.id, 'y', Number(e.target.value))} 
                           className="w-full accent-brand-600 h-1.5"
                        />
                    </div>
                 </div>

                 {/* Blur & Spread */}
                 <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1">
                        <label className="text-[10px] uppercase font-bold text-slate-400">Blur: {layer.blur}px</label>
                        <input 
                           type="range" min="0" max="100" value={layer.blur} 
                           onChange={(e) => updateShadow(layer.id, 'blur', Number(e.target.value))} 
                           className="w-full accent-brand-600 h-1.5"
                        />
                    </div>
                    <div className="space-y-1">
                        <label className="text-[10px] uppercase font-bold text-slate-400">Spread: {layer.spread}px</label>
                        <input 
                           type="range" min="-20" max="50" value={layer.spread} 
                           onChange={(e) => updateShadow(layer.id, 'spread', Number(e.target.value))} 
                           className="w-full accent-brand-600 h-1.5"
                        />
                    </div>
                 </div>

                 {/* Color & Opacity & Inset */}
                 <div className="space-y-3 pt-2 border-t border-slate-50">
                    <div className="flex gap-3">
                        {/* Color Picker */}
                        <div className="space-y-1">
                            <label className="text-[10px] uppercase font-bold text-slate-400">Color</label>
                            <div className="flex items-center gap-1">
                                <input 
                                    type="color" 
                                    value={layer.color} 
                                    onChange={(e) => updateShadow(layer.id, 'color', e.target.value)}
                                    className="h-8 w-8 p-0 border border-slate-300 rounded cursor-pointer"
                                />
                                <input 
                                    type="text" 
                                    value={layer.color} 
                                    onChange={(e) => updateShadow(layer.id, 'color', e.target.value)}
                                    className="w-20 bg-slate-50 border border-slate-300 rounded text-xs py-1.5 px-2 font-mono"
                                />
                            </div>
                        </div>

                        {/* Opacity Slider */}
                        <div className="flex-1 space-y-1">
                            <div className="flex justify-between">
                                <label className="text-[10px] uppercase font-bold text-slate-400">Opacity</label>
                                <span className="text-[10px] font-mono text-slate-400">{Math.round(layer.opacity * 100)}%</span>
                            </div>
                            <input 
                                type="range" 
                                min="0" 
                                max="1" 
                                step="0.01" 
                                value={layer.opacity} 
                                onChange={(e) => updateShadow(layer.id, 'opacity', Number(e.target.value))} 
                                className="w-full accent-brand-600 h-1.5 mt-2"
                            />
                        </div>
                    </div>

                    <div className="flex items-center">
                        <label className="flex items-center gap-2 text-xs font-semibold text-slate-600 cursor-pointer select-none">
                            <input 
                              type="checkbox" 
                              checked={layer.inset} 
                              onChange={(e) => updateShadow(layer.id, 'inset', e.target.checked)}
                              className="accent-brand-600 rounded"
                            />
                            Inset Shadow
                        </label>
                    </div>
                 </div>
              </div>
            </div>
          ))}
        </div>

        <div className="p-4 border-t border-slate-200 bg-slate-50 flex justify-between">
           <button onClick={() => setShadows(DEFAULT_SHADOWS)} className="text-xs font-semibold text-slate-500 hover:text-slate-800 flex items-center gap-1.5 transition-colors">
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

        <div className="flex-1 bg-slate-50 rounded-xl border border-slate-200 shadow-inner overflow-hidden relative flex flex-col items-center justify-center p-10">
            {/* The Box */}
            <div 
                className="w-48 h-48 bg-white rounded-xl flex items-center justify-center transition-all duration-300"
                style={{
                    boxShadow: generateShadowString().replace(/\n/g, '')
                }}
            >
                <span className="text-slate-300 font-bold text-lg select-none">Shadow Box</span>
            </div>
        </div>
      </div>
    </div>
  );
};

export default BoxShadowBuilder;