import React, { useState } from 'react';
import { RotateCcw, Code, Copy, Check, MousePointer2, Layers, Palette, ToggleLeft, ToggleRight } from 'lucide-react';

interface SharedConfig {
  fontFamily: string;
  fontSize: number;
  fontSizeUnit: string;
  fontWeight: string;
  lineHeight: number;
  letterSpacing: number;
  textAlign: string;
  textTransform: string;
  fontStyle: string;
}

interface VisualState {
  colorType: 'solid' | 'gradient';
  color: string; // Hex for solid
  opacity: number; // 0-1
  gradientStart: string;
  gradientEnd: string;
  gradientAngle: number;
  textDecoration: string;
}

const DEFAULT_SHARED: SharedConfig = {
  fontFamily: 'Inter, sans-serif',
  fontSize: 20,
  fontSizeUnit: 'px',
  fontWeight: '700',
  lineHeight: 1.2,
  letterSpacing: -0.5,
  textAlign: 'center',
  textTransform: 'none',
  fontStyle: 'normal'
};

const DEFAULT_BASE_VISUAL: VisualState = {
  colorType: 'solid',
  color: '#334155',
  opacity: 1,
  gradientStart: '#3b82f6',
  gradientEnd: '#8b5cf6',
  gradientAngle: 135,
  textDecoration: 'none'
};

const DEFAULT_HOVER_VISUAL: VisualState = {
  colorType: 'gradient',
  color: '#0f172a',
  opacity: 1,
  gradientStart: '#6366f1',
  gradientEnd: '#ec4899',
  gradientAngle: 135,
  textDecoration: 'none'
};

const FONT_FAMILIES = [
  { label: 'Sans Serif (Inter)', value: 'Inter, sans-serif' },
  { label: 'Serif (Georgia)', value: 'Georgia, serif' },
  { label: 'Monospace (Fira Code)', value: '"Fira Code", monospace' },
  { label: 'System UI', value: 'system-ui, sans-serif' },
  { label: 'Cursive', value: 'cursive' }
];

