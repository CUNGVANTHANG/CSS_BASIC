import React, { useState } from 'react';
import { RotateCcw, Code, Copy, Check, Plus, Trash2, Box, Columns, LayoutGrid, AlertCircle } from 'lucide-react';

interface LayoutItem {
  id: number;
  display: 'block' | 'inline' | 'inline-block' | 'none';
  width: string;
  height: string;
  margin: number;
  padding: number;
  text: string;
  bgColor: string;
}

const COLORS = ['#3b82f6', '#ec4899', '#10b981', '#f59e0b', '#8b5cf6', '#ef4444'];

const DEFAULT_ITEMS: LayoutItem[] = [
  { id: 1, display: 'block', width: 'auto', height: 'auto', margin: 0, padding: 20, text: 'Block Element (div)', bgColor: '#3b82f6' },
  { id: 2, display: 'inline-block', width: 'auto', height: 'auto', margin: 0, padding: 10, text: 'Inline (span)', bgColor: '#ec4899' },
];

const BlockLayoutBuilder: React.FC = () => {
  const [items, setItems] = useState<LayoutItem[]>(DEFAULT_ITEMS);
  const [containerWidth, setContainerWidth] = useState<number>(100); // Percentage
  const [selectedItemId, setSelectedItemId] = useState<number | null>(1);
  const [showMarkup, setShowMarkup] = useState(false);
  const [copiedCSS, setCopiedCSS] = useState(false);
  const [copiedHTML, setCopiedHTML] = useState(false);

  const selectedItem = items.find(i => i.id === selectedItemId);

  const handleItemChange = (id: number, key: keyof LayoutItem, value: any) => {
    setItems(prev => prev.map(item => 
      item.id === id ? { ...item, [key]: value } : item
    ));
  };

  const addItem = () => {
    const newId = items.length > 0 ? Math.max(...items.map(i => i.id)) + 1 : 1;
    const randomColor = COLORS[newId % COLORS.length];
    const newItem: LayoutItem = {
      id: newId,
      display: 'block',
      width: 'auto',
      height: 'auto',
      margin: 0,
      padding: 15,
      text: `Item ${newId}`,
      bgColor: randomColor
    };
    setItems([...items, newItem]);
    setSelectedItemId(newId);
  };

  const removeItem = (e: React.MouseEvent, id: number) => {
    e.stopPropagation();
    setItems(items.filter(i => i.id !== id));
    if (selectedItemId === id) setSelectedItemId(null);
  };

  const reset = () => {
    setItems(DEFAULT_ITEMS);
    setContainerWidth(100);
    setSelectedItemId(1);
  };

  // --- Markup Generation ---

  const generateCSS = () => {
    let css = `.container {\n  width: ${containerWidth}%;\n}`;
    
    items.forEach(item => {
      css += `\n\n.item-${item.id} {\n  display: ${item.display};`;
      css += `\n  background-color: ${item.bgColor};`;
      css += `\n  color: white;`;
      css += `\n  padding: ${item.padding}px;`;
      css += `\n  margin: ${item.margin}px;`;
      
      if (item.display !== 'inline') {
        if (item.width !== 'auto') css += `\n  width: ${item.width};`;
        if (item.height !== 'auto') css += `\n  height: ${item.height};`;
      }
      
      css += `\n}`;
    });

    return css;
  };

  const generateHTML = () => {
    let html = `<div class="container">\n`;
    items.forEach(item => {
      const tag = item.display === 'inline' ? 'span' : 'div';
      html += `  <${tag} class="item-${item.id}">${item.text}</${tag}>\n`;
    });
    html += `</div>`;
    return html;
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
             <LayoutGrid size={14} /> Elements
           </h2>
           <button onClick={addItem} className="text-xs flex items-center gap-1 text-brand-600 hover:text-brand-700 font-semibold px-2 py-1 bg-brand-50 hover:bg-brand-100 rounded transition-colors">
             <Plus size={14} /> Add Element
           </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-6 scrollbar-thin scrollbar-thumb-slate-300">
           
           {/* Item List */}
           <div className="flex flex-wrap gap-2">
              {items.map(item => (
                <div 
                   key={item.id}
                   onClick={() => setSelectedItemId(item.id)}
                   className={`
                      cursor-pointer flex items-center gap-2 px-3 py-2 rounded-md border text-sm transition-all
                      ${selectedItemId === item.id 
                        ? 'border-brand-500 bg-brand-50 text-brand-700 font-semibold shadow-sm ring-1 ring-brand-500' 
                        : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300'
                      }
                    `}
                >
                   <div className="w-2 h-2 rounded-full" style={{ background: item.bgColor }}></div>
                   <span>Item {item.id}</span>
                   <button 
                      onClick={(e) => removeItem(e, item.id)}
                      className={`p-0.5 rounded-full transition-colors ${selectedItemId === item.id ? 'hover:bg-brand-200 text-brand-400' : 'hover:bg-slate-100 text-slate-400'}`}
                    >
                      <Trash2 size={12} />
                    </button>
                </div>
              ))}
           </div>

           {/* Selected Item Controls */}
           {selectedItem ? (
             <div className="space-y-5 animate-in fade-in slide-in-from-left-2 duration-300">
                <div className="bg-slate-50 p-3 rounded-lg border border-slate-200">
                  <div className="flex justify-between items-center mb-4">
                     <span className="text-xs font-bold uppercase text-slate-500">Display Property</span>
                     <div className="w-3 h-3 rounded-full" style={{ background: selectedItem.bgColor }}></div>
                  </div>
                  
                  <div className="grid grid-cols-3 gap-2">
                     {(['block', 'inline', 'inline-block'] as const).map(type => (
                       <button
                         key={type}
                         onClick={() => handleItemChange(selectedItem.id, 'display', type)}
                         className={`
                           flex flex-col items-center justify-center gap-1 py-3 px-1 rounded-md text-xs font-medium transition-all border
                           ${selectedItem.display === type 
                             ? 'bg-white border-brand-500 text-brand-700 shadow-sm' 
                             : 'bg-white border-slate-200 text-slate-500 hover:bg-slate-50'
                           }
                         `}
                       >
                          {type === 'block' && <Box size={16} />}
                          {type === 'inline' && <Columns size={16} />}
                          {type === 'inline-block' && <LayoutGrid size={16} />}
                          <span>{type}</span>
                       </button>
                     ))}
                  </div>

                  <div className="mt-3 text-[10px] text-slate-500 leading-relaxed bg-white p-2 rounded border border-slate-200">
                     {selectedItem.display === 'block' && "Blocks take full width available and start on a new line."}
                     {selectedItem.display === 'inline' && "Inline elements flow with text. Width, height, and top/bottom margins are ignored."}
                     {selectedItem.display === 'inline-block' && "Flows like text, but respects width, height, and margins."}
                  </div>
                </div>

                {/* Dimensions */}
                <div className="space-y-4">
                    <h3 className="text-[10px] font-black text-slate-400 uppercase">Dimensions</h3>
                    
                    {selectedItem.display === 'inline' && (
                       <div className="flex items-center gap-2 text-amber-600 bg-amber-50 p-2 rounded text-xs border border-amber-100">
                          <AlertCircle size={14} />
                          <span>Width/Height don't apply to inline elements.</span>
                       </div>
                    )}

                    <div className={`grid grid-cols-2 gap-3 ${selectedItem.display === 'inline' ? 'opacity-50 pointer-events-none' : ''}`}>
                       <div className="space-y-1.5">
                          <label className="block text-xs font-bold text-slate-600">Width</label>
                          <select 
                            value={selectedItem.width === 'auto' ? 'auto' : 'fixed'}
                            onChange={(e) => handleItemChange(selectedItem.id, 'width', e.target.value === 'auto' ? 'auto' : '100px')}
                            className="w-full bg-slate-50 border border-slate-300 rounded text-sm py-1.5 px-2 mb-2"
                          >
                             <option value="auto">Auto</option>
                             <option value="fixed">Fixed (px)</option>
                          </select>
                          {selectedItem.width !== 'auto' && (
                             <input 
                               type="text" 
                               value={selectedItem.width}
                               onChange={(e) => handleItemChange(selectedItem.id, 'width', e.target.value)}
                               className="w-full bg-white border border-slate-300 rounded text-sm py-1.5 px-2 font-mono"
                             />
                          )}
                       </div>
                       <div className="space-y-1.5">
                          <label className="block text-xs font-bold text-slate-600">Height</label>
                          <select 
                            value={selectedItem.height === 'auto' ? 'auto' : 'fixed'}
                            onChange={(e) => handleItemChange(selectedItem.id, 'height', e.target.value === 'auto' ? 'auto' : '50px')}
                            className="w-full bg-slate-50 border border-slate-300 rounded text-sm py-1.5 px-2 mb-2"
                          >
                             <option value="auto">Auto</option>
                             <option value="fixed">Fixed (px)</option>
                          </select>
                          {selectedItem.height !== 'auto' && (
                             <input 
                               type="text" 
                               value={selectedItem.height}
                               onChange={(e) => handleItemChange(selectedItem.id, 'height', e.target.value)}
                               className="w-full bg-white border border-slate-300 rounded text-sm py-1.5 px-2 font-mono"
                             />
                          )}
                       </div>
                    </div>
                </div>

                {/* Spacing */}
                <div className="space-y-4">
                    <h3 className="text-[10px] font-black text-slate-400 uppercase">Spacing</h3>
                    <div className="space-y-3">
                        <div className="space-y-1">
                            <div className="flex justify-between">
                                <label className="text-xs font-bold text-slate-600">Padding (px)</label>
                                <span className="text-xs font-mono text-slate-400">{selectedItem.padding}px</span>
                            </div>
                            <input 
                               type="range" min="0" max="50" value={selectedItem.padding}
                               onChange={(e) => handleItemChange(selectedItem.id, 'padding', Number(e.target.value))}
                               className="w-full accent-brand-600"
                            />
                        </div>
                        <div className="space-y-1">
                            <div className="flex justify-between">
                                <label className="text-xs font-bold text-slate-600">Margin (px)</label>
                                <span className="text-xs font-mono text-slate-400">{selectedItem.margin}px</span>
                            </div>
                            <input 
                               type="range" min="0" max="50" value={selectedItem.margin}
                               onChange={(e) => handleItemChange(selectedItem.id, 'margin', Number(e.target.value))}
                               className="w-full accent-brand-600"
                            />
                        </div>
                    </div>
                </div>
                
                <div className="space-y-1.5">
                   <label className="block text-xs font-bold text-slate-600">Content Text</label>
                   <input 
                     type="text" 
                     value={selectedItem.text}
                     onChange={(e) => handleItemChange(selectedItem.id, 'text', e.target.value)}
                     className="w-full bg-slate-50 border border-slate-300 rounded text-sm py-2 px-3"
                   />
                </div>

             </div>
           ) : (
             <div className="text-center py-10 text-slate-400 text-sm">Select an item above to edit its properties.</div>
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

        {/* Global Controls (Container Width) */}
        <div className="bg-white px-4 py-2 rounded-lg shadow-sm border border-slate-200 flex items-center gap-4 max-w-xl mx-auto w-full">
           <span className="text-xs font-bold text-slate-500 uppercase">Container Width</span>
           <input 
              type="range" min="20" max="100" value={containerWidth} 
              onChange={(e) => setContainerWidth(Number(e.target.value))} 
              className="flex-1 accent-brand-600"
           />
           <span className="text-xs font-mono text-slate-500 w-10 text-right">{containerWidth}%</span>
        </div>

        {/* The Actual Preview */}
        <div className="flex-1 bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden relative p-8 flex items-start justify-center overflow-y-auto">
            
            <div 
              className="transition-all duration-300 ease-in-out relative border-2 border-dashed border-slate-300"
              style={{
                width: `${containerWidth}%`,
                minHeight: '200px'
              }}
            >
              <div className="absolute top-0 right-0 bg-slate-200 text-slate-500 text-[9px] px-1.5 py-0.5 rounded-bl font-mono">Parent</div>
              
              {items.map(item => (
                 <div 
                   key={item.id}
                   onClick={() => setSelectedItemId(item.id)}
                   className={`
                      cursor-pointer transition-all duration-200 text-white font-medium text-sm flex items-center justify-center text-center shadow-sm relative group
                      ${selectedItemId === item.id ? 'ring-2 ring-slate-800 ring-offset-2 z-10' : 'hover:opacity-90'}
                   `}
                   style={{
                      display: item.display === 'inline' ? 'inline' : item.display === 'inline-block' ? 'inline-block' : 'block',
                      backgroundColor: item.bgColor,
                      width: item.display === 'inline' ? undefined : item.width,
                      height: item.display === 'inline' ? undefined : item.height,
                      padding: `${item.padding}px`,
                      margin: `${item.margin}px`,
                      // Visual helper for inline elements to show padding effect
                      boxShadow: item.display === 'inline' ? `0 0 0 1px ${item.bgColor}` : 'none'
                   }}
                 >
                    {item.text}
                    {selectedItemId === item.id && (
                       <div className="absolute -top-2 -right-2 bg-slate-800 text-white text-[8px] px-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-20 pointer-events-none">
                          {item.display}
                       </div>
                    )}
                 </div>
              ))}
            </div>
        </div>
      </div>
    </div>
  );
};

export default BlockLayoutBuilder;