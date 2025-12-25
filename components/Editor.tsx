import React from 'react';

interface EditorProps {
  code: string;
  onChange: (value: string) => void;
  label: string;
  readOnly?: boolean;
}

const Editor: React.FC<EditorProps> = ({ code, onChange, label, readOnly = false }) => {
  return (
    <div className="flex flex-col h-full bg-slate-950 border border-slate-800 rounded-lg overflow-hidden">
      <div className="bg-slate-900 px-4 py-2 text-xs font-mono text-slate-400 border-b border-slate-800 flex justify-between items-center">
        <span>{label}</span>
        {readOnly && <span className="text-amber-500 text-[10px] bg-amber-950/30 px-2 py-0.5 rounded border border-amber-900/50">READ ONLY</span>}
      </div>
      <div className="flex-1 relative">
        <textarea
          value={code}
          onChange={(e) => !readOnly && onChange(e.target.value)}
          readOnly={readOnly}
          className={`w-full h-full p-4 bg-transparent text-sm font-mono leading-relaxed resize-none focus:outline-none ${
            readOnly ? 'text-slate-500 cursor-default' : 'text-brand-100'
          }`}
          spellCheck={false}
          autoCapitalize="off"
          autoComplete="off"
        />
      </div>
    </div>
  );
};

export default Editor;
