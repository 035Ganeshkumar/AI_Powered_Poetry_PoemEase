import React, { useRef, useEffect, useState } from 'react';
import { useTheme } from '../../contexts/ThemeContext';

export default function NotebookView({ poem, onPoemChange, title, sidebarOpen }) {
  const { currentTheme } = useTheme();
  const textareaRef = useRef(null);
  const [lastSaved, setLastSaved] = useState(new Date());

  // Auto-save functionality
  useEffect(() => {
    const autoSaveTimer = setTimeout(() => {
      if (poem.trim() || title.trim()) {
        // Auto-save logic here
        const autoSaveData = {
          title: title || 'Untitled Draft',
          content: poem,
          timestamp: new Date().toISOString(),
          isAutoSave: true
        };
        
        localStorage.setItem('poemease-auto-save', JSON.stringify(autoSaveData));
        setLastSaved(new Date());
      }
    }, 5000); // Auto-save every 5 seconds

    return () => clearTimeout(autoSaveTimer);
  }, [poem, title]);

  const lineCount = poem.split('\n').length;
  const wordCount = poem.trim() ? poem.trim().split(/\s+/).length : 0;

  const getTextareaClasses = () => {
    const baseClasses = `w-full min-h-[60vh] resize-none outline-none bg-transparent text-lg leading-relaxed`;
    
    switch (currentTheme.id) {
      case 'dark':
        return `${baseClasses} text-slate-100 placeholder-slate-400 font-serif`;
      case 'vintage':
        return `${baseClasses} ${currentTheme.styles.text} placeholder-amber-600 font-serif pl-4`;
      case 'sunset':
        return `${baseClasses} ${currentTheme.styles.text} placeholder-orange-600 font-serif`;
      default:
        return `${baseClasses} ${currentTheme.styles.text} placeholder-gray-400 font-sans`;
    }
  };

  const getCardClasses = () => {
    const baseClasses = `min-h-full p-8 lg:p-12 rounded-2xl shadow-lg transition-all duration-500`;
    
    switch (currentTheme.id) {
      case 'dark':
        return `${baseClasses} bg-slate-800 shadow-slate-900/50 border border-slate-700`;
      case 'vintage':
        return `${baseClasses} bg-gradient-to-br from-amber-50 to-orange-50 shadow-amber-200/50 relative`;
      case 'sunset':
        return `${baseClasses} bg-gradient-to-br from-orange-50 to-pink-50 shadow-orange-200/50`;
      default:
        return `${baseClasses} ${currentTheme.styles.card}`;
    }
  };

  const getBorderClass = () => {
    switch (currentTheme.id) {
      case 'dark':
        return 'border-slate-600';
      case 'vintage':
        return 'border-amber-300';
      case 'sunset':
        return 'border-orange-300';
      default:
        return currentTheme.styles.border;
    }
  };

  const getMainBgClass = () => {
    switch (currentTheme.id) {
      case 'dark':
        return 'bg-slate-900';
      default:
        return currentTheme.styles.background;
    }
  };

  return (
    <div className={`h-full flex flex-col ${getMainBgClass()}`}>
      <div className="flex-1 overflow-hidden">
        <div className={`h-full overflow-y-auto transition-all duration-300 ${
          sidebarOpen ? 'px-8 lg:px-12' : 'px-12 lg:px-24'
        }`}>
          <div className="max-w-4xl mx-auto py-8">
            <div className={getCardClasses()}>
              {/* Vintage paper lines effect */}
              {currentTheme.id === 'vintage' && (
                <div className="absolute inset-0 opacity-10 pointer-events-none rounded-2xl overflow-hidden">
                  <div className="w-full h-full bg-repeat-y" style={{
                    backgroundImage: 'linear-gradient(transparent 0px, transparent 24px, #d4af37 25px, #d4af37 26px, transparent 27px)',
                    backgroundSize: '100% 27px'
                  }} />
                  <div className="absolute left-12 top-0 w-px h-full bg-red-300 opacity-50" />
                </div>
              )}

              {/* Title Display */}
              {title && (
                <div className={`text-center mb-8 pb-4 border-b ${getBorderClass()} border-opacity-30`}>
                  <h1 className={`text-3xl font-elegant font-bold ${currentTheme.styles.text}`}>
                    {title}
                  </h1>
                </div>
              )}

              {/* Writing Textarea */}
              <textarea
                ref={textareaRef}
                value={poem}
                onChange={(e) => onPoemChange(e.target.value)}
                placeholder="Begin writing your poem here...

Let the words flow naturally,
Line by line,
Verse by verse...

Your selected inspirations are available in the sidebar to guide you."
                className={getTextareaClasses()}
                style={{
                  lineHeight: currentTheme.id === 'vintage' ? '27px' : '1.75',
                }}
              />

              {/* Writing Stats */}
              <div className={`mt-8 pt-4 border-t ${getBorderClass()} border-opacity-30 flex justify-between items-center text-sm ${currentTheme.styles.accent}`}>
                <div className="flex space-x-6">
                  <span>Lines: {lineCount}</span>
                  <span>Words: {wordCount}</span>
                  <span>Characters: {poem.length}</span>
                </div>
                <div className="text-xs opacity-75">
                {poem.trim() || title.trim() ? 
                `Auto-saved • ${lastSaved.toLocaleTimeString()}` : 
                // addition of auto saved feature is missing -----------------------------------------
                'Start writing to enable auto-save'
                 }
                </div>
              </div>

              {/* Inspirational Quote */}
              {poem.length === 0 && (
                <div className={`absolute bottom-8 right-8 max-w-xs text-right ${currentTheme.styles.accent} opacity-50`}>
                  <p className="text-sm italic font-serif">
                    "Poetry is when an emotion has found its thought and the thought has found words."
                  </p>
                  <p className="text-xs mt-1">— Robert Frost</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}