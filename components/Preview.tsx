import React, { useEffect, useRef } from 'react';

interface PreviewProps {
  html: string;
  css: string;
}

const Preview: React.FC<PreviewProps> = ({ html, css }) => {
  const iframeRef = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    const updatePreview = () => {
      const doc = iframeRef.current?.contentDocument;
      if (doc) {
        doc.open();
        doc.write(`
          <!DOCTYPE html>
          <html>
            <head>
              <style>
                body {
                  margin: 0;
                  padding: 20px;
                  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
                  background-color: #ffffff;
                  color: #1e293b;
                }
                /* User CSS */
                ${css}
              </style>
            </head>
            <body>
              ${html}
            </body>
          </html>
        `);
        doc.close();
      }
    };

    // Debounce preview updates slightly to avoid flashing
    const timer = setTimeout(updatePreview, 250);
    return () => clearTimeout(timer);
  }, [html, css]);

  return (
    <div className="h-full w-full bg-white rounded-lg overflow-hidden shadow-inner flex flex-col">
      <div className="bg-slate-100 px-4 py-2 text-xs font-semibold text-slate-500 border-b border-slate-200 flex items-center justify-between">
        <span>Live Preview</span>
        <div className="flex gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-slate-300"></div>
          <div className="w-2.5 h-2.5 rounded-full bg-slate-300"></div>
          <div className="w-2.5 h-2.5 rounded-full bg-slate-300"></div>
        </div>
      </div>
      <iframe
        ref={iframeRef}
        title="preview"
        className="w-full flex-1 border-none"
        sandbox="allow-scripts"
      />
    </div>
  );
};

export default Preview;