const TypographyBuilder: React.FC = () => {
  const [shared, setShared] = useState<SharedConfig>(DEFAULT_SHARED);
  const [baseVisual, setBaseVisual] = useState<VisualState>(DEFAULT_BASE_VISUAL);
  const [hoverVisual, setHoverVisual] = useState<VisualState>(DEFAULT_HOVER_VISUAL);
  
  const [activeState, setActiveState] = useState<'base' | 'hover'>('base');
  const [showMarkup, setShowMarkup] = useState(false);
  const [copiedCSS, setCopiedCSS] = useState(false);
  const [copiedHTML, setCopiedHTML] = useState(false);
  
  // Hover simulation states
  const [isMouseHover, setIsMouseHover] = useState(false);
  const [forceHover, setForceHover] = useState(false);
  
  const isEffectiveHover = forceHover || isMouseHover;

  const activeVisual = activeState === 'base' ? baseVisual : hoverVisual;
  const setActiveVisual = activeState === 'base' ? setBaseVisual : setHoverVisual;

  const handleSharedChange = (key: keyof SharedConfig, value: string | number) => {
    setShared(prev => ({ ...prev, [key]: value }));
  };

  const handleVisualChange = (key: keyof VisualState, value: any) => {
    setActiveVisual(prev => ({ ...prev, [key]: value }));
  };

  const reset = () => {
    setShared(DEFAULT_SHARED);
    setBaseVisual(DEFAULT_BASE_VISUAL);
    setHoverVisual(DEFAULT_HOVER_VISUAL);
    setActiveState('base');
    setForceHover(false);
  };

  const hexToRgb = (hex: string) => {
    const shorthandRegex = /^#?([a-f\d])([a-f\d])([a-f\d])$/i;
    hex = hex.replace(shorthandRegex, (m, r, g, b) => r + r + g + g + b + b);
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result ? {
      r: parseInt(result[1], 16),
      g: parseInt(result[2], 16),
      b: parseInt(result[3], 16)
    } : { r: 0, g: 0, b: 0 };
  };

  const getVisualCSS = (state: VisualState) => {
    let css = '';
    
    if (state.textDecoration !== 'none') css += `\n  text-decoration: ${state.textDecoration};`;

    if (state.colorType === 'solid') {
      const { r, g, b } = hexToRgb(state.color);
      const colorVal = state.opacity === 1 ? state.color : `rgba(${r}, ${g}, ${b}, ${state.opacity})`;
      css += `\n  color: ${colorVal};`;
      // Reset gradient props to ensure solid color works if previous state was gradient
      css += `\n  background-image: none;`;
      css += `\n  -webkit-background-clip: border-box;`;
      css += `\n  background-clip: border-box;`;
      css += `\n  -webkit-text-fill-color: initial;`;
    } else {
      // Use background-image instead of background shorthand to avoid resetting background-clip in some contexts
      css += `\n  background-image: linear-gradient(${state.gradientAngle}deg, ${state.gradientStart}, ${state.gradientEnd});`;
      css += `\n  -webkit-background-clip: text;`;
      css += `\n  background-clip: text;`;
      css += `\n  color: transparent;`;
      css += `\n  -webkit-text-fill-color: transparent;`;
    }
    return css;
  };

  const generateCSS = () => {
    let css = `.text-element {\n  /* Layout & Font */\n  font-family: ${shared.fontFamily};`;
    css += `\n  font-size: ${shared.fontSize}${shared.fontSizeUnit};`;
    css += `\n  font-weight: ${shared.fontWeight};`;
    css += `\n  line-height: ${shared.lineHeight};`;
    if (shared.letterSpacing !== 0) css += `\n  letter-spacing: ${shared.letterSpacing}px;`;
    if (shared.textAlign !== 'left') css += `\n  text-align: ${shared.textAlign};`;
    if (shared.textTransform !== 'none') css += `\n  text-transform: ${shared.textTransform};`;
    if (shared.fontStyle !== 'normal') css += `\n  font-style: ${shared.fontStyle};`;
    
    css += `\n\n  /* Base State */`;
    css += `\n  transition: all 0.3s ease;`; // Smooth transition for supported props
    css += getVisualCSS(baseVisual);
    css += `\n}\n\n`;

    css += `.text-element:hover {`;
    css += getVisualCSS(hoverVisual);
    css += `\n}`;

    return css;
  };

  const generateHTML = () => {
    return `<div class="text-element">
  <h1>Typography Matters</h1>
  <p>The quick brown fox jumps over the lazy dog. Typography is the art and technique of arranging type to make written language legible, readable, and appealing when displayed.</p>
  <p>Distinctive features of the letters in a typeface include the presence or absence of serifs, the weight and balance of the letters, and the distinct shapes of characters.</p>
  <!-- More paragraphs... -->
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

  // Helper to get React style object for preview
  const getPreviewStyle = (): React.CSSProperties => {
    const visual = isEffectiveHover ? hoverVisual : baseVisual;
    const style: any = {
      fontFamily: shared.fontFamily,
      fontSize: `${shared.fontSize}${shared.fontSizeUnit}`,
      fontWeight: shared.fontWeight,
      lineHeight: shared.lineHeight,
      letterSpacing: `${shared.letterSpacing}px`,
      textAlign: shared.textAlign as any,
      textTransform: shared.textTransform as any,
      fontStyle: shared.fontStyle,
      textDecoration: visual.textDecoration,
      transition: 'all 0.3s ease',
    };

    if (visual.colorType === 'solid') {
      const { r, g, b } = hexToRgb(visual.color);
      style.color = visual.opacity === 1 ? visual.color : `rgba(${r}, ${g}, ${b}, ${visual.opacity})`;
      style.backgroundImage = 'none';
      style.WebkitBackgroundClip = 'border-box';
      style.backgroundClip = 'border-box';
      style.WebkitTextFillColor = 'initial';
    } else {
      style.backgroundImage = `linear-gradient(${visual.gradientAngle}deg, ${visual.gradientStart}, ${visual.gradientEnd})`;
      style.WebkitBackgroundClip = 'text';
      style.backgroundClip = 'text';
      style.color = 'transparent';
      style.WebkitTextFillColor = 'transparent';
    }

    return style;
  };

  return (
    <div className="flex flex-col lg:flex-row h-full bg-slate-50 text-slate-800 font-sans">
      
      {/* Sidebar - Fixed Height */}
      <div className="w-full lg:w-80 bg-white border-r border-slate-200 flex flex-col shrink-0 z-10 shadow-lg lg:shadow-none h-full overflow-hidden">
        <div className="p-4 border-b border-slate-200 bg-slate-50">
           <h2 className="text-xs font-bold uppercase text-slate-500 tracking-wider">Typography Settings</h2>
        </div>
        
        <div className="flex-1 overflow-y-auto p-5 space-y-6 scrollbar-thin scrollbar-thumb-slate-300">
          
          {/* Shared Config Section */}
          <div className="space-y-4 pb-4 border-b border-slate-100">
             <div className="space-y-1.5">
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide">Font Family</label>
                <select
                  value={shared.fontFamily}
                  onChange={(e) => handleSharedChange('fontFamily', e.target.value)}
                  className="w-full bg-slate-50 border border-slate-300 text-slate-700 py-2 px-3 rounded text-sm font-mono"
                >
                  {FONT_FAMILIES.map(f => <option key={f.value} value={f.value}>{f.label}</option>)}
                </select>
             </div>

             <div className="grid grid-cols-2 gap-3">
                 <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide">Font Size</label>
                    <div className="flex">
                      <input
                        type="number"
                        value={shared.fontSize}
                        onChange={(e) => handleSharedChange('fontSize', Number(e.target.value))}
                        className="w-full bg-slate-50 border border-r-0 border-slate-300 rounded-l text-sm py-2 px-3 font-mono"
                      />
                      <select 
                        value={shared.fontSizeUnit}
                        onChange={(e) => handleSharedChange('fontSizeUnit', e.target.value)}
                        className="bg-slate-100 border border-slate-300 rounded-r text-xs px-2 font-mono text-slate-600"
                      >
                        <option value="px">px</option>
                        <option value="rem">rem</option>
                        <option value="em">em</option>
                      </select>
                    </div>
                 </div>
                 <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide">Weight</label>
                    <select
                      value={shared.fontWeight}
                      onChange={(e) => handleSharedChange('fontWeight', e.target.value)}
                      className="w-full bg-slate-50 border border-slate-300 text-slate-700 py-2 px-3 rounded text-sm font-mono"
                    >
                      {[100, 200, 300, 400, 500, 600, 700, 800, 900].map(w => (
                        <option key={w} value={String(w)}>{w} {w === 400 ? '(Normal)' : w === 700 ? '(Bold)' : ''}</option>
                      ))}
                    </select>
                 </div>
             </div>

             <div className="grid grid-cols-2 gap-3">
                 <div className="space-y-1.5">
                   <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide">Line Height</label>
                   <input
                     type="number"
                     step="0.1"
                     value={shared.lineHeight}
                     onChange={(e) => handleSharedChange('lineHeight', Number(e.target.value))}
                     className="w-full bg-slate-50 border border-slate-300 text-slate-700 py-2 px-3 rounded text-sm font-mono"
                   />
                 </div>
                 <div className="space-y-1.5">
                   <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide">Spacing (px)</label>
                   <input
                     type="number"
                     step="0.5"
                     value={shared.letterSpacing}
                     onChange={(e) => handleSharedChange('letterSpacing', Number(e.target.value))}
                     className="w-full bg-slate-50 border border-slate-300 text-slate-700 py-2 px-3 rounded text-sm font-mono"
                   />
                 </div>
             </div>
             
             <div className="flex gap-2">
                <div className="flex-1 space-y-1.5">
                   <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide">Transform</label>
                   <select
                      value={shared.textTransform}
                      onChange={(e) => handleSharedChange('textTransform', e.target.value)}
                      className="w-full bg-slate-50 border border-slate-300 text-slate-700 py-2 px-2 rounded text-xs"
                    >
                      <option value="none">None</option>
                      <option value="uppercase">Upper</option>
                      <option value="lowercase">Lower</option>
                      <option value="capitalize">Capital</option>
                   </select>
                </div>
                <div className="flex-1 space-y-1.5">
                   <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide">Style</label>
                   <select
                      value={shared.fontStyle}
                      onChange={(e) => handleSharedChange('fontStyle', e.target.value)}
                      className="w-full bg-slate-50 border border-slate-300 text-slate-700 py-2 px-2 rounded text-xs"
                    >
                      <option value="normal">Normal</option>
                      <option value="italic">Italic</option>
                   </select>
                </div>
             </div>

             <div className="space-y-1.5">
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide">Align</label>
                <div className="flex border border-slate-300 rounded overflow-hidden">
                   {['left', 'center', 'right', 'justify'].map(align => (
                     <button
                       key={align}
                       onClick={() => handleSharedChange('textAlign', align)}
                       className={`flex-1 py-1.5 text-[10px] font-bold uppercase transition-colors ${shared.textAlign === align ? 'bg-slate-200 text-slate-800' : 'bg-white text-slate-500 hover:bg-slate-50'}`}
                     >
                       {align}
                     </button>
                   ))}
                </div>
             </div>
          </div>

          {/* State & Color Section */}
          <div className="space-y-4">
            <h3 className="text-[10px] font-black text-slate-400 uppercase">Appearance & State</h3>
            
            {/* State Toggle for EDITING */}
            <div className="flex bg-slate-100 p-1 rounded-lg">
               <button 
                  onClick={() => setActiveState('base')}
                  className={`flex-1 py-1.5 text-xs font-bold rounded-md transition-all flex items-center justify-center gap-2 ${activeState === 'base' ? 'bg-white text-brand-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
               >
                  <Layers size={12} /> Base
               </button>
               <button 
                  onClick={() => setActiveState('hover')}
                  className={`flex-1 py-1.5 text-xs font-bold rounded-md transition-all flex items-center justify-center gap-2 ${activeState === 'hover' ? 'bg-white text-brand-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
               >
                  <MousePointer2 size={12} /> Hover
               </button>
            </div>
            
            <div className="bg-brand-50/50 border border-brand-100 rounded p-3 text-xs text-brand-800">
               {activeState === 'base' ? 'Editing default appearance.' : 'Editing mouse-over appearance.'}
            </div>

            {/* Visual Controls */}
            <div className="space-y-4 animate-in fade-in duration-300" key={activeState}>
               
               {/* Color Type Toggle */}
               <div className="space-y-2">
                 <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide">Color Type</label>
                 <div className="flex border border-slate-300 rounded overflow-hidden">
                    <button onClick={() => handleVisualChange('colorType', 'solid')} className={`flex-1 py-1.5 text-xs font-bold flex items-center justify-center gap-1 ${activeVisual.colorType === 'solid' ? 'bg-slate-700 text-white' : 'bg-white text-slate-600 hover:bg-slate-50'}`}>Solid</button>
                    <button onClick={() => handleVisualChange('colorType', 'gradient')} className={`flex-1 py-1.5 text-xs font-bold flex items-center justify-center gap-1 ${activeVisual.colorType === 'gradient' ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white' : 'bg-white text-slate-600 hover:bg-slate-50'}`}>Gradient</button>
                 </div>
               </div>

               {/* SOLID COLOR CONTROLS */}
               {activeVisual.colorType === 'solid' && (
                  <div className="space-y-3 pt-1">
                      <div className="flex gap-3">
                        <div className="space-y-1">
                            <label className="text-[10px] uppercase font-bold text-slate-400">Color</label>
                            <div className="flex items-center gap-1">
                                <input 
                                    type="color" 
                                    value={activeVisual.color} 
                                    onChange={(e) => handleVisualChange('color', e.target.value)}
                                    className="h-9 w-9 p-0 border border-slate-300 rounded cursor-pointer"
                                />
                            </div>
                        </div>
                        <div className="flex-1 space-y-1">
                            <div className="flex justify-between">
                                <label className="text-[10px] uppercase font-bold text-slate-400">Opacity</label>
                                <span className="text-[10px] font-mono text-slate-400">{Math.round(activeVisual.opacity * 100)}%</span>
                            </div>
                            <input 
                                type="range" min="0" max="1" step="0.01" 
                                value={activeVisual.opacity} 
                                onChange={(e) => handleVisualChange('opacity', Number(e.target.value))} 
                                className="w-full accent-brand-600 h-1.5 mt-2"
                            />
                        </div>
                      </div>
                  </div>
               )}

               {/* GRADIENT CONTROLS */}
               {activeVisual.colorType === 'gradient' && (
                   <div className="space-y-3 pt-1">
                      <div className="grid grid-cols-2 gap-3">
                          <div className="space-y-1">
                             <label className="text-[10px] uppercase font-bold text-slate-400">Start Color</label>
                             <div className="flex items-center gap-2">
                                <input type="color" value={activeVisual.gradientStart} onChange={(e) => handleVisualChange('gradientStart', e.target.value)} className="h-8 w-8 p-0 border border-slate-300 rounded cursor-pointer" />
                                <span className="text-[10px] font-mono text-slate-500">{activeVisual.gradientStart}</span>
                             </div>
                          </div>
                          <div className="space-y-1">
                             <label className="text-[10px] uppercase font-bold text-slate-400">End Color</label>
                             <div className="flex items-center gap-2">
                                <input type="color" value={activeVisual.gradientEnd} onChange={(e) => handleVisualChange('gradientEnd', e.target.value)} className="h-8 w-8 p-0 border border-slate-300 rounded cursor-pointer" />
                                <span className="text-[10px] font-mono text-slate-500">{activeVisual.gradientEnd}</span>
                             </div>
                          </div>
                      </div>
                      <div className="space-y-1">
                          <div className="flex justify-between">
                                <label className="text-[10px] uppercase font-bold text-slate-400">Angle</label>
                                <span className="text-[10px] font-mono text-slate-400">{activeVisual.gradientAngle}°</span>
                           </div>
                           <input 
                                type="range" min="0" max="360"
                                value={activeVisual.gradientAngle} 
                                onChange={(e) => handleVisualChange('gradientAngle', Number(e.target.value))} 
                                className="w-full accent-brand-600 h-1.5"
                           />
                      </div>
                   </div>
               )}

               <div className="space-y-1.5 pt-2 border-t border-slate-100">
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide">Decoration</label>
                  <select
                    value={activeVisual.textDecoration}
                    onChange={(e) => handleVisualChange('textDecoration', e.target.value)}
                    className="w-full bg-slate-50 border border-slate-300 text-slate-700 py-2 px-3 rounded text-sm font-mono"
                  >
                    <option value="none">None</option>
                    <option value="underline">Underline</option>
                    <option value="overline">Overline</option>
                    <option value="line-through">Line Through</option>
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

      {/* Preview Area - SCROLLABLE CONTAINER */}
      <div className="flex-1 bg-slate-100 p-4 lg:p-8 overflow-y-auto flex flex-col gap-6 relative">
        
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
                 <pre className="p-4 text-xs font-mono text-slate-600 leading-relaxed overflow-x-auto bg-slate-50/50 max-h-60 h-full">
                   {generateHTML()}
                 </pre>
               </div>
             </div>
           </div>
        )}

        {/* Preview Card - Grows with Content, No Internal Scroll */}
        <div className="w-full bg-white rounded-xl border border-slate-200 shadow-sm relative flex flex-col h-fit">
           
           <div className="flex-grow flex flex-col items-center justify-center p-8 pb-32 w-full">
               <div 
                 className="text-element max-w-2xl w-full cursor-default"
                 style={getPreviewStyle()}
                 onMouseEnter={() => setIsMouseHover(true)}
                 onMouseLeave={() => setIsMouseHover(false)}
               >
                 <h1 style={{fontSize: '2em', fontWeight: 'inherit', marginBottom: '0.5em', lineHeight: 1.2}}>
                   Typography Matters
                 </h1>
                 <p style={{ marginBottom: '1em' }}>
                   The quick brown fox jumps over the lazy dog. Typography is the art and technique of arranging type to make written language legible, readable, and appealing when displayed.
                 </p>
                 <p style={{ marginBottom: '1em' }}>
                   Distinctive features of the letters in a typeface include the presence or absence of serifs, the weight and balance of the letters, and the distinct shapes of characters.
                 </p>
                 <p style={{ marginBottom: '1em' }}>
                    Good typography enhances the character of the site and reinforces the message. It can simulate a mood or feeling, whether it be serious, playful, or elegant.
                 </p>
                 <p style={{ marginBottom: '1em' }}>
                    Web typography requires careful attention to line length, line height (leading), and vertical rhythm to ensure a comfortable reading experience across various device sizes.
                 </p>
                 <p>
                    From heading hierarchies to body text contrast, every decision impacts how users consume content. Effective use of white space, font pairing, and responsive scaling separates good design from great design.
                 </p>
               </div>
           </div>
           
           {/* Preview State Toggle Bar - Absolute at bottom of card */}
           <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-3 bg-slate-900 text-slate-200 px-4 py-2 rounded-full shadow-xl border border-slate-700 z-10 backdrop-blur-sm bg-slate-900/90">
              <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Preview State</span>
              <div className="h-4 w-px bg-slate-700"></div>
              
              <label className="flex items-center gap-2 cursor-pointer group">
                  <div className="relative">
                     <input 
                        type="checkbox" 
                        checked={forceHover}
                        onChange={(e) => setForceHover(e.target.checked)}
                        className="sr-only peer"
                     />
                     <div className={`w-9 h-5 rounded-full transition-colors duration-200 ease-in-out ${forceHover ? 'bg-brand-500' : 'bg-slate-600'}`}></div>
                     <div className={`absolute left-1 top-1 bg-white w-3 h-3 rounded-full shadow transition-transform duration-200 ease-in-out ${forceHover ? 'translate-x-4' : 'translate-x-0'}`}></div>
                  </div>
                  <span className={`text-xs font-medium transition-colors ${forceHover ? 'text-white' : 'text-slate-400 group-hover:text-slate-300'}`}>
                    Force Hover
                  </span>
              </label>

              <div className="h-4 w-px bg-slate-700"></div>
              
              <span className="text-xs text-slate-500 flex items-center gap-1.5">
                 {isEffectiveHover ? (
                    <span className="text-brand-400 flex items-center gap-1"><Check size={10} /> Active</span>
                 ) : (
                    <span>Normal</span>
                 )}
              </span>
           </div>

        </div>
      </div>
    </div>
  );
};

export default TypographyBuilder;