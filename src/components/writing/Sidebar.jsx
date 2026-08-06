import React, { useState } from 'react';
import { useApp } from '../../contexts/AppContext';
import { useTheme } from '../../contexts/ThemeContext';
import { 
  Heart, Users, Clock, Hash, Quote, 
  ChevronDown, ChevronRight, Copy,
  Lightbulb, Palette
} from 'lucide-react';

const iconMap = {
  heart: Heart,
  user: Users,
  leaf: Lightbulb,
  'trending-up': Lightbulb,
  'cloud-rain': Users,
  star: Lightbulb,
};

export default function Sidebar({ isOpen, onClose }) {
  const { state } = useApp();
  const { currentTheme } = useTheme();
  const [expandedSections, setExpandedSections] = useState({
    topic: true,
    emotions: true,
    moments: true,
    rhymes: false,
    phrases: false,
  });

  const toggleSection = (section) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
  };

  const selectedTopic = state.contentData.topics.find(t => t.id === state.selectedTopic);
  const selectedEmotions = state.contentData.emotions[state.selectedTopic]?.filter(e => 
    state.selectedEmotions.includes(e.id)
  ) || [];
  const selectedMoments = state.contentData.moments[state.selectedTopic]?.filter(m => 
    state.selectedMoments.includes(m.id)
  ) || [];

  if (!isOpen) return null;

  // Enhanced theme-specific classes
  const getSidebarClass = () => {
    switch (currentTheme.id) {
      case 'dark':
        return 'w-80 h-full bg-slate-800 border-r border-slate-700 flex-shrink-0 transition-all duration-300 flex flex-col';
      case 'vintage':
        return 'w-80 h-full bg-amber-50 border-r border-amber-200 flex-shrink-0 transition-all duration-300 flex flex-col';
      case 'sunset':
        return 'w-80 h-full bg-orange-50 border-r border-orange-200 flex-shrink-0 transition-all duration-300 flex flex-col';
      default:
        return `w-80 h-full ${currentTheme.styles.card} border-r ${currentTheme.styles.border} flex-shrink-0 transition-all duration-300 flex flex-col`;
    }
  };

  const getHeaderBorderClass = () => {
    switch (currentTheme.id) {
      case 'dark':
        return 'border-slate-700';
      case 'vintage':
        return 'border-amber-200';
      case 'sunset':
        return 'border-orange-200';
      default:
        return 'border-gray-200';
    }
  };

  const getHoverClass = () => {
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

  const getDescriptionBgClass = () => {
    switch (currentTheme.id) {
      case 'dark':
        return 'bg-slate-700 bg-opacity-50';
      case 'vintage':
        return 'bg-amber-100 bg-opacity-50';
      case 'sunset':
        return 'bg-orange-100 bg-opacity-50';
      default:
        return 'bg-gray-100 bg-opacity-50';
    }
  };

  return (
    <div className={getSidebarClass()}>
      {/* Fixed Header */}
      <div className={`flex-shrink-0 p-6 border-b ${getHeaderBorderClass()}`}>
        <div className="flex items-center space-x-2">
          <Palette className="h-5 w-5 text-primary-600" />
          <h2 className={`text-lg font-semibold ${currentTheme.styles.text}`}>Your Inspirations</h2>
        </div>
      </div>

      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto overscroll-contain p-6 space-y-6">
        {/* Topic Section */}
        {selectedTopic && (
          <div>
            <div className="flex items-center space-x-2 mb-3">
              <div className="p-2 bg-primary-100 rounded-lg">
                {React.createElement(iconMap[selectedTopic.icon] || Heart, { 
                  className: "h-4 w-4 text-primary-600" 
                })}
              </div>
              <div>
                <h3 className={`font-medium ${currentTheme.styles.text}`}>{selectedTopic.title}</h3>
                <p className={`text-xs ${currentTheme.styles.accent}`}>Main Topic</p>
              </div>
            </div>
            <p className={`text-sm ${currentTheme.styles.accent} ml-10`}>
              {selectedTopic.description}
            </p>
          </div>
        )}

        {/* Emotions Section */}
        {selectedEmotions.length > 0 && (
          <div>
            <button
              onClick={() => toggleSection('emotions')}
              className={`flex items-center justify-between w-full mb-3 text-left ${currentTheme.styles.text}`}
            >
              <div className="flex items-center space-x-2">
                <Heart className="h-4 w-4 text-rose-600" />
                <h3 className="font-medium">Emotions ({selectedEmotions.length})</h3>
              </div>
              {expandedSections.emotions ? 
                <ChevronDown className="h-4 w-4" /> : 
                <ChevronRight className="h-4 w-4" />
              }
            </button>
            
            {expandedSections.emotions && (
              <div className="space-y-3 ml-6">
                {selectedEmotions.map((emotion) => (
                  <div key={emotion.id} className="group">
                    <div className="flex items-center justify-between">
                      <span className={`text-sm font-medium ${currentTheme.styles.text}`}>{emotion.title}</span>
                      <button
                        onClick={() => copyToClipboard(emotion.title)}
                        className={`opacity-0 group-hover:opacity-100 p-1 ${currentTheme.styles.accent} hover:${currentTheme.styles.text} transition-all duration-200`}
                      >
                        <Copy className="h-3 w-3" />
                      </button>
                    </div>
                    {state.emotionDescriptions[emotion.id] && (
                      <p className={`text-xs ${currentTheme.styles.accent} mt-1 italic`}>
                        "{state.emotionDescriptions[emotion.id].substring(0, 80)}..."
                      </p>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Moments Section */}
        {selectedMoments.length > 0 && (
          <div>
            <button
              onClick={() => toggleSection('moments')}
              className={`flex items-center justify-between w-full mb-3 text-left ${currentTheme.styles.text}`}
            >
              <div className="flex items-center space-x-2">
                <Clock className="h-4 w-4 text-blue-600" />
                <h3 className="font-medium">Moments ({selectedMoments.length})</h3>
              </div>
              {expandedSections.moments ? 
                <ChevronDown className="h-4 w-4" /> : 
                <ChevronRight className="h-4 w-4" />
              }
            </button>
            
            {expandedSections.moments && (
              <div className="space-y-3 ml-6">
                {selectedMoments.map((moment) => (
                  <div key={moment.id} className="group">
                    <div className="flex items-center justify-between">
                      <span className={`text-sm font-medium ${currentTheme.styles.text}`}>{moment.title}</span>
                      <button
                        onClick={() => copyToClipboard(moment.title)}
                                                className={`opacity-0 group-hover:opacity-100 p-1 ${currentTheme.styles.accent} hover:${currentTheme.styles.text} transition-all duration-200`}
                      >
                        <Copy className="h-3 w-3" />
                      </button>
                    </div>
                    <p className={`text-xs ${currentTheme.styles.accent} mt-1`}>
                      {moment.description}
                    </p>
                    {state.momentDescriptions[moment.id] && (
                      <p className={`text-xs ${currentTheme.styles.text} mt-1 italic ${getDescriptionBgClass()} p-2 rounded`}>
                        "{state.momentDescriptions[moment.id].substring(0, 100)}..."
                      </p>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Rhymes Section */}
        {state.selectedRhymes.length > 0 && (
          <div>
            <button
              onClick={() => toggleSection('rhymes')}
              className={`flex items-center justify-between w-full mb-3 text-left ${currentTheme.styles.text}`}
            >
              <div className="flex items-center space-x-2">
                <Hash className="h-4 w-4 text-purple-600" />
                <h3 className="font-medium">Words & Rhymes ({state.selectedRhymes.length})</h3>
              </div>
              {expandedSections.rhymes ? 
                <ChevronDown className="h-4 w-4" /> : 
                <ChevronRight className="h-4 w-4" />
              }
            </button>
            
            {expandedSections.rhymes && (
              <div className="ml-6">
                <div className="flex flex-wrap gap-2">
                  {state.selectedRhymes.map((word) => (
                    <button
                      key={word}
                      onClick={() => copyToClipboard(word)}
                      className={`px-2 py-1 rounded text-xs transition-colors duration-200 ${
                        currentTheme.id === 'dark' 
                          ? 'bg-purple-900 text-purple-200 hover:bg-purple-800'
                          : 'bg-purple-100 text-purple-800 hover:bg-purple-200'
                      }`}
                    >
                      {word}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Phrases Section */}
        {state.selectedPhrases.length > 0 && (
          <div>
            <button
              onClick={() => toggleSection('phrases')}
              className={`flex items-center justify-between w-full mb-3 text-left ${currentTheme.styles.text}`}
            >
              <div className="flex items-center space-x-2">
                <Quote className="h-4 w-4 text-indigo-600" />
                <h3 className="font-medium">Phrases ({state.selectedPhrases.length})</h3>
              </div>
              {expandedSections.phrases ? 
                <ChevronDown className="h-4 w-4" /> : 
                <ChevronRight className="h-4 w-4" />
              }
            </button>
            
            {expandedSections.phrases && (
              <div className="space-y-3 ml-6">
                {state.selectedPhrases.map((phrase, index) => (
                  <div key={index} className="group">
                    <div className="flex items-start justify-between">
                      <p className={`text-sm italic ${currentTheme.styles.accent} flex-1`}>
                        "{phrase}"
                      </p>
                      <button
                        onClick={() => copyToClipboard(phrase)}
                        className={`opacity-0 group-hover:opacity-100 p-1 ${currentTheme.styles.accent} hover:${currentTheme.styles.text} transition-all duration-200 flex-shrink-0 ml-2`}
                      >
                        <Copy className="h-3 w-3" />
                      </button>
                    </div>
                    {state.phraseDescriptions[phrase] && (
                      <p className={`text-xs ${currentTheme.styles.accent} mt-1 ${getDescriptionBgClass()} p-2 rounded`}>
                        {state.phraseDescriptions[phrase].substring(0, 100)}...
                      </p>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Fixed Footer */}
      <div className={`flex-shrink-0 border-t ${getHeaderBorderClass()} p-6 space-y-4`}>
        {/* Quick Actions */}
        <div>
          <h3 className={`font-medium text-sm ${currentTheme.styles.accent} mb-3`}>Quick Actions</h3>
          <div className="space-y-2">
            <button
              onClick={() => {
                const allWords = state.selectedRhymes.join(', ');
                copyToClipboard(allWords);
              }}
              className={`w-full text-left px-3 py-2 text-sm ${currentTheme.styles.accent} ${getHoverClass()} rounded-lg transition-colors duration-200`}
            >
              Copy all words
            </button>
            <button
              onClick={() => {
                const allPhrases = state.selectedPhrases.join('\n');
                copyToClipboard(allPhrases);
              }}
              className={`w-full text-left px-3 py-2 text-sm ${currentTheme.styles.accent} ${getHoverClass()} rounded-lg transition-colors duration-200`}
            >
              Copy all phrases
            </button>
          </div>
        </div>

        {/* Writing Tips */}
        <div className={`${
          currentTheme.id === 'dark' 
            ? 'bg-blue-900 bg-opacity-50 border border-blue-800' 
            : 'bg-blue-50'
        } p-3 rounded-lg`}>
          <div className="flex items-center space-x-2 mb-2">
            <Lightbulb className="h-4 w-4 text-blue-600" />
            <h4 className={`font-medium text-sm ${
              currentTheme.id === 'dark' ? 'text-blue-200' : 'text-blue-900'
            }`}>Writing Tip</h4>
          </div>
          <p className={`text-xs ${
            currentTheme.id === 'dark' ? 'text-blue-300' : 'text-blue-700'
          }`}>
            Don't feel pressured to use everything you selected. Let your creativity guide you and use these as inspiration when you need it.
          </p>
        </div>
      </div>
    </div>
  );
}