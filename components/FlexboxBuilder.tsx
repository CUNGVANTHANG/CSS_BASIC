import React, { useState, useEffect } from 'react';
import { Plus, Trash2, Code, RotateCcw, Copy, Check, MousePointerClick, Maximize2 } from 'lucide-react';

// --- Types & Defaults ---

interface FlexContainerConfig {
  display: string;
  flexDirection: string;
  flexWrap: string;
  justifyContent: string;
  alignItems: string;
  alignContent: string;
  gap: string;
}

interface FlexItemConfig {
  id: number;
  order: number;
  flexGrow: number;
  flexShrink: number;
  flexBasis: string;
  alignSelf: string;
}

const DEFAULT_CONTAINER_CONFIG: FlexContainerConfig = {
  display: 'flex',
  flexDirection: 'row',
  flexWrap: 'nowrap',
  justifyContent: 'flex-start',
  alignItems: 'stretch',
  alignContent: 'normal',
  gap: '10px'
};

const DEFAULT_ITEM_CONFIG: Omit<FlexItemConfig, 'id'> = {
  order: 0,
  flexGrow: 0,
  flexShrink: 1,
  flexBasis: 'auto',
  alignSelf: 'auto'
};

const PROPERTY_OPTIONS = {
  display: ['flex', 'inline-flex'],
  flexDirection: ['row', 'row-reverse', 'column', 'column-reverse'],
  flexWrap: ['nowrap', 'wrap', 'wrap-reverse'],
  justifyContent: ['flex-start', 'flex-end', 'center', 'space-between', 'space-around', 'space-evenly'],
  alignItems: ['stretch', 'flex-start', 'flex-end', 'center', 'baseline'],
  alignContent: ['normal', 'flex-start', 'flex-end', 'center', 'space-between', 'space-around', 'stretch'],
};

const ALIGN_SELF_OPTIONS = ['auto', 'flex-start', 'flex-end', 'center', 'baseline', 'stretch'];

// --- Component ---

