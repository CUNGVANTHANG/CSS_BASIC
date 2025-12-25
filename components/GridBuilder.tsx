import React, { useState } from 'react';
import { Plus, Trash2, Code, RotateCcw, Copy, Check, MousePointerClick } from 'lucide-react';

// --- Types & Defaults ---

interface GridContainerConfig {
  display: string;
  gridTemplateColumns: string;
  gridTemplateRows: string;
  gap: string;
  justifyItems: string;
  alignItems: string;
  justifyContent: string;
  alignContent: string;
}

interface GridItemConfig {
  id: number;
  gridColumn: string;
  gridRow: string;
  justifySelf: string;
  alignSelf: string;
}

const DEFAULT_CONTAINER_CONFIG: GridContainerConfig = {
  display: 'grid',
  gridTemplateColumns: 'repeat(3, 1fr)',
  gridTemplateRows: 'auto',
  gap: '10px',
  justifyItems: 'stretch',
  alignItems: 'stretch',
  justifyContent: 'start',
  alignContent: 'start',
};

const DEFAULT_ITEM_CONFIG: Omit<GridItemConfig, 'id'> = {
  gridColumn: 'auto',
  gridRow: 'auto',
  justifySelf: 'auto',
  alignSelf: 'auto',
};

const ALIGN_OPTIONS = ['stretch', 'start', 'end', 'center', 'baseline'];
const CONTENT_OPTIONS = ['start', 'end', 'center', 'stretch', 'space-around', 'space-between', 'space-evenly'];

// --- Component ---

