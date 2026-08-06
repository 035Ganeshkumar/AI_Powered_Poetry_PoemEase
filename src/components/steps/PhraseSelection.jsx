import React, { useState } from 'react';
import { useApp } from '../../contexts/AppContext';
import { useStepNavigation } from '../../hooks/useStepNavigation';
import { ChevronRight, ChevronLeft, MessageCircle, X, Quote, Sparkles } from 'lucide-react';

export default function PhraseSelection() {
  const { state, dispatch } = useApp();
  const { stepTitle, stepDescription, canGoNext, nextStep, canGoPrev, prevStep } = useStepNavigation();
  const [expandedPhrase, setExpandedPhrase] = useState(null);

  const handlePhraseToggle = (phrase) => {
    dispatch({ type: 'TOGGLE_PHRASE', payload: phrase });
    
    // Auto-expand description box when phrase is selected
    if (!state.selectedPhrases.includes(phrase)) {
      setExpandedPhrase(phrase);
    }
  };

  const handleDescriptionUpdate = (phrase, description) => {
    dispatch({ 
      type: 'UPDATE_PHRASE_DESCRIPTION', 
      payload: { phrase, description } 
    });
  };

  const selectedTopic = state.contentData.topics.find(t => t.id === state.selectedTopic);
  const phrases = state.contentData.phrases[state.selectedTopic] || [];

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

      {/* Inspiration Box */}
      <div className="mb-8 p-6 bg-gradient-to-r from-indigo-50 via-purple-50 to-pink-50 rounded-2xl border border-indigo-200">
        <div className="flex items-center space-x-3 mb-3">
          <Sparkles className="h-6 w-6 text-indigo-600" />
          <h3 className="text-lg font-semibold text-indigo-900">
            Poetic Inspiration
          </h3>
        </div>
        <p className="text-indigo-800 leading-relaxed">
          These carefully curated phrases can serve as building blocks, metaphors, or inspiration 
          for your poetry. Select the ones that resonate with your creative vision and add your 
          personal touch to make them uniquely yours.
        </p>
      </div>

      {/* Phrases Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
        {phrases.map((phrase, index) => {
          const isSelected = state.selectedPhrases.includes(phrase);
          const isExpanded = expandedPhrase === phrase;
          
          return (
            <div
              key={index}
              className={`
                rounded-2xl border-2 transition-all duration-300 overflow-hidden
                ${isSelected 
                  ? 'border-primary-300 bg-primary-50 shadow-lg ring-2 ring-primary-100' 
                  : 'border-gray-200 bg-white hover:border-gray-300 hover:shadow-md'
                }
              `}
            >
              {/* Phrase Card */}
              <div
                onClick={() => handlePhraseToggle(phrase)}
                className="p-6 cursor-pointer"
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-4 flex-1">
                    <div className={`
                      w-6 h-6 rounded-full border-2 flex items-center justify-center mt-1 transition-all duration-200 flex-shrink-0
                      ${isSelected 
                        ? 'border-primary-500 bg-primary-500' 
                        : 'border-gray-300 hover:border-primary-300'
                      }
                    `}>
                      {isSelected && (
                        <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      )}
                    </div>
                    
                    <div className="flex-1">
                      <div className="flex items-start space-x-2 mb-2">
                        <Quote className="h-4 w-4 text-primary-600 mt-1 flex-shrink-0" />
                        <p className={`
                          text-lg font-serif leading-relaxed
                          ${isSelected ? 'text-primary-900' : 'text-poetry-ink'}
                        `}>
                          "{phrase}"
                        </p>
                      </div>
                    </div>
                  </div>

                  {isSelected && (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setExpandedPhrase(isExpanded ? null : phrase);
                      }}
                      className="p-2 text-primary-600 hover:bg-primary-100 rounded-lg transition-colors duration-200 ml-2 flex-shrink-0"
                    >
                      <MessageCircle className="h-5 w-5" />
                    </button>
                  )}
                </div>
              </div>

              {/* Description Box */}
              {isSelected && (
                <div className={`
                  border-t border-primary-200 transition-all duration-300 overflow-hidden
                  ${isExpanded ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}
                `}>
                  <div className="p-6 bg-primary-25">
                    <div className="flex items-center justify-between mb-3">
                      <label className="text-sm font-medium text-primary-800">
                        How does this phrase inspire you?
                      </label>
                      <button
                        onClick={() => setExpandedPhrase(null)}
                        className="p-1 text-primary-600 hover:bg-primary-100 rounded-lg"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                    <textarea
                      value={state.phraseDescriptions[phrase] || ''}
                      onChange={(e) => handleDescriptionUpdate(phrase, e.target.value)}
                      placeholder="Share why this phrase resonates with you, or how you'd like to use it in your poem..."
                      className="w-full p-3 border border-primary-200 rounded-lg focus:ring-2 focus:ring-primary-200 focus:border-primary-300 resize-none bg-white"
                      rows={4}
                    />
                    <div className="mt-2 text-xs text-primary-600">
                      💡 Tip: You can modify these phrases or use them as inspiration for your own unique expressions.
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Selected Phrases Summary */}
      {state.selectedPhrases.length > 0 && (
        <div className="mb-8 p-6 bg-green-50 border border-green-200 rounded-2xl">
          <h3 className="text-lg font-semibold text-green-900 mb-3">
            Your Selected Phrases ({state.selectedPhrases.length})
          </h3>
          <div className="space-y-2">
            {state.selectedPhrases.map((phrase, index) => (
              <div key={index} className="flex items-start space-x-2 text-green-800">
                <Quote className="h-4 w-4 text-green-600 mt-1 flex-shrink-0" />
                <span className="font-serif">"{phrase}"</span>
              </div>
            ))}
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
          {state.selectedPhrases.length > 0 && (
            <p className="text-sm text-green-600 font-medium mb-2">
              ✓ {state.selectedPhrases.length} phrase{state.selectedPhrases.length > 1 ? 's' : ''} selected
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