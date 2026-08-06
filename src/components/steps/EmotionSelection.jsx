import React, { useState } from 'react';
import { useApp } from '../../contexts/AppContext';
import { useStepNavigation } from '../../hooks/useStepNavigation';
import { ChevronRight, ChevronLeft, MessageCircle, X } from 'lucide-react';

export default function EmotionSelection() {
  const { state, dispatch } = useApp();
  const { stepTitle, stepDescription, canGoNext, nextStep, canGoPrev, prevStep } = useStepNavigation();
  const [expandedEmotion, setExpandedEmotion] = useState(null);

  const handleEmotionToggle = (emotionId) => {
    dispatch({ type: 'TOGGLE_EMOTION', payload: emotionId });
    
    // Auto-expand description box when emotion is selected
    if (!state.selectedEmotions.includes(emotionId)) {
      setExpandedEmotion(emotionId);
    }
  };

  const handleDescriptionUpdate = (emotionId, description) => {
    dispatch({ 
      type: 'UPDATE_EMOTION_DESCRIPTION', 
      payload: { emotionId, description } 
    });
  };

  const selectedTopic = state.contentData.topics.find(t => t.id === state.selectedTopic);
  const emotions = state.contentData.emotions[state.selectedTopic] || [];

  const getIntensityColor = (intensity) => {
    switch (intensity) {
      case 'high': return 'bg-red-100 text-red-800 border-red-200';
      case 'medium': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'low': return 'bg-green-100 text-green-800 border-green-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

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

      {/* Emotions Grid */}
      <div className="space-y-4 mb-12">
        {emotions.map((emotion) => {
          const isSelected = state.selectedEmotions.includes(emotion.id);
          const isExpanded = expandedEmotion === emotion.id;
          
          return (
            <div
              key={emotion.id}
              className={`
                rounded-2xl border-2 transition-all duration-300
                ${isSelected 
                  ? 'border-primary-300 bg-primary-50 shadow-lg' 
                  : 'border-gray-200 bg-white hover:border-gray-300 hover:shadow-md'
                }
              `}
            >
              {/* Emotion Card */}
              <div
                onClick={() => handleEmotionToggle(emotion.id)}
                className="p-6 cursor-pointer"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className={`
                      w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all duration-200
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
                    
                    <div>
                      <h3 className="text-lg font-semibold text-poetry-ink">
                        {emotion.title}
                      </h3>
                    </div>
                  </div>

                  <div className="flex items-center space-x-3">
                    <span className={`
                      px-3 py-1 rounded-full text-xs font-medium border
                      ${getIntensityColor(emotion.intensity)}
                    `}>
                      {emotion.intensity} intensity
                    </span>
                    
                    {isSelected && (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setExpandedEmotion(isExpanded ? null : emotion.id);
                        }}
                        className="p-2 text-primary-600 hover:bg-primary-100 rounded-lg transition-colors duration-200"
                      >
                        <MessageCircle className="h-5 w-5" />
                      </button>
                    )}
                  </div>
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
                        Describe your experience with {emotion.title.toLowerCase()}:
                      </label>
                      <button
                        onClick={() => setExpandedEmotion(null)}
                        className="p-1 text-primary-600 hover:bg-primary-100 rounded-lg"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                    <textarea
                      value={state.emotionDescriptions[emotion.id] || ''}
                      onChange={(e) => handleDescriptionUpdate(emotion.id, e.target.value)}
                      placeholder={`Share your thoughts, memories, or experiences related to ${emotion.title.toLowerCase()}...`}
                      className="w-full p-3 border border-primary-200 rounded-lg focus:ring-2 focus:ring-primary-200 focus:border-primary-300 resize-none bg-white"
                      rows={4}
                    />
                  </div>
                </div>
              )}
            </div>
          );
        })}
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
          {state.selectedEmotions.length > 0 && (
            <p className="text-sm text-green-600 font-medium mb-2">
              ✓ {state.selectedEmotions.length} emotion{state.selectedEmotions.length > 1 ? 's' : ''} selected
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