const GridBuilder: React.FC = () => {
  // State
  const [containerConfig, setContainerConfig] = useState<GridContainerConfig>(DEFAULT_CONTAINER_CONFIG);
  const [items, setItems] = useState<GridItemConfig[]>([
    { id: 0, ...DEFAULT_ITEM_CONFIG },
    { id: 1, ...DEFAULT_ITEM_CONFIG },
    { id: 2, ...DEFAULT_ITEM_CONFIG },
    { id: 3, ...DEFAULT_ITEM_CONFIG },
    { id: 4, ...DEFAULT_ITEM_CONFIG },
    { id: 5, ...DEFAULT_ITEM_CONFIG },
  ]);
  const [selectedItemId, setSelectedItemId] = useState<number | null>(null);
  const [activeTab, setActiveTab] = useState<'container' | 'items'>('container');
  const [showMarkup, setShowMarkup] = useState(false);
  const [copiedCSS, setCopiedCSS] = useState(false);
  const [copiedHTML, setCopiedHTML] = useState(false);

  // --- Handlers ---

  const handleContainerChange = (key: keyof GridContainerConfig, value: string) => {
    setContainerConfig(prev => ({ ...prev, [key]: value }));
  };

  const handleItemChange = (id: number, key: keyof GridItemConfig, value: string) => {
    setItems(prev => prev.map(item => 
      item.id === id ? { ...item, [key]: value } : item
    ));
  };

  const addItem = () => {
    const newId = items.length > 0 ? Math.max(...items.map(i => i.id)) + 1 : 0;
    setItems([...items, { id: newId, ...DEFAULT_ITEM_CONFIG }]);
    setSelectedItemId(newId);
    setActiveTab('items');
  };

  const removeItem = (e: React.MouseEvent, idToRemove: number) => {
    e.stopPropagation();
    setItems(items.filter(item => item.id !== idToRemove));
    if (selectedItemId === idToRemove) {
      setSelectedItemId(null);
    }
  };

  const reset = () => {
    setContainerConfig(DEFAULT_CONTAINER_CONFIG);
    setItems(Array.from({ length: 6 }, (_, i) => ({ id: i, ...DEFAULT_ITEM_CONFIG })));
    setSelectedItemId(null);
  };

  // --- Code Generation ---

  const generateCSS = () => {
    let containerCSS = `.container {\n  display: ${containerConfig.display};`;
    containerCSS += `\n  grid-template-columns: ${containerConfig.gridTemplateColumns};`;
    containerCSS += `\n  grid-template-rows: ${containerConfig.gridTemplateRows};`;
    containerCSS += `\n  gap: ${containerConfig.gap};`;
    
    if (containerConfig.justifyItems !== 'stretch') containerCSS += `\n  justify-items: ${containerConfig.justifyItems};`;
    if (containerConfig.alignItems !== 'stretch') containerCSS += `\n  align-items: ${containerConfig.alignItems};`;
    if (containerConfig.justifyContent !== 'start') containerCSS += `\n  justify-content: ${containerConfig.justifyContent};`;
    if (containerConfig.alignContent !== 'start') containerCSS += `\n  align-content: ${containerConfig.alignContent};`;
    
    containerCSS += `\n}`;

    const itemsCSS = items.map(item => {
      let css = '';
      if (item.gridColumn !== 'auto') css += `\n  grid-column: ${item.gridColumn};`;
      if (item.gridRow !== 'auto') css += `\n  grid-row: ${item.gridRow};`;
      if (item.justifySelf !== 'auto') css += `\n  justify-self: ${item.justifySelf};`;
      if (item.alignSelf !== 'auto') css += `\n  align-self: ${item.alignSelf};`;
      
      if (css) return `\n\n.item-${item.id} {${css}\n}`;
      return '';
    }).join('');

    return containerCSS + itemsCSS;
  };

  const generateHTML = () => {
    const itemsHTML = items.map(item => `  <div class="item-${item.id}">${item.id}</div>`).join('\n');
    return `<div class="container">\n${itemsHTML}\n</div>`;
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

  const selectedItem = items.find(i => i.id === selectedItemId);

  return (
    <div className="flex flex-col lg:flex-row h-full bg-slate-50 text-slate-800 font-sans">
      
      {/* --- Sidebar --- */}
      <div className="w-full lg:w-80 bg-white border-r border-slate-200 flex flex-col shrink-0 z-10 shadow-lg lg:shadow-none">
        
        {/* Tabs */}
        <div className="flex border-b border-slate-200">
          <button onClick={() => setActiveTab('container')} className={`flex-1 py-3 text-xs font-bold uppercase tracking-wider transition-colors ${activeTab === 'container' ? 'text-brand-600 border-b-2 border-brand-600 bg-brand-50' : 'text-slate-500 hover:text-slate-700 hover:bg-slate-50'}`}>Container</button>
          <button onClick={() => setActiveTab('items')} className={`flex-1 py-3 text-xs font-bold uppercase tracking-wider transition-colors ${activeTab === 'items' ? 'text-brand-600 border-b-2 border-brand-600 bg-brand-50' : 'text-slate-500 hover:text-slate-700 hover:bg-slate-50'}`}>Items</button>
        </div>

        {/* Tab Content */}
        <div className="flex-1 overflow-y-auto p-5 scrollbar-thin scrollbar-thumb-slate-300">
          
          {activeTab === 'container' && (
            <div className="space-y-6 animate-in fade-in duration-300">
              <div className="bg-purple-50 p-3 rounded-md text-xs text-purple-700 border border-purple-100">
                Edit properties of the <strong>grid container</strong> here.
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide">display</label>
                <div className="relative">
                  <select
                    value={containerConfig.display}
                    onChange={(e) => handleContainerChange('display', e.target.value)}
                    className="w-full appearance-none bg-slate-50 border border-slate-300 text-slate-700 py-2 px-3 rounded text-sm focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 transition-all font-mono"
                  >
                    <option value="grid">grid</option>
                    <option value="inline-grid">inline-grid</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide">grid-template-columns</label>
                <input 
                  type="text" 
                  value={containerConfig.gridTemplateColumns}
                  onChange={(e) => handleContainerChange('gridTemplateColumns', e.target.value)}
                  placeholder="e.g. 1fr 1fr 1fr"
                  className="w-full bg-slate-50 border border-slate-300 text-slate-700 py-2 px-3 rounded text-sm focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 transition-all font-mono"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide">grid-template-rows</label>
                <input 
                  type="text" 
                  value={containerConfig.gridTemplateRows}
                  onChange={(e) => handleContainerChange('gridTemplateRows', e.target.value)}
                  placeholder="e.g. auto"
                  className="w-full bg-slate-50 border border-slate-300 text-slate-700 py-2 px-3 rounded text-sm focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 transition-all font-mono"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide">gap</label>
                <input 
                  type="text" 
                  value={containerConfig.gap}
                  onChange={(e) => handleContainerChange('gap', e.target.value)}
                  className="w-full bg-slate-50 border border-slate-300 text-slate-700 py-2 px-3 rounded text-sm focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 transition-all font-mono"
                />
              </div>

               <div className="pt-4 border-t border-slate-200">
                  <h4 className="text-[10px] font-black text-slate-400 uppercase mb-3">Alignment</h4>
                  
                  <div className="grid grid-cols-2 gap-3">
                     <div className="space-y-1.5">
                        <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide">justify-items</label>
                        <select value={containerConfig.justifyItems} onChange={(e) => handleContainerChange('justifyItems', e.target.value)} className="w-full bg-slate-50 border border-slate-300 text-slate-700 py-2 px-2 rounded text-sm font-mono">
                           {ALIGN_OPTIONS.map(o => <option key={o} value={o}>{o}</option>)}
                        </select>
                     </div>
                     <div className="space-y-1.5">
                        <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide">align-items</label>
                         <select value={containerConfig.alignItems} onChange={(e) => handleContainerChange('alignItems', e.target.value)} className="w-full bg-slate-50 border border-slate-300 text-slate-700 py-2 px-2 rounded text-sm font-mono">
                           {ALIGN_OPTIONS.map(o => <option key={o} value={o}>{o}</option>)}
                        </select>
                     </div>
                     <div className="space-y-1.5">
                        <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide">justify-content</label>
                        <select value={containerConfig.justifyContent} onChange={(e) => handleContainerChange('justifyContent', e.target.value)} className="w-full bg-slate-50 border border-slate-300 text-slate-700 py-2 px-2 rounded text-sm font-mono">
                           {CONTENT_OPTIONS.map(o => <option key={o} value={o}>{o}</option>)}
                        </select>
                     </div>
                     <div className="space-y-1.5">
                        <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide">align-content</label>
                        <select value={containerConfig.alignContent} onChange={(e) => handleContainerChange('alignContent', e.target.value)} className="w-full bg-slate-50 border border-slate-300 text-slate-700 py-2 px-2 rounded text-sm font-mono">
                           {CONTENT_OPTIONS.map(o => <option key={o} value={o}>{o}</option>)}
                        </select>
                     </div>
                  </div>
               </div>
            </div>
          )}

          {activeTab === 'items' && (
            <div className="space-y-6 animate-in fade-in duration-300">
              <div className="flex flex-wrap gap-2 mb-6">
                {items.map((item) => (
                  <div 
                    key={item.id}
                    onClick={() => setSelectedItemId(item.id)}
                    className={`
                      cursor-pointer flex items-center gap-2 px-3 py-2 rounded-md border text-sm transition-all
                      ${selectedItemId === item.id 
                        ? 'border-brand-500 bg-brand-50 text-brand-700 font-semibold shadow-sm' 
                        : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300'
                      }
                    `}
                  >
                    <span>Item {item.id}</span>
                    <button 
                      onClick={(e) => removeItem(e, item.id)}
                      className={`p-0.5 rounded-full transition-colors ${selectedItemId === item.id ? 'hover:bg-brand-200 text-brand-400' : 'hover:bg-slate-100 text-slate-400'}`}
                    >
                      <Trash2 size={12} />
                    </button>
                  </div>
                ))}
                <button
                  onClick={addItem}
                  className="px-3 py-2 rounded-md border border-dashed border-slate-300 text-slate-400 hover:text-brand-600 hover:border-brand-400 hover:bg-brand-50 transition-all text-sm flex items-center gap-1"
                >
                  <Plus size={14} /> Add
                </button>
              </div>

              {selectedItem ? (
                <div className="space-y-5 border-t border-slate-100 pt-6">
                  <div className="bg-brand-50/50 p-3 rounded text-xs text-brand-800 border border-brand-100">
                    Editing <strong>Item {selectedItem.id}</strong>.
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide">grid-column</label>
                    <input 
                      type="text"
                      value={selectedItem.gridColumn}
                      onChange={(e) => handleItemChange(selectedItem.id, 'gridColumn', e.target.value)}
                      placeholder="e.g. span 2 or 1 / 3"
                      className="w-full bg-white border border-slate-300 text-slate-700 py-2 px-3 rounded text-sm focus:border-brand-500 focus:ring-1 focus:ring-brand-500 font-mono"
                    />
                  </div>
                  
                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide">grid-row</label>
                    <input 
                      type="text"
                      value={selectedItem.gridRow}
                      onChange={(e) => handleItemChange(selectedItem.id, 'gridRow', e.target.value)}
                      placeholder="e.g. 1 / 2"
                      className="w-full bg-white border border-slate-300 text-slate-700 py-2 px-3 rounded text-sm focus:border-brand-500 focus:ring-1 focus:ring-brand-500 font-mono"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1.5">
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide">justify-self</label>
                      <select
                        value={selectedItem.justifySelf}
                        onChange={(e) => handleItemChange(selectedItem.id, 'justifySelf', e.target.value)}
                        className="w-full bg-white border border-slate-300 text-slate-700 py-2 px-2 rounded text-sm font-mono"
                      >
                         <option value="auto">auto</option>
                         {ALIGN_OPTIONS.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                      </select>
                    </div>
                    <div className="space-y-1.5">
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide">align-self</label>
                      <select
                        value={selectedItem.alignSelf}
                        onChange={(e) => handleItemChange(selectedItem.id, 'alignSelf', e.target.value)}
                        className="w-full bg-white border border-slate-300 text-slate-700 py-2 px-2 rounded text-sm font-mono"
                      >
                         <option value="auto">auto</option>
                         {ALIGN_OPTIONS.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                      </select>
                    </div>
                  </div>

                </div>
              ) : (
                <div className="flex flex-col items-center justify-center h-40 text-slate-400 text-center border-2 border-dashed border-slate-200 rounded-lg bg-slate-50">
                   <MousePointerClick className="mb-2 opacity-50" size={32} />
                   <p className="text-sm">Select an item to edit.</p>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="p-4 border-t border-slate-200 bg-slate-50 flex justify-between">
           <button onClick={reset} className="text-xs font-semibold text-slate-500 hover:text-slate-800 flex items-center gap-1.5 transition-colors">
             <RotateCcw size={14} /> Reset Defaults
           </button>
           <button 
             onClick={() => setShowMarkup(!showMarkup)}
             className={`text-xs font-bold flex items-center gap-1.5 px-3 py-1.5 rounded transition-colors ${showMarkup ? 'bg-brand-100 text-brand-700' : 'text-brand-600 hover:bg-brand-50'}`}
           >
             <Code size={14} /> {showMarkup ? 'Hide Markup' : 'View Markup'}
           </button>
        </div>
      </div>

      {/* --- Visual Playground Area --- */}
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

        <div className="flex-1 min-h-[400px] bg-slate-50 rounded-xl border border-slate-200 overflow-hidden flex flex-col relative shadow-inner">
          <div className="absolute top-0 left-0 bg-white px-3 py-1 text-[10px] font-bold text-slate-400 uppercase tracking-widest border-b border-r border-slate-200 rounded-br-lg z-10 shadow-sm">
            Preview
          </div>
          
          <div className="flex-1 overflow-auto p-8">
            <div 
              className="transition-all duration-300 ease-in-out min-h-full border-2 border-dashed border-slate-300 rounded-lg"
              style={{
                display: containerConfig.display as any,
                gridTemplateColumns: containerConfig.gridTemplateColumns,
                gridTemplateRows: containerConfig.gridTemplateRows,
                gap: containerConfig.gap,
                justifyItems: containerConfig.justifyItems as any,
                alignItems: containerConfig.alignItems as any,
                justifyContent: containerConfig.justifyContent as any,
                alignContent: containerConfig.alignContent as any,
              }}
            >
              {items.map((item) => (
                <div 
                  key={item.id}
                  onClick={() => {
                    setSelectedItemId(item.id);
                    setActiveTab('items');
                  }}
                  style={{
                    gridColumn: item.gridColumn,
                    gridRow: item.gridRow,
                    justifySelf: item.justifySelf as any,
                    alignSelf: item.alignSelf as any,
                  }}
                  className={`
                    p-3 rounded-lg shadow-sm border transition-all cursor-pointer relative group select-none
                    flex flex-col gap-2 min-w-[60px] min-h-[60px]
                    ${selectedItemId === item.id 
                      ? 'bg-white border-brand-500 ring-1 ring-brand-500 z-10' 
                      : 'bg-white border-slate-200 hover:border-brand-300 hover:shadow-md'
                    }
                  `}
                >
                  <div className="flex justify-between items-center pb-1">
                      <span className="text-xs font-semibold text-slate-500">Item {item.id}</span>
                      <button
                          onClick={(e) => removeItem(e, item.id)}
                          className="text-slate-300 hover:text-red-500 transition-colors p-0.5 hover:bg-slate-50 rounded"
                      >
                          <Trash2 size={10} />
                      </button>
                  </div>
                  
                  <div className="flex-1 flex flex-col justify-center items-center">
                    {(item.gridColumn !== 'auto' || item.gridRow !== 'auto' || item.justifySelf !== 'auto' || item.alignSelf !== 'auto') && (
                       <div className="text-[9px] text-slate-400 font-mono w-full truncate">
                          Customized
                       </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GridBuilder;
