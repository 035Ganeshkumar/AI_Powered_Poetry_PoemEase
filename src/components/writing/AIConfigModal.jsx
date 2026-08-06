import React, { useState } from 'react';
import { X, Sparkles, AlignLeft, Hash, Heart } from 'lucide-react';
import { useTheme } from '../../contexts/ThemeContext';

export default function AIConfigModal({ isOpen, onClose, onGenerate }) {
  const { currentTheme } = useTheme();
  const [config, setConfig] = useState({
    style: 'free-verse',
    length: 'medium',
    lineCount: '',
    dedication: '',
    additionalPrompt: ''
  });

  const styles = [
    { id: 'free-verse', name: 'Free Verse', description: 'No specific rhyme scheme' },
    { id: 'rhyming', name: 'Rhyming Couplets', description: 'AABB rhyme pattern' },
    { id: 'haiku', name: 'Haiku', description: '5-7-5 syllable pattern' },
    { id: 'sonnet', name: 'Sonnet', description: '14 lines with specific rhyme' },
    { id: 'ghazal', name: 'Ghazal', description: 'Traditional form with couplets' }
  ];

  const lengths = [
    { id: 'short', name: 'Short', description: '8-12 lines' },
    { id: 'medium', name: 'Medium', description: '16-24 lines' },
    { id: 'long', name: 'Long', description: '30+ lines' }
  ];

  const handleGenerate = () => {
    onGenerate(config);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className={`${currentTheme.styles.card} rounded-2xl p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto`}>
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-primary-100 rounded-lg">
              <Sparkles className="h-6 w-6 text-primary-600" />
            </div>
            <h2 className="text-2xl font-semibold">AI Poem Configuration</h2>
          </div>
          <button
            onClick={onClose}
            className={`p-2 rounded-lg hover:bg-gray-100 ${currentTheme.styles.text}`}
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Style Selection */}
        <div className="mb-6">
          <label className="flex items-center space-x-2 text-lg font-medium mb-3">
            <AlignLeft className="h-5 w-5 text-primary-600" />
            <span>Poetic Style</span>
          </label>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {styles.map(style => (
              <button
                key={style.id}
                onClick={() => setConfig({...config, style: style.id})}
                className={`p-4 rounded-lg border-2 text-left transition-all ${
                  config.style === style.id 
                    ? 'border-primary-500 bg-primary-50' 
                    : 'border-gray-200 hover:border-primary-300'
                }`}
              >
                <div className="font-medium">{style.name}</div>
                <div className="text-sm text-gray-600">{style.description}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Length Selection */}
        <div className="mb-6">
          <label className="flex items-center space-x-2 text-lg font-medium mb-3">
            <Hash className="h-5 w-5 text-primary-600" />
            <span>Poem Length</span>
          </label>
          <div className="grid grid-cols-3 gap-3">
            {lengths.map(length => (
              <button
                key={length.id}
                onClick={() => setConfig({...config, length: length.id})}
                className={`p-4 rounded-lg border-2 text-center transition-all ${
                  config.length === length.id 
                    ? 'border-primary-500 bg-primary-50' 
                    : 'border-gray-200 hover:border-primary-300'
                }`}
              >
                <div className="font-medium">{length.name}</div>
                <div className="text-sm text-gray-600">{length.description}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Custom Line Count */}
        <div className="mb-6">
          <label className="block text-lg font-medium mb-2">
            Specific Line Count (optional)
          </label>
          <input
            type="number"
            placeholder="e.g., 20"
            value={config.lineCount}
            onChange={(e) => setConfig({...config, lineCount: e.target.value})}
            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500"
          />
        </div>

        {/* Dedication */}
        <div className="mb-6">
          <label className="flex items-center space-x-2 text-lg font-medium mb-2">
            <Heart className="h-5 w-5 text-primary-600" />
            <span>Dedication (optional)</span>
          </label>
          <input
            type="text"
            placeholder="e.g., For my beloved grandmother..."
            value={config.dedication}
            onChange={(e) => setConfig({...config, dedication: e.target.value})}
            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500"
          />
        </div>

        {/* Additional Instructions */}
        <div className="mb-6">
          <label className="block text-lg font-medium mb-2">
            Additional Instructions (optional)
          </label>
          <textarea
            placeholder="Any specific requirements or themes you'd like to emphasize..."
            value={config.additionalPrompt}
            onChange={(e) => setConfig({...config, additionalPrompt: e.target.value})}
            rows={3}
            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500"
          />
        </div>

        {/* Action Buttons */}
        <div className="flex justify-end space-x-3">
          <button
            onClick={onClose}
            className="px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50"
          >
            Cancel
          </button>
          <button
            onClick={handleGenerate}
            className="px-6 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 flex items-center space-x-2"
          >
            <Sparkles className="h-5 w-5" />
            <span>Generate Poem</span>
          </button>
        </div>
      </div>
    </div>
  );
}