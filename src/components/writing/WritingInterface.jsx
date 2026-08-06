import React, { useState } from 'react';
import { useApp } from '../../contexts/AppContext';
import { useTheme } from '../../contexts/ThemeContext';
import NotebookView from './NotebookView';
import Sidebar from './Sidebar';
import { Menu, X, Save, Download, ArrowLeft, Settings, Book } from 'lucide-react';

export default function WritingInterface() {
  const { state, dispatch } = useApp();
  const { currentTheme } = useTheme();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [poem, setPoem] = useState('');
  const [title, setTitle] = useState('');
  const [showSettings, setShowSettings] = useState(false);

  const handleBackToSteps = () => {
    dispatch({ type: 'SET_WRITING_MODE', payload: null });
  };

  const handleThemeChange = (themeId) => {
    dispatch({ type: 'SELECT_THEME', payload: themeId });
    setShowSettings(false);
  };

  const handleSave = () => {
    const poemData = {
      title: title || 'Untitled Poem',
      content: poem,
      timestamp: new Date().toISOString(),
      selections: {
        topic: state.selectedTopic,
        emotions: state.selectedEmotions,
        moments: state.selectedMoments,
        rhymes: state.selectedRhymes,
        phrases: state.selectedPhrases,
        theme: state.selectedTheme
      }
    };
    
    const savedPoems = JSON.parse(localStorage.getItem('poemease-saved-poems') || '[]');
    savedPoems.push(poemData);
    localStorage.setItem('poemease-saved-poems', JSON.stringify(savedPoems));
    
    alert('Poem saved successfully! 📝');
  };

  const handleDownload = () => {
    const content = `${title || 'Untitled Poem'}\n\n${poem}`;
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${title || 'poem'}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  // Enhanced theme-specific styles
  const getMainBgClass = () => {
    switch (currentTheme.id) {
      case 'dark':
        return 'bg-slate-900';
      case 'vintage':
        return currentTheme.styles.background;
      case 'sunset':
        return currentTheme.styles.background;
      default:
        return currentTheme.styles.background;
    }
  };

  const getHeaderClass = () => {
    switch (currentTheme.id) {
      case 'dark':
        return 'bg-slate-800/95 border-slate-700';
      case 'vintage':
        return 'bg-amber-50/95 border-amber-200';
      case 'sunset':
        return 'bg-orange-50/95 border-orange-200';
      default:
        return `${currentTheme.styles.card} ${currentTheme.styles.border}`;
    }
  };

  const getButtonHoverClass = () => {
    switch (currentTheme.id) {
      case 'dark':
        return 'hover:bg-slate-700';
      case 'vintage':
        return 'hover:bg-amber-100';
      case 'sunset':
        return 'hover:bg-orange-100';
      default:
        return 'hover:bg-gray-100';
    }
  };

  const getTitleInputClass = () => {
    switch (currentTheme.id) {
      case 'dark':
        return 'border-slate-600 focus:border-blue-400 placeholder-slate-400';
      case 'vintage':
        return 'border-amber-300 focus:border-amber-500 placeholder-amber-600';
      case 'sunset':
        return 'border-orange-300 focus:border-orange-500 placeholder-orange-600';
      default:
        return `${currentTheme.styles.border} focus:border-primary-500 placeholder-gray-400`;
    }
  };

  return (
    <div className={`min-h-screen ${getMainBgClass()} ${currentTheme.styles.text} transition-all duration-500`}>
      {/* Header Bar */}
      <div className={`sticky top-0 z-40 ${getHeaderClass()} border-b backdrop-blur-sm`}>
        <div className="max-w-full px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Left side */}
            <div className="flex items-center space-x-4">
              <button
                onClick={handleBackToSteps}
                className={`p-2 rounded-lg ${currentTheme.styles.text} ${getButtonHoverClass()} transition-colors duration-200`}
              >
                <ArrowLeft className="h-5 w-5" />
              </button>
              
              <button
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className={`p-2 rounded-lg ${currentTheme.styles.text} ${getButtonHoverClass()} transition-colors duration-200`}
              >
                {sidebarOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>

              <div className="hidden sm:block">
                <h1 className="text-lg font-semibold">Writing Mode</h1>
              </div>
            </div>

            {/* Center - Title Input */}
            <div className="flex-1 max-w-md mx-4">
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Enter your poem title..."
                className={`w-full px-3 py-2 bg-transparent border-b-2 ${getTitleInputClass()} outline-none text-center font-medium transition-colors duration-200`}
              />
            </div>

            {/* Right side */}
            <div className="flex items-center space-x-2">
              <button
                onClick={() => setShowSettings(!showSettings)}
                className={`p-2 rounded-lg ${currentTheme.styles.text} ${getButtonHoverClass()} transition-colors duration-200`}
              >
                <Settings className="h-5 w-5" />
              </button>
              
            {/* The newly added poem management button */}
                <button
                onClick={() => dispatch({ type: 'SET_WRITING_MODE', payload: 'library' })}
                className={`flex items-center space-x-2 px-4 py-2 border ${currentTheme.styles.border} ${getButtonHoverClass()} rounded-lg transition-colors duration-200`}
              >
            <Book className="h-4 w-4" />
            <span className="hidden sm:inline">Library</span>
                </button>

            {/* The save Button */}
              <button
                onClick={handleSave}
                className="flex items-center space-x-2 px-4 py-2 bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition-colors duration-200"
              >
                <Save className="h-4 w-4" />
                <span className="hidden sm:inline">Save</span>
              </button>
              
              <button
                onClick={handleDownload}
                className={`flex items-center space-x-2 px-4 py-2 border ${currentTheme.styles.border} ${getButtonHoverClass()} rounded-lg transition-colors duration-200`}
              >
                <Download className="h-4 w-4" />
                <span className="hidden sm:inline">Export</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Writing Area */}
      <div className="flex h-[calc(100vh-4rem)]">
        {/* Sidebar */}
        <Sidebar 
          isOpen={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
        />

        {/* Writing Area */}
        <div className="flex-1 transition-all duration-300">
          <NotebookView 
            poem={poem}
            onPoemChange={setPoem}
            title={title}
            sidebarOpen={sidebarOpen}
          />
        </div>
      </div>

      {/* Settings Panel */}
      {showSettings && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
          <div className={`${getSettingsModalClass()} rounded-2xl p-6 max-w-md w-full shadow-2xl`}>
            <div className="flex items-center justify-between mb-4">
              <h3 className={`text-lg font-semibold ${currentTheme.styles.text}`}>Writing Settings</h3>
              <button
                onClick={() => setShowSettings(false)}
                className={`p-2 rounded-lg ${getButtonHoverClass()} transition-colors duration-200 ${currentTheme.styles.text}`}
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className={`block text-sm font-medium mb-3 ${currentTheme.styles.text}`}>
                  Choose Theme
                </label>
                <div className="grid grid-cols-1 gap-3">
                  {state.contentData.themes.map((theme) => (
                    <button
                      key={theme.id}
                      onClick={() => handleThemeChange(theme.id)}
                      className={`p-4 rounded-lg border-2 text-left transition-all duration-200 ${
                        state.selectedTheme === theme.id
                          ? 'border-primary-500 bg-primary-50'
                          : getThemeModalButtonClass()
                      }`}
                    >
                      <div className="flex items-center space-x-3">
                        <div className={`w-8 h-8 rounded-lg ${theme.preview} border`}></div>
                        <div>
                          <div className={`font-medium ${getModalTextClass()}`}>{theme.name}</div>
                          <div className={`text-sm ${currentTheme.styles.accent}`}>{theme.description}</div>
                        </div>
                        {state.selectedTheme === theme.id && (
                          <div className="ml-auto text-primary-500">
                            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                            </svg>
                          </div>
                        )}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );

  function getSettingsModalClass() {
    switch (currentTheme.id) {
      case 'dark':
        return 'bg-slate-800 border border-slate-600';
      case 'vintage':
        return 'bg-amber-50 border border-amber-200';
      case 'sunset':
        return 'bg-orange-50 border border-orange-200';
      default:
        return currentTheme.styles.card;
    }
  }

  function getThemeModalButtonClass() {
    switch (currentTheme.id) {
      case 'dark':
        return 'border-slate-600 hover:border-slate-500 bg-slate-700 hover:bg-slate-600';
      case 'vintage':
        return 'border-amber-200 hover:border-amber-300 bg-white hover:bg-amber-50';
      case 'sunset':
        return 'border-orange-200 hover:border-orange-300 bg-white hover:bg-orange-50';
      default:
        return `border-gray-200 hover:border-primary-300 ${currentTheme.styles.card}`;
    }
  }

  function getModalTextClass() {
    switch (currentTheme.id) {
      case 'dark':
        return 'text-slate-100';
      default:
        return currentTheme.styles.text;
    }
  }
}