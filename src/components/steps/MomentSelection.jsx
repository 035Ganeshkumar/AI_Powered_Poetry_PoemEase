import React, { useState } from 'react';
import { useApp } from '../../contexts/AppContext';
import { useStepNavigation } from '../../hooks/useStepNavigation';
import { ChevronRight, ChevronLeft, MessageCircle, X, Clock } from 'lucide-react';

export default function MomentSelection() {
  const { state, dispatch } = useApp();
  const { stepTitle, stepDescription, canGoNext, nextStep, canGoPrev, prevStep } = useStepNavigation();
  const [expandedMoment, setExpandedMoment] = useState(null);

  const handleMomentToggle = (momentId) => {
    dispatch({ type: 'TOGGLE_MOMENT', payload: momentId });
    
    // Auto-expand description box when moment is selected
    if (!state.selectedMoments.includes(momentId)) {
      setExpandedMoment(momentId);
    }
  };

  const handleDescriptionUpdate = (momentId, description) => {
    dispatch({ 
      type: 'UPDATE_MOMENT_DESCRIPTION', 
      payload: { momentId, description } 
    });
  };

  const selectedTopic = state.contentData.topics.find(t => t.id === state.selectedTopic);
  const moments = state.contentData.moments[state.selectedTopic] || [];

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

      {/* Moments Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
        {moments.map((moment) => {
          const isSelected = state.selectedMoments.includes(moment.id);
          const isExpanded = expandedMoment === moment.id;
          
          return (
            <div
              key={moment.id}
              className={`
                rounded-2xl border-2 transition-all duration-300
                ${isSelected 
                  ? 'border-primary-300 bg-primary-50 shadow-lg' 
                  : 'border-gray-200 bg-white hover:border-gray-300 hover:shadow-md'
                }
              `}
            >
              {/* Moment Card */}
              <div
                onClick={() => handleMomentToggle(moment.id)}
                className="p-6 cursor-pointer"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-start space-x-4 flex-1">
                    <div className={`
                      w-6 h-6 rounded-full border-2 flex items-center justify-center mt-1 transition-all duration-200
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
                      <div className="flex items-center space-x-2 mb-2">
                        <Clock className="h-4 w-4 text-primary-600" />
                        <h3 className="text-lg font-semibold text-poetry-ink">
                          {moment.title}
                        </h3>
                      </div>
                      <p className="text-sm text-gray-600 leading-relaxed">
                        {moment.description}
                      </p>
                    </div>
                  </div>

                  {isSelected && (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setExpandedMoment(isExpanded ? null : moment.id);
                      }}
                      className="p-2 text-primary-600 hover:bg-primary-100 rounded-lg transition-colors duration-200 ml-2"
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
                        Share your personal experience:
                      </label>
                      <button
                        onClick={() => setExpandedMoment(null)}
                        className="p-1 text-primary-600 hover:bg-primary-100 rounded-lg"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                    <textarea
                      value={state.momentDescriptions[moment.id] || ''}
                      onChange={(e) => handleDescriptionUpdate(moment.id, e.target.value)}
                      placeholder={`Describe your experience with "${moment.title.toLowerCase()}"...`}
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
          {state.selectedMoments.length > 0 && (
            <p className="text-sm text-green-600 font-medium mb-2">
              ✓ {state.selectedMoments.length} moment{state.selectedMoments.length > 1 ? 's' : ''} selected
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