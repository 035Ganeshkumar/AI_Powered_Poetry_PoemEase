import React from 'react';
import { useApp } from '../../contexts/AppContext';
import { useStepNavigation } from '../../hooks/useStepNavigation';
import { ChevronRight, ChevronLeft, Palette, PenTool, Edit3, Sparkles } from 'lucide-react';

export default function ThemeSelection() {
  const { state, dispatch } = useApp();
  const { stepTitle, stepDescription, canGoNext, nextStep, canGoPrev, prevStep } = useStepNavigation();

  const handleThemeSelect = (themeId) => {
    dispatch({ type: 'SELECT_THEME', payload: themeId });
  };

  const handleWritingModeSelect = (mode) => {
    dispatch({ type: 'SET_WRITING_MODE', payload: mode });
  };

  const themes = state.contentData.themes;
  const selectedTopic = state.contentData.topics.find(t => t.id === state.selectedTopic);

  return (
    <div className="max-w-6xl mx-auto">
      {/* Header */}
      <div className="text-center mb-8">
        <div className="mb-4">
          <span className="text-sm font-medium text-primary-600 bg-primary-100 px-3 py-1 rounded-full">
            Topic: {selectedTopic?.title}
          </span>
        </div>
        <h1 className="text-4xl font-elegant font-bold text-poetry-ink mb-4">
          {stepTitle}
        </h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          {stepDescription}
        </p>
      </div>

      {/* Theme Selection */}
      <div className="mb-12">
        <div className="flex items-center space-x-2 mb-6">
          <Palette className="h-6 w-6 text-primary-600" />
          <h2 className="text-2xl font-semibold text-poetry-ink">
            Choose Your Writing Atmosphere
          </h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {themes.map((theme) => {
            const isSelected = state.selectedTheme === theme.id;
            
            return (
              <div
                key={theme.id}
                onClick={() => handleThemeSelect(theme.id)}
                className={`
                  cursor-pointer rounded-2xl border-2 p-6 transition-all duration-300 transform hover:scale-105
                  ${isSelected 
                    ? 'border-primary-500 ring-2 ring-primary-200 shadow-xl' 
                    : 'border-gray-200 hover:border-primary-300 hover:shadow-lg'
                  }
                `}
              >
                {/* Theme Preview */}
                <div className={`
                  w-full h-32 rounded-xl mb-4 border-2 ${theme.preview} 
                  flex items-center justify-center transition-all duration-200
                `}>
                  <div className="text-center p-4">
                    <PenTool className="h-6 w-6 mx-auto mb-2 opacity-60" />
                    <div className="text-sm font-serif opacity-80">
                      "Sample text in this theme..."
                    </div>
                  </div>
                </div>

                {/* Theme Info */}
                <div className="text-center">
                  <h3 className="text-lg font-semibold text-poetry-ink mb-2">
                    {theme.name}
                  </h3>
                  <p className="text-sm text-gray-600">
                    {theme.description}
                  </p>
                  
                  {isSelected && (
                    <div className="mt-3 flex items-center justify-center space-x-1 text-primary-600">
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      <span className="text-sm font-medium">Selected</span>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Writing Mode Selection */}
      <div className="mb-12">
        <div className="flex items-center space-x-2 mb-6">
          <Edit3 className="h-6 w-6 text-primary-600" />
          <h2 className="text-2xl font-semibold text-poetry-ink">
            Choose Your Writing Mode
          </h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Manual Writing Mode */}
          <div
            onClick={() => handleWritingModeSelect('manual')}
            className="cursor-pointer bg-white rounded-2xl border-2 border-gray-200 hover:border-primary-300 p-8 transition-all duration-300 hover:shadow-lg transform hover:scale-[1.02]"
          >
            <div className="text-center">
              <div className="bg-blue-100 p-4 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                <PenTool className="h-8 w-8 text-blue-600" />
              </div>
              
              <h3 className="text-xl font-semibold text-poetry-ink mb-3">
                Write with Me
              </h3>
              
              <p className="text-gray-600 mb-4 leading-relaxed">
                Enter a distraction-free writing space with all your selected inspirations 
                readily available in a sidebar. Perfect for poets who prefer to craft 
                their verses manually.
              </p>
              
              <div className="text-sm text-blue-600 bg-blue-50 rounded-lg p-3">
                <strong>Features:</strong> Clean writing interface, inspiration sidebar, 
                theme customization, save & export options
              </div>
              
              <button className="mt-4 w-full btn-secondary">
                Start Writing Manually
              </button>
            </div>
          </div>

          {/* AI Writing Mode */}
          <div
            onClick={() => handleWritingModeSelect('ai')}
            className="cursor-pointer bg-white rounded-2xl border-2 border-gray-200 hover:border-primary-300 p-8 transition-all duration-300 hover:shadow-lg transform hover:scale-[1.02]"
          >
            <div className="text-center">
              <div className="bg-purple-100 p-4 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                <Sparkles className="h-8 w-8 text-purple-600" />
              </div>
              
              <h3 className="text-xl font-semibold text-poetry-ink mb-3">
                Write for Me (AI)
              </h3>
              
              <p className="text-gray-600 mb-4 leading-relaxed">
                Let AI craft a personalized poem based on all your selected emotions, 
                moments, words, and phrases. Get instant, unique poetry tailored to your vision.
              </p>
              
              <div className="text-sm text-purple-600 bg-purple-50 rounded-lg p-3">
                <strong>Features:</strong> AI-powered generation, multiple styles, 
                customizable length, edit & regenerate options
              </div>
              
              <button className="mt-4 w-full btn-primary">
                Generate with AI
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Selection Summary */}
      <div className="mb-8 p-6 bg-gradient-to-r from-green-50 to-emerald-50 rounded-2xl border border-green-200">
        <h3 className="text-lg font-semibold text-green-900 mb-4">
          🎉 Your Creative Journey Summary
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
          <div>
            <div className="font-medium text-green-800">Topic</div>
            <div className="text-green-700">{selectedTopic?.title}</div>
          </div>
          <div>
            <div className="font-medium text-green-800">Emotions</div>
            <div className="text-green-700">{state.selectedEmotions.length} selected</div>
          </div>
          <div>
            <div className="font-medium text-green-800">Moments</div>
            <div className="text-green-700">{state.selectedMoments.length} selected</div>
          </div>
          <div>
            <div className="font-medium text-green-800">Words</div>
            <div className="text-green-700">{state.selectedRhymes.length} selected</div>
          </div>
        </div>
        <div className="mt-2 text-green-700">
          <strong>Phrases:</strong> {state.selectedPhrases.length} selected • 
          <strong> Theme:</strong> {themes.find(t => t.id === state.selectedTheme)?.name}
        </div>
      </div>

      {/* Navigation */}
      <div className="flex justify-between items-center">
        <button
          onClick={prevStep}
          className="flex items-center space-x-2 px-6 py-3 rounded-xl font-medium text-gray-600 hover:text-gray-800 hover:bg-gray-100 transition-all duration-200"
        >
          <ChevronLeft className="h-5 w-5" />
          <span>Previous</span>
        </button>

        <div className="text-center">
          {canGoNext ? (
            <p className="text-sm text-green-600 font-medium">
              ✓ Theme selected - Choose your writing mode above
            </p>
          ) : (
            <p className="text-sm text-amber-600 font-medium">
              Please select a theme to continue
            </p>
          )}
        </div>

        {/* Spacer for layout balance */}
        <div className="w-24"></div>
      </div>
    </div>
  );
}