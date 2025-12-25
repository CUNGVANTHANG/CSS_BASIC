import React, { useState } from 'react';
import { RotateCcw, Code, Copy, Check, Image as ImageIcon, PaintBucket, Palette } from 'lucide-react';

type BackgroundType = 'solid' | 'linear-gradient' | 'radial-gradient' | 'image';

interface BackgroundConfig {
  type: BackgroundType;
  // Solid
  color: string;
  // Gradient
  gradientColor1: string;
  gradientColor2: string;
  gradientAngle: number; // for linear
  gradientShape: 'circle' | 'ellipse'; // for radial
  // Image
  imageUrl: string;
  backgroundSize: string;
  backgroundPosition: string;
  backgroundRepeat: string;
}

const DEFAULT_CONFIG: BackgroundConfig = {
  type: 'linear-gradient',
  color: '#0ea5e9',
  gradientColor1: '#6366f1',
  gradientColor2: '#a855f7',
  gradientAngle: 135,
  gradientShape: 'circle',
  imageUrl: 'https://images.unsplash.com/photo-1579546929518-9e396f3cc809?w=800&q=80',
  backgroundSize: 'cover',
  backgroundPosition: 'center',
  backgroundRepeat: 'no-repeat',
};

const BackgroundBuilder: React.FC = () => {
  const [config, setConfig] = useState<BackgroundConfig>(DEFAULT_CONFIG);
  const [showMarkup, setShowMarkup] = useState(false);
  const [copiedCSS, setCopiedCSS] = useState(false);
  const [copiedHTML, setCopiedHTML] = useState(false);

  const handleChange = (key: keyof BackgroundConfig, value: string | number) => {
    setConfig(prev => ({ ...prev, [key]: value }));
  };

  const reset = () => setConfig(DEFAULT_CONFIG);

  const getBackgroundValue = () => {
    switch (config.type) {
      case 'solid':
        return config.color;
      case 'linear-gradient':
        return `linear-gradient(${config.gradientAngle}deg, ${config.gradientColor1}, ${config.gradientColor2})`;
      case 'radial-gradient':
        return `radial-gradient(${config.gradientShape}, ${config.gradientColor1}, ${config.gradientColor2})`;
      case 'image':
        return `url('${config.imageUrl}')`;
      default:
        return 'none';
    }
  };

  const generateCSS = () => {
    let css = `.background-element {\n  width: 100%;\n  height: 100%;`;
    
    if (config.type === 'solid') {
      css += `\n  background-color: ${config.color};`;
    } else if (config.type === 'image') {
      css += `\n  background-image: url('${config.imageUrl}');`;
      css += `\n  background-size: ${config.backgroundSize};`;
      css += `\n  background-position: ${config.backgroundPosition};`;
      css += `\n  background-repeat: ${config.backgroundRepeat};`;
    } else {
      css += `\n  background: ${getBackgroundValue()};`;
    }
    
    css += `\n}`;
    return css;
  };

  const generateHTML = () => {
    return `<div class="background-element"></div>`;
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
           <h2 className="text-xs font-bold uppercase text-slate-500 tracking-wider">Background Settings</h2>
        </div>

        {/* Type Tabs */}
        <div className="flex border-b border-slate-200">
          <button 
            onClick={() => handleChange('type', 'solid')}
            className={`flex-1 py-3 text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-1 transition-colors ${config.type === 'solid' ? 'text-brand-600 border-b-2 border-brand-600 bg-brand-50' : 'text-slate-500 hover:bg-slate-50'}`}
          >
            <PaintBucket size={14} /> Solid
          </button>
          <button 
            onClick={() => handleChange('type', 'linear-gradient')}
            className={`flex-1 py-3 text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-1 transition-colors ${config.type.includes('gradient') ? 'text-brand-600 border-b-2 border-brand-600 bg-brand-50' : 'text-slate-500 hover:bg-slate-50'}`}
          >
            <Palette size={14} /> Gradient
          </button>
          <button 
            onClick={() => handleChange('type', 'image')}
            className={`flex-1 py-3 text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-1 transition-colors ${config.type === 'image' ? 'text-brand-600 border-b-2 border-brand-600 bg-brand-50' : 'text-slate-500 hover:bg-slate-50'}`}
          >
            <ImageIcon size={14} /> Image
          </button>
        </div>
        
        <div className="flex-1 overflow-y-auto p-5 space-y-6 scrollbar-thin scrollbar-thumb-slate-300">
          
          {/* SOLID */}
          {config.type === 'solid' && (
            <div className="space-y-3 animate-in fade-in slide-in-from-left-4 duration-300">
               <div className="space-y-1.5">
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide">Background Color</label>
                <div className="flex items-center gap-2">
                  <input 
                    type="color" 
                    value={config.color}
                    onChange={(e) => handleChange('color', e.target.value)}
                    className="h-10 w-10 p-0 border-0 rounded cursor-pointer shadow-sm"
                  />
                  <input 
                      type="text" 
                      value={config.color} 
                      onChange={(e) => handleChange('color', e.target.value)}
                      className="flex-1 bg-slate-50 border border-slate-300 rounded text-sm py-2 px-3 font-mono"
                    />
                </div>
               </div>
            </div>
          )}

          {/* GRADIENT */}
          {config.type.includes('gradient') && (
            <div className="space-y-5 animate-in fade-in slide-in-from-left-4 duration-300">
               <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide">Gradient Style</label>
                  <div className="flex border border-slate-300 rounded overflow-hidden">
                    <button onClick={() => handleChange('type', 'linear-gradient')} className={`flex-1 py-2 text-xs font-medium transition-colors ${config.type === 'linear-gradient' ? 'bg-brand-100 text-brand-700' : 'bg-white hover:bg-slate-50'}`}>Linear</button>
                    <button onClick={() => handleChange('type', 'radial-gradient')} className={`flex-1 py-2 text-xs font-medium transition-colors ${config.type === 'radial-gradient' ? 'bg-brand-100 text-brand-700' : 'bg-white hover:bg-slate-50'}`}>Radial</button>
                  </div>
               </div>

               {config.type === 'linear-gradient' && (
                  <div className="space-y-1.5">
                     <div className="flex justify-between">
                       <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide">Angle (deg)</label>
                       <span className="text-xs text-slate-400 font-mono">{config.gradientAngle}°</span>
                     </div>
                     <input
                       type="range"
                       min="0"
                       max="360"
                       value={config.gradientAngle}
                       onChange={(e) => handleChange('gradientAngle', Number(e.target.value))}
                       className="w-full accent-brand-600 cursor-pointer"
                     />
                  </div>
               )}

               <div className="grid grid-cols-2 gap-3">
                 <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide">Stop 1</label>
                  <input 
                    type="color" 
                    value={config.gradientColor1}
                    onChange={(e) => handleChange('gradientColor1', e.target.value)}
                    className="h-8 w-full p-0 border-0 rounded cursor-pointer"
                  />
                 </div>
                 <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide">Stop 2</label>
                  <input 
                    type="color" 
                    value={config.gradientColor2}
                    onChange={(e) => handleChange('gradientColor2', e.target.value)}
                    className="h-8 w-full p-0 border-0 rounded cursor-pointer"
                  />
                 </div>
               </div>
            </div>
          )}

          {/* IMAGE */}
          {config.type === 'image' && (
             <div className="space-y-5 animate-in fade-in slide-in-from-left-4 duration-300">
                <div className="space-y-1.5">
                   <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide">Image URL</label>
                   <input
                     type="text"
                     value={config.imageUrl}
                     onChange={(e) => handleChange('imageUrl', e.target.value)}
                     className="w-full bg-slate-50 border border-slate-300 text-slate-700 py-2 px-3 rounded text-xs font-mono"
                   />
                   <p className="text-[10px] text-slate-400">Try pasting a URL from Unsplash.</p>
                </div>

                <div className="space-y-1.5">
                   <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide">Size</label>
                   <select value={config.backgroundSize} onChange={(e) => handleChange('backgroundSize', e.target.value)} className="w-full bg-slate-50 border border-slate-300 rounded text-sm py-2 px-3">
                      <option value="auto">Auto</option>
                      <option value="cover">Cover (Fill)</option>
                      <option value="contain">Contain (Fit)</option>
                   </select>
                </div>

                <div className="space-y-1.5">
                   <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide">Position</label>
                   <select value={config.backgroundPosition} onChange={(e) => handleChange('backgroundPosition', e.target.value)} className="w-full bg-slate-50 border border-slate-300 rounded text-sm py-2 px-3">
                      <option value="center">Center</option>
                      <option value="top">Top</option>
                      <option value="bottom">Bottom</option>
                      <option value="left">Left</option>
                      <option value="right">Right</option>
                   </select>
                </div>

                <div className="space-y-1.5">
                   <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide">Repeat</label>
                   <select value={config.backgroundRepeat} onChange={(e) => handleChange('backgroundRepeat', e.target.value)} className="w-full bg-slate-50 border border-slate-300 rounded text-sm py-2 px-3">
                      <option value="no-repeat">No Repeat</option>
                      <option value="repeat">Repeat</option>
                      <option value="repeat-x">Repeat X</option>
                      <option value="repeat-y">Repeat Y</option>
                   </select>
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

        <div className="flex-1 bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden relative flex flex-col">
            <div 
              className="flex-1 w-full h-full transition-all duration-500 ease-in-out"
              style={{
                background: config.type === 'image' || config.type === 'solid' ? undefined : getBackgroundValue(),
                backgroundColor: config.type === 'solid' ? config.color : undefined,
                backgroundImage: config.type === 'image' ? `url('${config.imageUrl}')` : undefined,
                backgroundSize: config.type === 'image' ? config.backgroundSize : undefined,
                backgroundPosition: config.type === 'image' ? config.backgroundPosition : undefined,
                backgroundRepeat: config.type === 'image' ? config.backgroundRepeat : undefined,
              }}
            >
              {/* Optional content overlay to visualize contrast */}
              <div className="w-full h-full flex items-center justify-center p-8">
                 <div className="bg-white/90 backdrop-blur-sm p-6 rounded-lg shadow-xl max-w-sm text-center">
                    <h2 className="text-xl font-bold text-slate-900 mb-2">Background Preview</h2>
                    <p className="text-slate-600 text-sm">Use the controls on the left to modify this container's background.</p>
                 </div>
              </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default BackgroundBuilder;