const FlexboxBuilder: React.FC = () => {
  // State
  const [containerConfig, setContainerConfig] = useState<FlexContainerConfig>(DEFAULT_CONTAINER_CONFIG);
  const [items, setItems] = useState<FlexItemConfig[]>([
    { id: 0, ...DEFAULT_ITEM_CONFIG },
    { id: 1, ...DEFAULT_ITEM_CONFIG },
    { id: 2, ...DEFAULT_ITEM_CONFIG },
  ]);
  const [selectedItemId, setSelectedItemId] = useState<number | null>(null);
  const [activeTab, setActiveTab] = useState<'container' | 'items'>('container');
  const [showMarkup, setShowMarkup] = useState(false);
  const [copiedCSS, setCopiedCSS] = useState(false);
  const [copiedHTML, setCopiedHTML] = useState(false);

  // --- Handlers ---

  const handleContainerChange = (key: keyof FlexContainerConfig, value: string) => {
    setContainerConfig(prev => ({ ...prev, [key]: value }));
  };

  const handleItemChange = (id: number, key: keyof FlexItemConfig, value: string | number) => {
    setItems(prev => prev.map(item => 
      item.id === id ? { ...item, [key]: value } : item
    ));
  };

  const addItem = () => {
    const newId = items.length > 0 ? Math.max(...items.map(i => i.id)) + 1 : 0;
    setItems([...items, { id: newId, ...DEFAULT_ITEM_CONFIG }]);
    // Automatically select the new item and switch tab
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
    setItems([
      { id: 0, ...DEFAULT_ITEM_CONFIG },
      { id: 1, ...DEFAULT_ITEM_CONFIG },
      { id: 2, ...DEFAULT_ITEM_CONFIG },
    ]);
    setSelectedItemId(null);
  };

  // --- Code Generation Helpers ---

  const generateCSS = () => {
    // 1. Container CSS (optimize: only show non-defaults)
    let containerCSS = `.container {\n  display: ${containerConfig.display};`;
    
    if (containerConfig.flexDirection !== 'row') containerCSS += `\n  flex-direction: ${containerConfig.flexDirection};`;
    if (containerConfig.flexWrap !== 'nowrap') containerCSS += `\n  flex-wrap: ${containerConfig.flexWrap};`;
    if (containerConfig.justifyContent !== 'flex-start') containerCSS += `\n  justify-content: ${containerConfig.justifyContent};`;
    if (containerConfig.alignItems !== 'stretch') containerCSS += `\n  align-items: ${containerConfig.alignItems};`;
    if (containerConfig.alignContent !== 'normal') containerCSS += `\n  align-content: ${containerConfig.alignContent};`;
    if (containerConfig.gap !== '0' && containerConfig.gap !== '0px') containerCSS += `\n  gap: ${containerConfig.gap};`;
    
    containerCSS += `\n}`;

    // 2. Items CSS
    const itemsCSS = items.map(item => {
      let css = '';
      if (item.order !== 0) css += `\n  order: ${item.order};`;
      if (item.flexGrow !== 0) css += `\n  flex-grow: ${item.flexGrow};`;
      if (item.flexShrink !== 1) css += `\n  flex-shrink: ${item.flexShrink};`;
      if (item.flexBasis !== 'auto') css += `\n  flex-basis: ${item.flexBasis};`;
      if (item.alignSelf !== 'auto') css += `\n  align-self: ${item.alignSelf};`;
      
      if (css) {
        return `\n\n.item-${item.id} {${css}\n}`;
      }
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
          <button
            onClick={() => setActiveTab('container')}
            className={`flex-1 py-3 text-xs font-bold uppercase tracking-wider transition-colors ${
              activeTab === 'container' 
                ? 'text-brand-600 border-b-2 border-brand-600 bg-brand-50' 
                : 'text-slate-500 hover:text-slate-700 hover:bg-slate-50'
            }`}
          >
            Container
          </button>
          <button
            onClick={() => setActiveTab('items')}
            className={`flex-1 py-3 text-xs font-bold uppercase tracking-wider transition-colors ${
              activeTab === 'items' 
                ? 'text-brand-600 border-b-2 border-brand-600 bg-brand-50' 
                : 'text-slate-500 hover:text-slate-700 hover:bg-slate-50'
            }`}
          >
            Items
          </button>
        </div>

        {/* Tab Content */}
        <div className="flex-1 overflow-y-auto p-5 scrollbar-thin scrollbar-thumb-slate-300">
          
          {/* CONTAINER TAB */}
          {activeTab === 'container' && (
            <div className="space-y-6 animate-in fade-in duration-300">
              <div className="bg-blue-50 p-3 rounded-md text-xs text-blue-700 border border-blue-100">
                Edit properties of the <strong>flex container</strong> here.
              </div>

              {Object.entries(PROPERTY_OPTIONS).map(([key, options]) => (
                <div key={key} className="space-y-1.5">
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide">
                    {key.replace(/([A-Z])/g, '-$1').toLowerCase()}
                  </label>
                  <div className="relative">
                    <select
                      value={containerConfig[key as keyof FlexContainerConfig]}
                      onChange={(e) => handleContainerChange(key as keyof FlexContainerConfig, e.target.value)}
                      className="w-full appearance-none bg-slate-50 border border-slate-300 text-slate-700 py-2 px-3 rounded text-sm focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 transition-all font-mono"
                    >
                      {options.map(opt => (
                        <option key={opt} value={opt}>{opt}</option>
                      ))}
                    </select>
                    <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-slate-500">
                       <div className="h-0 w-0 border-l-[4px] border-l-transparent border-r-[4px] border-r-transparent border-t-[4px] border-t-slate-500"></div>
                    </div>
                  </div>
                </div>
              ))}
               <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide">
                    gap
                  </label>
                  <input 
                    type="text" 
                    value={containerConfig.gap}
                    onChange={(e) => handleContainerChange('gap', e.target.value)}
                    className="w-full bg-slate-50 border border-slate-300 text-slate-700 py-2 px-3 rounded text-sm focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 transition-all font-mono"
                  />
               </div>
            </div>
          )}

          {/* ITEMS TAB */}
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
                    Editing <strong>Item {selectedItem.id}</strong>. Click the item in the preview to select it.
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide">order</label>
                    <input 
                      type="number"
                      value={selectedItem.order}
                      onChange={(e) => handleItemChange(selectedItem.id, 'order', parseInt(e.target.value) || 0)}
                      className="w-full bg-white border border-slate-300 text-slate-700 py-2 px-3 rounded text-sm focus:border-brand-500 focus:ring-1 focus:ring-brand-500 font-mono"
                    />
                  </div>
                  
                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide">flex-grow</label>
                    <input 
                      type="number"
                      value={selectedItem.flexGrow}
                      onChange={(e) => handleItemChange(selectedItem.id, 'flexGrow', parseFloat(e.target.value) || 0)}
                      className="w-full bg-white border border-slate-300 text-slate-700 py-2 px-3 rounded text-sm focus:border-brand-500 focus:ring-1 focus:ring-brand-500 font-mono"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide">flex-shrink</label>
                    <input 
                      type="number"
                      value={selectedItem.flexShrink}
                      onChange={(e) => handleItemChange(selectedItem.id, 'flexShrink', parseFloat(e.target.value) || 0)}
                      className="w-full bg-white border border-slate-300 text-slate-700 py-2 px-3 rounded text-sm focus:border-brand-500 focus:ring-1 focus:ring-brand-500 font-mono"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide">flex-basis</label>
                    <input 
                      type="text"
                      value={selectedItem.flexBasis}
                      onChange={(e) => handleItemChange(selectedItem.id, 'flexBasis', e.target.value)}
                      className="w-full bg-white border border-slate-300 text-slate-700 py-2 px-3 rounded text-sm focus:border-brand-500 focus:ring-1 focus:ring-brand-500 font-mono"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide">align-self</label>
                    <div className="relative">
                      <select
                        value={selectedItem.alignSelf}
                        onChange={(e) => handleItemChange(selectedItem.id, 'alignSelf', e.target.value)}
                        className="w-full appearance-none bg-white border border-slate-300 text-slate-700 py-2 px-3 rounded text-sm focus:border-brand-500 focus:ring-1 focus:ring-brand-500 font-mono"
                      >
                         {ALIGN_SELF_OPTIONS.map(opt => (
                          <option key={opt} value={opt}>{opt}</option>
                        ))}
                      </select>
                      <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-slate-500">
                        <div className="h-0 w-0 border-l-[4px] border-l-transparent border-r-[4px] border-r-transparent border-t-[4px] border-t-slate-500"></div>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center h-40 text-slate-400 text-center border-2 border-dashed border-slate-200 rounded-lg bg-slate-50">
                   <MousePointerClick className="mb-2 opacity-50" size={32} />
                   <p className="text-sm">Select an item above<br/>or in the preview to edit.</p>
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
        
        {/* Markup View */}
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
                 <pre className="p-4 text-xs font-mono text-slate-600 leading-relaxed overflow-x-auto bg-slate-50/50 h-full">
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
                 <pre className="p-4 text-xs font-mono text-slate-600 leading-relaxed overflow-x-auto bg-slate-50/50 h-full">
                   {generateHTML()}
                 </pre>
               </div>
             </div>
           </div>
        )}

        {/* The Flex Container Visualization */}
        <div className="flex-1 min-h-[400px] bg-slate-50 rounded-xl border border-slate-200 overflow-hidden flex flex-col relative shadow-inner">
          <div className="absolute top-0 left-0 bg-white px-3 py-1 text-[10px] font-bold text-slate-400 uppercase tracking-widest border-b border-r border-slate-200 rounded-br-lg z-10 shadow-sm">
            Preview
          </div>
          
          <div className="flex-1 overflow-auto p-8">
            <div 
              className="transition-all duration-300 ease-in-out min-h-full border-2 border-dashed border-slate-300 rounded-lg"
              style={{
                display: containerConfig.display as any,
                flexDirection: containerConfig.flexDirection as any,
                flexWrap: containerConfig.flexWrap as any,
                justifyContent: containerConfig.justifyContent,
                alignItems: containerConfig.alignItems,
                alignContent: containerConfig.alignContent,
                gap: containerConfig.gap,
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
                    order: item.order,
                    flexGrow: item.flexGrow,
                    flexShrink: item.flexShrink,
                    flexBasis: item.flexBasis,
                    alignSelf: item.alignSelf,
                  }}
                  className={`
                    p-3 rounded-lg shadow-sm border transition-all cursor-pointer relative group select-none
                    flex flex-col gap-2 min-w-[140px] min-h-[80px]
                    ${selectedItemId === item.id 
                      ? 'bg-white border-brand-500 ring-1 ring-brand-500 z-10' 
                      : 'bg-white border-slate-200 hover:border-brand-300 hover:shadow-md'
                    }
                  `}
                >
                  {/* Header: Index + Trash */}
                  <div className="flex justify-between items-center pb-2 border-b border-slate-50">
                      <span className="text-xs font-semibold text-slate-500">Item {item.id}</span>
                      <button
                          onClick={(e) => removeItem(e, item.id)}
                          className="text-slate-300 hover:text-red-500 transition-colors p-1 hover:bg-slate-50 rounded"
                      >
                          <Trash2 size={12} />
                      </button>
                  </div>
                  
                  {/* Body: Properties */}
                  <div className="flex-1 flex flex-col justify-center items-center">
                      {(item.flexGrow > 0 || item.flexShrink !== 1 || item.order !== 0 || item.alignSelf !== 'auto' || item.flexBasis !== 'auto') ? (
                          <div className="text-[10px] text-slate-400 font-mono space-y-0.5 w-full">
                              {item.order !== 0 && <div className="flex justify-between"><span>order:</span> <span className="text-slate-600">{item.order}</span></div>}
                              {item.flexGrow !== 0 && <div className="flex justify-between"><span>grow:</span> <span className="text-slate-600">{item.flexGrow}</span></div>}
                              {item.flexShrink !== 1 && <div className="flex justify-between"><span>shrink:</span> <span className="text-slate-600">{item.flexShrink}</span></div>}
                              {item.flexBasis !== 'auto' && <div className="flex justify-between"><span>basis:</span> <span className="text-slate-600">{item.flexBasis}</span></div>}
                              {item.alignSelf !== 'auto' && <div className="flex justify-between"><span>self:</span> <span className="text-slate-600">{item.alignSelf}</span></div>}
                          </div>
                      ) : (
                          <div className="text-center text-slate-300 text-xs italic">Default</div>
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

export default FlexboxBuilder;
