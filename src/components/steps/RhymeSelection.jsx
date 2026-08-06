import React, { useState } from 'react';
import { useApp } from '../../contexts/AppContext';
import { useStepNavigation } from '../../hooks/useStepNavigation';
import { ChevronRight, ChevronLeft, MessageCircle, X, Hash, Plus } from 'lucide-react';

export default function RhymeSelection() {
  const { state, dispatch } = useApp();
  const { stepTitle, stepDescription, canGoNext, nextStep, canGoPrev, prevStep } = useStepNavigation();
  const [expandedWord, setExpandedWord] = useState(null);
  const [customWord, setCustomWord] = useState('');
  const [showCustomInput, setShowCustomInput] = useState(false);

  const handleRhymeToggle = (word) => {
    dispatch({ type: 'TOGGLE_RHYME', payload: word });
    
    // Auto-expand description box when rhyme is selected
    if (!state.selectedRhymes.includes(word)) {
      setExpandedWord(word);
    }
  };

  const handleDescriptionUpdate = (word, description) => {
    dispatch({ 
      type: 'UPDATE_RHYME_DESCRIPTION', 
      payload: { word, description } 
    });
  };

  const handleCustomWordAdd = () => {
    if (customWord.trim()) {
      handleRhymeToggle(customWord.trim().toLowerCase());
      setCustomWord('');
      setShowCustomInput(false);
    }
  };

  const selectedTopic = state.contentData.topics.find(t => t.id === state.selectedTopic);
  const rhymeGroups = state.contentData.rhymes[state.selectedTopic] || [];

  return (
    <div className="max-w-5xl mx-auto">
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

      {/* Add Custom Word Section */}
      <div className="mb-8 p-6 bg-gradient-to-r from-primary-50 to-primary-100 rounded-2xl">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold text-primary-900 mb-1">
              Add Your Own Words
            </h3>
            <p className="text-sm text-primary-700">
              Have a special word in mind? Add it to your collection.
            </p>
          </div>
          
          {!showCustomInput ? (
            <button
              onClick={() => setShowCustomInput(true)}
              className="flex items-center space-x-2 px-4 py-2 bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition-colors duration-200"
            >
              <Plus className="h-4 w-4" />
              <span>Add Word</span>
            </button>
          ) : (
            <div className="flex items-center space-x-2">
              <input
                type="text"
                value={customWord}
                onChange={(e) => setCustomWord(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleCustomWordAdd()}
                placeholder="Enter a word..."
                className="px-3 py-2 border border-primary-300 rounded-lg focus:ring-2 focus:ring-primary-200 focus:border-primary-400"
                autoFocus
              />
              <button
                onClick={handleCustomWordAdd}
                className="px-3 py-2 bg-primary-500 text-white rounded-lg hover:bg-primary-600"
              >
                Add
              </button>
              <button
                onClick={() => {
                  setShowCustomInput(false);
                  setCustomWord('');
                }}
                className="px-3 py-2 text-primary-600 hover:bg-primary-200 rounded-lg"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Rhyme Groups */}
      <div className="space-y-8 mb-12">
        {rhymeGroups.map((group, groupIndex) => (
          <div key={groupIndex} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <div className="flex items-center space-x-2 mb-4">
              <Hash className="h-5 w-5 text-primary-600" />
              <h3 className="text-lg font-semibold text-poetry-ink">
                Rhymes with "{group.word}"
              </h3>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 mb-4">
              {/* Main word */}
              <div
                onClick={() => handleRhymeToggle(group.word)}
                className={`
                  p-3 rounded-xl border-2 cursor-pointer transition-all duration-200 text-center
                  ${state.selectedRhymes.includes(group.word)
                    ? 'border-primary-500 bg-primary-100 text-primary-900 shadow-md'
                    : 'border-gray-200 hover:border-primary-300 hover:bg-primary-50'
                  }
                `}
              >
                <span className="font-semibold">{group.word}</span>
                <div className="text-xs text-gray-500 mt-1">main word</div>
              </div>

              {/* Rhyming words */}
              {group.rhymes.map((rhyme) => (
                <div
                  key={rhyme}
                  onClick={() => handleRhymeToggle(rhyme)}
                  className={`
                    p-3 rounded-xl border-2 cursor-pointer transition-all duration-200 text-center
                    ${state.selectedRhymes.includes(rhyme)
                      ? 'border-primary-500 bg-primary-100 text-primary-900 shadow-md'
                      : 'border-gray-200 hover:border-primary-300 hover:bg-primary-50'
                    }
                  `}
                >
                  <span className="font-medium">{rhyme}</span>
                </div>
              ))}
            </div>
          </div>
        ))}

        {/* Custom Words Section */}
        {state.selectedRhymes.filter(word => 
          !rhymeGroups.some(group => 
            group.word === word || group.rhymes.includes(word)
          )
        ).length > 0 && (
          <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-2xl border border-purple-200 p-6">
            <div className="flex items-center space-x-2 mb-4">
              <Plus className="h-5 w-5 text-purple-600" />
              <h3 className="text-lg font-semibold text-purple-900">
                Your Custom Words
              </h3>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
              {state.selectedRhymes
                .filter(word => 
                  !rhymeGroups.some(group => 
                    group.word === word || group.rhymes.includes(word)
                  )
                )
                .map((word) => (
                  <div
                    key={word}
                    onClick={() => handleRhymeToggle(word)}
                    className="p-3 rounded-xl border-2 border-purple-300 bg-purple-100 text-purple-900 cursor-pointer transition-all duration-200 text-center shadow-md"
                  >
                    <span className="font-medium">{word}</span>
                  </div>
                ))
              }
            </div>
          </div>
        )}
      </div>

      {/* Selected Words with Descriptions */}
      {state.selectedRhymes.length > 0 && (
        <div className="mb-8">
          <h3 className="text-lg font-semibold text-poetry-ink mb-4">
            Selected Words ({state.selectedRhymes.length})
          </h3>
          <div className="space-y-3">
            {state.selectedRhymes.map((word) => {
              const isExpanded = expandedWord === word;
              
              return (
                <div
                  key={word}
                  className="bg-primary-50 border border-primary-200 rounded-xl p-4"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-medium text-primary-900 capitalize">
                      {word}
                    </span>
                    <button
                      onClick={() => setExpandedWord(isExpanded ? null : word)}
                      className="p-2 text-primary-600 hover:bg-primary-100 rounded-lg transition-colors duration-200"
                    >
                      <MessageCircle className="h-4 w-4" />
                    </button>
                  </div>
                  
                  {isExpanded && (
                    <div className="mt-4 pt-4 border-t border-primary-200">
                      <div className="flex items-center justify-between mb-2">
                        <label className="text-sm font-medium text-primary-800">
                          How do you want to use "{word}"?
                        </label>
                        <button
                          onClick={() => setExpandedWord(null)}
                          className="p-1 text-primary-600 hover:bg-primary-100 rounded-lg"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      </div>
                      <textarea
                        value={state.rhymeDescriptions[word] || ''}
                        onChange={(e) => handleDescriptionUpdate(word, e.target.value)}
                        placeholder={`Share your thoughts about using "${word}" in your poem...`}
                        className="w-full p-3 border border-primary-200 rounded-lg focus:ring-2 focus:ring-primary-200 focus:border-primary-300 resize-none bg-white"
                        rows={3}
                      />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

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
          {state.selectedRhymes.length > 0 && (
            <p className="text-sm text-green-600 font-medium mb-2">
              ✓ {state.selectedRhymes.length} word{state.selectedRhymes.length > 1 ? 's' : ''} selected
            </p>
          )}
        </div>

        <button
          onClick={nextStep}
          disabled={!canGoNext}
          className={`
            flex items-center space-x-2 px-6 py-3 rounded-xl font-medium transition-all duration-200
            ${canGoNext 
              ? 'btn-primary' 
              : 'bg-gray-300 text-gray-500 cursor-not-allowed'
            }
          `}
        >
          <span>Next</span>
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
}