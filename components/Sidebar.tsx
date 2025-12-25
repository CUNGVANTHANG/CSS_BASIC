import React from 'react';
import { PropertyDemo } from '../types';
import { Layers, Move, Type, Palette, LayoutGrid, Zap } from 'lucide-react';

interface SidebarProps {
  demos: PropertyDemo[];
  currentDemoId: string;
  onSelectDemo: (id: string) => void;
  isOpen: boolean;
}

const Sidebar: React.FC<SidebarProps> = ({ demos, currentDemoId, onSelectDemo, isOpen }) => {
  const categories = Array.from(new Set(demos.map(l => l.category))) as string[];

  const getIcon = (cat: string) => {
    switch (cat) {
      case 'Layout': return <LayoutGrid size={16} />;
      case 'Positioning': return <Move size={16} />;
      case 'Effects': return <Palette size={16} />;
      case 'Typography': return <Type size={16} />;
      default: return <Layers size={16} />;
    }
  };

  if (!isOpen) return null;

  return (
    <div className="w-64 bg-slate-900 text-slate-300 border-r border-slate-800 flex flex-col h-full overflow-y-auto shrink-0 transition-all">
      <div className="p-4 border-b border-slate-800 flex items-center gap-2 text-white font-bold text-xl">
        <div className="bg-brand-600 p-1.5 rounded-lg">
           <Zap size={18} className="text-white fill-current" />
        </div>
        <span className="tracking-tight">CSS BASIC</span>
      </div>
      
      <div className="p-4 space-y-8">
        {categories.map(category => (
          <div key={category}>
            <h3 className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-3 flex items-center gap-2 px-2">
              {getIcon(category)} {category}
            </h3>
            <ul className="space-y-0.5">
              {demos.filter(l => l.category === category).map(demo => (
                <li key={demo.id}>
                  <button
                    onClick={() => onSelectDemo(demo.id)}
                    className={`w-full text-left px-3 py-2 rounded-md text-sm font-medium transition-all flex items-center justify-between group ${
                      currentDemoId === demo.id
                        ? 'bg-brand-600 text-white shadow-md'
                        : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'
                    }`}
                  >
                    <span>{demo.title.split('(')[0].trim()}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="mt-auto p-4 border-t border-slate-800 text-xs text-slate-500 text-center">
        v1.0.0
      </div>
    </div>
  );
};

export default Sidebar;
