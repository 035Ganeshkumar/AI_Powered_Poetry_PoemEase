import React, { useState } from 'react';
import { X, Download, Eye, FileText, BookOpen, CreditCard } from 'lucide-react';
import { pdfExporter } from '../../utils/pdfExport';

export default function PDFExportModal({ poem, isOpen, onClose }) {
  const [selectedTheme, setSelectedTheme] = useState('classic');
  const [selectedLayout, setSelectedLayout] = useState('standard');
  const [includeStats, setIncludeStats] = useState(true);
  const [includeInspirations, setIncludeInspirations] = useState(true);
  const [isExporting, setIsExporting] = useState(false);

  if (!isOpen) return null;

  const themes = [
    { id: 'classic', name: 'Classic', description: 'Traditional serif fonts with elegant styling' },
    { id: 'modern', name: 'Modern', description: 'Clean sans-serif fonts with contemporary look' },
    { id: 'vintage', name: 'Vintage', description: 'Warm cream background with classic typography' },
    { id: 'minimalist', name: 'Minimalist', description: 'Simple, clean design with maximum focus on content' }
  ];

  const layouts = [
    { 
      id: 'standard', 
      name: 'Standard', 
      icon: FileText, 
      description: 'Full-featured layout with stats and inspirations' 
    },
    { 
      id: 'booklet', 
      name: 'Booklet', 
      icon: BookOpen, 
      description: 'Artistic layout with decorative borders and center alignment' 
    },
    { 
      id: 'card', 
      name: 'Card', 
      icon: CreditCard, 
      description: 'Compact card format perfect for printing or sharing' 
    }
  ];

  const handleExport = async () => {
    setIsExporting(true);
    try {
      await pdfExporter.savePDF(poem, {
        theme: selectedTheme,
        layout: selectedLayout,
        includeStats,
        includeInspirations
      });
    } catch (error) {
      console.error('Export failed:', error);
      alert('Export failed. Please try again.');
    }
    setIsExporting(false);
    onClose();
  };

  const handlePreview = async () => {
    try {
      const pdf = await pdfExporter.generatePDF(poem, {
        theme: selectedTheme,
        layout: selectedLayout,
        includeStats,
        includeInspirations
      });
      
      // Open in new window for preview
      const pdfBlob = pdf.output('blob');
      const url = URL.createObjectURL(pdfBlob);
      window.open(url, '_blank');
    } catch (error) {
      console.error('Preview failed:', error);
      alert('Preview failed. Please try again.');
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Export to PDF</h2>
            <p className="text-gray-600 mt-1">Customize your poem's appearance</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors duration-200"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Settings Panel */}
            <div className="space-y-6">
              {/* Theme Selection */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Choose Theme</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {themes.map((theme) => (
                    <button
                      key={theme.id}
                      onClick={() => setSelectedTheme(theme.id)}
                      className={`p-4 rounded-xl border-2 text-left transition-all duration-200 ${
                        selectedTheme === theme.id
                          ? 'border-primary-500 bg-primary-50'
                          : 'border-gray-200 hover:border-primary-300 hover:bg-primary-25'
                      }`}
                    >
                      <div className="font-medium text-gray-900">{theme.name}</div>
                      <div className="text-sm text-gray-600 mt-1">{theme.description}</div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Layout Selection */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Choose Layout</h3>
                <div className="space-y-3">
                                    {layouts.map((layout) => {
                    const IconComponent = layout.icon;
                    return (
                      <button
                        key={layout.id}
                        onClick={() => setSelectedLayout(layout.id)}
                        className={`w-full p-4 rounded-xl border-2 text-left transition-all duration-200 ${
                          selectedLayout === layout.id
                            ? 'border-primary-500 bg-primary-50'
                            : 'border-gray-200 hover:border-primary-300 hover:bg-primary-25'
                        }`}
                      >
                        <div className="flex items-center space-x-3">
                          <IconComponent className="h-6 w-6 text-primary-600" />
                          <div className="flex-1">
                            <div className="font-medium text-gray-900">{layout.name}</div>
                            <div className="text-sm text-gray-600 mt-1">{layout.description}</div>
                          </div>
                          {selectedLayout === layout.id && (
                            <div className="text-primary-500">
                              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                              </svg>
                            </div>
                          )}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Additional Options */}
              {selectedLayout === 'standard' && (
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">Additional Options</h3>
                  <div className="space-y-3">
                    <label className="flex items-center space-x-3">
                      <input
                        type="checkbox"
                        checked={includeStats}
                        onChange={(e) => setIncludeStats(e.target.checked)}
                        className="w-4 h-4 text-primary-600 bg-gray-100 border-gray-300 rounded focus:ring-primary-500 focus:ring-2"
                      />
                      <div>
                        <span className="font-medium text-gray-900">Include Statistics</span>
                        <p className="text-sm text-gray-600">Word count, line count, reading time</p>
                      </div>
                    </label>

                    <label className="flex items-center space-x-3">
                      <input
                        type="checkbox"
                        checked={includeInspirations}
                        onChange={(e) => setIncludeInspirations(e.target.checked)}
                        className="w-4 h-4 text-primary-600 bg-gray-100 border-gray-300 rounded focus:ring-primary-500 focus:ring-2"
                      />
                      <div>
                        <span className="font-medium text-gray-900">Include Inspirations</span>
                        <p className="text-sm text-gray-600">Show emotions, moments, and words used</p>
                      </div>
                    </label>
                  </div>
                </div>
              )}
            </div>

            {/* Preview Panel */}
            <div className="bg-gray-50 rounded-xl p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Preview</h3>
              
              {/* Mock preview based on selections */}
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 min-h-[400px]">
                <div className="text-center mb-6">
                  <h4 className={`text-xl font-bold mb-2 ${
                    selectedTheme === 'vintage' ? 'text-amber-900' :
                    selectedTheme === 'modern' ? 'text-gray-900' :
                    'text-gray-800'
                  }`}>
                    {poem.title || 'Untitled Poem'}
                  </h4>
                  {selectedLayout === 'booklet' && (
                    <div className="w-16 h-px bg-primary-400 mx-auto"></div>
                  )}
                </div>

                <div className={`text-sm ${
                  selectedLayout === 'booklet' ? 'text-center' : 'text-left'
                } ${
                  selectedTheme === 'vintage' ? 'text-amber-800' :
                  selectedTheme === 'modern' ? 'text-gray-800' :
                  'text-gray-700'
                }`}>
                  {poem.content.split('\n').slice(0, 6).map((line, index) => (
                    <p key={index} className="mb-2 font-serif">
                      {line || '\u00A0'}
                    </p>
                  ))}
                  {poem.content.split('\n').length > 6 && (
                    <p className="text-gray-400 italic">... and more</p>
                  )}
                </div>

                {/* Preview additional sections */}
                {selectedLayout === 'standard' && includeStats && (
                  <div className="mt-6 pt-4 border-t border-gray-200">
                    <p className="text-xs font-semibold text-primary-600 mb-2">STATISTICS</p>
                    <div className="text-xs text-gray-600 space-y-1">
                      <p>Lines: {poem.content.split('\n').length}</p>
                      <p>Words: {poem.content.trim().split(/\s+/).length}</p>
                      <p>Reading time: ~{Math.ceil(poem.content.trim().split(/\s+/).length / 200)} min</p>
                    </div>
                  </div>
                )}

                {selectedLayout === 'standard' && includeInspirations && poem.selections && (
                  <div className="mt-4 pt-4 border-t border-gray-200">
                    <p className="text-xs font-semibold text-primary-600 mb-2">INSPIRATIONS USED</p>
                    <div className="text-xs text-gray-600">
                      {poem.selections.topic && (
                        <p>Topic: {poem.selections.topic.replace('_', ' ').toUpperCase()}</p>
                      )}
                      {poem.selections.emotions?.length > 0 && (
                        <p>Emotions: {poem.selections.emotions.slice(0, 3).join(', ')}</p>
                      )}
                    </div>
                  </div>
                )}

                <div className="mt-6 pt-4 border-t border-gray-200 text-right">
                  <p className="text-xs text-gray-400">
                    Created with IzziPoem • {new Date(poem.timestamp).toLocaleDateString()}
                  </p>
                </div>
              </div>

              {/* Theme indicator */}
              <div className="mt-3 text-center">
                <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${
                  selectedTheme === 'classic' ? 'bg-blue-100 text-blue-800' :
                  selectedTheme === 'modern' ? 'bg-green-100 text-green-800' :
                  selectedTheme === 'vintage' ? 'bg-amber-100 text-amber-800' :
                  'bg-gray-100 text-gray-800'
                }`}>
                  {themes.find(t => t.id === selectedTheme)?.name} Theme • {layouts.find(l => l.id === selectedLayout)?.name} Layout
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between p-6 bg-gray-50 rounded-b-2xl">
          <div className="text-sm text-gray-600">
            <p>💡 <strong>Tip:</strong> Use preview to see how your PDF will look before downloading</p>
          </div>
          
          <div className="flex items-center space-x-3">
            <button
              onClick={handlePreview}
              className="flex items-center space-x-2 px-4 py-2 text-gray-600 hover:text-gray-800 hover:bg-gray-200 rounded-lg transition-colors duration-200"
            >
              <Eye className="h-4 w-4" />
              <span>Preview</span>
            </button>
            
            <button
              onClick={onClose}
              className="flex items-center space-x-2 px-4 py-2 text-gray-600 hover:text-gray-800 hover:bg-gray-200 rounded-lg transition-colors duration-200"
            >
              Cancel
            </button>
            
            <button
              onClick={handleExport}
              disabled={isExporting}
              className={`flex items-center space-x-2 px-6 py-2 rounded-lg transition-colors duration-200 ${
                isExporting
                  ? 'bg-gray-400 text-white cursor-not-allowed'
                  : 'bg-primary-500 text-white hover:bg-primary-600'
              }`}
            >
              <Download className="h-4 w-4" />
              <span>{isExporting ? 'Exporting...' : 'Export PDF'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}