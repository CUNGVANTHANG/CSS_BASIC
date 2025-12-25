import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Editor from './components/Editor';
import Preview from './components/Preview';
import FlexboxBuilder from './components/FlexboxBuilder';
import GridBuilder from './components/GridBuilder';
import TypographyBuilder from './components/TypographyBuilder';
import BackgroundBuilder from './components/BackgroundBuilder';
import TransformsBuilder from './components/TransformsBuilder';
import BoxShadowBuilder from './components/BoxShadowBuilder';
import BlockLayoutBuilder from './components/BlockLayoutBuilder';
import SpacingBuilder from './components/SpacingBuilder';
import PositioningBuilder from './components/PositioningBuilder';
import PseudoBuilder from './components/PseudoBuilder';
import PriorityBuilder from './components/PriorityBuilder';
import SelectorsBuilder from './components/SelectorsBuilder';
import SizingBuilder from './components/SizingBuilder';
import ResponsiveBuilder from './components/ResponsiveBuilder';
import FiltersBuilder from './components/FiltersBuilder';
import AnimationBuilder from './components/AnimationBuilder';
import { DEMOS } from './constants';
import { Menu, RefreshCw, Bot, Info, LayoutTemplate } from 'lucide-react';

const App: React.FC = () => {
  const [currentDemoId, setCurrentDemoId] = useState<string>(DEMOS[0].id);
  const [userCode, setUserCode] = useState<string>(DEMOS[0].defaultCSS);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const currentDemo = DEMOS.find(l => l.id === currentDemoId) || DEMOS[0];
  
  // Define which demos have interactive builders
  const isInteractiveMode = [
    'block-layout',
    'spacing',
    'flexbox', 
    'grid', 
    'typography', 
    'background', 
    'transform', 
    'box-shadow',
    'positioning',
    'pseudo',
    'priority',
    'selectors',
    'sizing',
    'responsive',
    'filters',
    'animations'
  ].includes(currentDemo.id);

  useEffect(() => {
    // Reset code when demo changes
    setUserCode(currentDemo.defaultCSS);
  }, [currentDemoId]);

  const handleReset = () => {
    setUserCode(currentDemo.defaultCSS);
  };

  const renderContent = () => {
    if (isInteractiveMode) {
      switch (currentDemo.id) {
        case 'block-layout': return <BlockLayoutBuilder />;
        case 'spacing': return <SpacingBuilder />;
        case 'flexbox': return <FlexboxBuilder />;
        case 'grid': return <GridBuilder />;
        case 'typography': return <TypographyBuilder />;
        case 'background': return <BackgroundBuilder />;
        case 'transform': return <TransformsBuilder />;
        case 'box-shadow': return <BoxShadowBuilder />;
        case 'positioning': return <PositioningBuilder />;
        case 'pseudo': return <PseudoBuilder />;
        case 'priority': return <PriorityBuilder />;
        case 'selectors': return <SelectorsBuilder />;
        case 'sizing': return <SizingBuilder />;
        case 'responsive': return <ResponsiveBuilder />;
        case 'filters': return <FiltersBuilder />;
        case 'animations': return <AnimationBuilder />;
        default: return <FlexboxBuilder />;
      }
    }

    return (
      /* Split Pane for Standard Demos */
      <div className="flex flex-col lg:flex-row h-full">
        {/* Left: Code Editor */}
        <div className="flex-1 flex flex-col min-w-[300px] border-r border-slate-200 bg-slate-50">
          <div className="flex-1 p-0 flex flex-col">
            <div className="h-1/3 min-h-[150px] border-b border-slate-200">
              <Editor 
                label="HTML Structure (Read Only)" 
                code={currentDemo.defaultHTML} 
                onChange={() => {}} 
                readOnly={true} 
              />
            </div>
            <div className="flex-1 min-h-[200px]">
              <Editor 
                label="CSS Properties (Editable)" 
                code={userCode} 
                onChange={setUserCode} 
              />
            </div>
          </div>
        </div>

        {/* Right: Preview */}
        <div className="flex-1 bg-slate-100 p-4 lg:p-8 flex flex-col items-center justify-center overflow-auto min-h-[300px] relative">
          <div className="absolute inset-0 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:16px_16px]"></div>
          <div className="w-full max-w-3xl h-full max-h-[800px] z-10 shadow-xl rounded-lg overflow-hidden border border-slate-200 bg-white">
              <Preview html={currentDemo.defaultHTML} css={userCode} />
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-slate-950 text-slate-200 font-sans">
      
      {/* Sidebar */}
      <Sidebar 
        demos={DEMOS} 
        currentDemoId={currentDemoId} 
        onSelectDemo={setCurrentDemoId}
        isOpen={isSidebarOpen}
      />

      {/* Main Content */}
      <div className="flex-1 flex flex-col h-full min-w-0 bg-white">
        
        {/* Navbar */}
        <header className="h-14 border-b border-slate-200 bg-white flex items-center justify-between px-4 shrink-0 shadow-sm z-20">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="p-1.5 hover:bg-slate-100 rounded-md text-slate-500 hover:text-brand-600 transition-colors"
            >
              <Menu size={20} />
            </button>
            <h1 className="font-semibold text-slate-800 tracking-tight flex items-center gap-3">
              <span className="text-xl">{currentDemo.title}</span>
              {isInteractiveMode && (
                <span className="text-[10px] font-bold uppercase text-brand-600 bg-brand-50 px-2 py-0.5 rounded border border-brand-100 flex items-center gap-1">
                  <LayoutTemplate size={10} /> Builder
                </span>
              )}
            </h1>
          </div>
          
          <div className="flex items-center gap-3">
          
            
            {!isInteractiveMode && (
              <button 
                onClick={handleReset}
                className="flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium text-slate-500 bg-white hover:bg-slate-50 hover:text-brand-600 rounded border border-slate-200 transition-colors"
              >
                <RefreshCw size={14} /> Reset
              </button>
            )}
          </div>
        </header>

        {/* Info Banner */}
        <div className="bg-slate-50 border-b border-slate-200 px-6 py-3 flex items-start gap-3">
          <Info size={18} className="text-brand-500 mt-0.5 shrink-0" />
          <p className="text-slate-600 text-sm leading-relaxed">
            {currentDemo.description}
          </p>
        </div>

        {/* Content Area */}
        <div className="flex-1 overflow-hidden relative">
          {renderContent()}
        </div>
      </div>

      
    </div>
  );
};

export default App;