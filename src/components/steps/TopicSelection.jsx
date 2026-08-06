import React from 'react';
import { useApp } from '../../contexts/AppContext';
import { useStepNavigation } from '../../hooks/useStepNavigation';
import { Heart, User, Leaf, TrendingUp, CloudRain, Star, ChevronRight, ChevronLeft } from 'lucide-react';

const iconMap = {
  heart: Heart,
  user: User,
  leaf: Leaf,
  'trending-up': TrendingUp,
  'cloud-rain': CloudRain,
  star: Star,
};

const colorMap = {
  rose: 'border-rose-200 hover:border-rose-300 bg-rose-50 hover:bg-rose-100 text-rose-900',
  blue: 'border-blue-200 hover:border-blue-300 bg-blue-50 hover:bg-blue-100 text-blue-900',
  green: 'border-green-200 hover:border-green-300 bg-green-50 hover:bg-green-100 text-green-900',
  purple: 'border-purple-200 hover:border-purple-300 bg-purple-50 hover:bg-purple-100 text-purple-900',
  gray: 'border-gray-200 hover:border-gray-300 bg-gray-50 hover:bg-gray-100 text-gray-900',
  yellow: 'border-yellow-200 hover:border-yellow-300 bg-yellow-50 hover:bg-yellow-100 text-yellow-900',
};



const getIconColor = (color, isSelected) => {
  if (!isSelected) return 'text-gray-600';
  
  const colors = {
    rose: 'text-rose-600',
    blue: 'text-blue-600', 
    green: 'text-green-600',
    purple: 'text-purple-600',
    gray: 'text-gray-600',
    yellow: 'text-yellow-600'
  };
  
  return colors[color] || 'text-gray-600';
};


export default function TopicSelection() {
  const { state, dispatch } = useApp();
  const { stepTitle, stepDescription, canGoNext, nextStep, canGoPrev, prevStep } = useStepNavigation();

  const handleTopicSelect = (topicId) => {
    dispatch({ type: 'SELECT_TOPIC', payload: topicId });
  };

  const topics = state.contentData.topics;

  return (
    <div className="max-w-4xl mx-auto">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-elegant font-bold text-poetry-ink mb-4">
          {stepTitle}
        </h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          {stepDescription}
        </p>
      </div>

      {/* Topics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
        {topics.map((topic) => {
          const IconComponent = iconMap[topic.icon];
          const isSelected = state.selectedTopic === topic.id;
          
          return (
            <div
              key={topic.id}
              onClick={() => handleTopicSelect(topic.id)}
              className={`
                cursor-pointer rounded-2xl border-2 p-6 transition-all duration-300 transform hover:scale-105 hover:shadow-lg
                ${isSelected 
                  ? `${colorMap[topic.color]} ring-2 ring-primary-200 shadow-lg` 
                  : 'border-gray-200 hover:border-gray-300 bg-white hover:bg-gray-50'
                }
              `}
            >
              <div className="flex flex-col items-center text-center">
                <div className={`p-4 rounded-full mb-4 ${
                  isSelected ? 'bg-white bg-opacity-80' : 'bg-gray-100'
                }`}>
                  <IconComponent 
                   className={`h-8 w-8 ${getIconColor(topic.color, isSelected)}`}
                  />
                </div>
                
                <h3 className="text-xl font-semibold mb-2">
                  {topic.title}
                </h3>
                
                <p className={`text-sm ${isSelected ? 'opacity-90' : 'text-gray-600'}`}>
                  {topic.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Navigation */}
      <div className="flex justify-between items-center">
        <button
          onClick={prevStep}
          disabled={!canGoPrev}
          className={`
            flex items-center space-x-2 px-6 py-3 rounded-xl font-medium transition-all duration-200
            ${canGoPrev 
              ? 'text-gray-600 hover:text-gray-800 hover:bg-gray-100' 
              : 'text-gray-400 cursor-not-allowed'
            }
          `}
        >
          <ChevronLeft className="h-5 w-5" />
          <span>Previous</span>
        </button>

        <div className="text-center">
          {state.selectedTopic && (
            <p className="text-sm text-green-600 font-medium mb-2">
              ✓ Topic selected: {topics.find(t => t.id === state.selectedTopic)?.title}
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