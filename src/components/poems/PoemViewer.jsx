import React, { useState } from 'react';
import { 
  ArrowLeft, Edit3, Trash2, Download, Share2, 
  Calendar, Hash, Heart, Clock, Copy, Check, FileText 
} from 'lucide-react';
import PDFExportModal from './PDFExportModal';

export default function PoemViewer({ poem, onBack, onEdit, onDelete }) {
  const [copied, setCopied] = useState(false);
  const [showPDFExport, setShowPDFExport] = useState(false);

  const formatDate = (timestamp) => {
    return new Date(timestamp).toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const handleCopyToClipboard = async () => {
    const textToCopy = `${poem.title}\n\n${poem.content}`;
    try {
      await navigator.clipboard.writeText(textToCopy);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  const handleDownload = () => {
    const content = `${poem.title || 'Untitled Poem'}\n\n${poem.content}\n\n---\nCreated with PoemEase\n${formatDate(poem.timestamp)}`;
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${(poem.title || 'poem').replace(/[^a-z0-9]/gi, '_').toLowerCase()}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const wordCount = poem.content.trim() ? poem.content.trim().split(/\s+/).length : 0;
  const lineCount = poem.content.split('\n').length;

  return (
    <>
      <div className="min-h-screen bg-gradient-to-br from-stone-50 to-stone-100">
        {/* Header */}
        <div className="bg-white/80 backdrop-blur-sm shadow-sm border-b border-gray-200 sticky top-0 z-40">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16">
              <div className="flex items-center space-x-4">
                <button
                  onClick={onBack}
                  className="p-2 text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-lg transition-colors duration-200"
                >
                  <ArrowLeft className="h-5 w-5" />
                </button>
                <div>
                  <h1 className="text-lg font-semibold text-gray-900">Viewing Poem</h1>
                  <p className="text-sm text-gray-500">Read-only mode</p>
                </div>
              </div>

              <div className="flex items-center space-x-2">
                <button
                  onClick={handleCopyToClipboard}
                  className="flex items-center space-x-2 px-3 py-2 text-sm text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-lg transition-colors duration-200"
                >
                  {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                  <span>{copied ? 'Copied!' : 'Copy'}</span>
                </button>

                {/* PDF Export Button */}
                <button
                  onClick={() => setShowPDFExport(true)}
                  className="flex items-center space-x-2 px-3 py-2 text-sm text-orange-600 hover:text-orange-800 hover:bg-orange-100 rounded-lg transition-colors duration-200"
                >
                  <FileText className="h-4 w-4" />
                  <span>PDF</span>
                </button>
                
                <button
                  onClick={handleDownload}
                  className="flex items-center space-x-2 px-3 py-2 text-sm text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-lg transition-colors duration-200"
                >
                  <Download className="h-4 w-4" />
                  <span>TXT</span>
                </button>
                
                <button
                  onClick={onEdit}
                  className="flex items-center space-x-2 px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200"
                >
                  <Edit3 className="h-4 w-4" />
                  <span>Edit</span>
                </button>
                
                <button
                  onClick={onDelete}
                  className="flex items-center space-x-2 px-3 py-2 text-red-600 hover:text-red-800 hover:bg-red-100 rounded-lg transition-colors duration-200"
                >
                  <Trash2 className="h-4 w-4" />
                  <span>Delete</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Rest of the component remains the same... */}
        {/* Main Content */}
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Poem Content */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden">
                <div className="p-8 lg:p-12">
                  {/* Title */}
                  <div className="text-center mb-8">
                    <h1 className="text-3xl font-elegant font-bold text-gray-900 mb-2">
                      {poem.title || 'Untitled Poem'}
                    </h1>
                    <div className="w-24 h-px bg-gradient-to-r from-primary-400 to-primary-600 mx-auto"></div>
                  </div>

                  {/* Poem Text */}
                  <div className="prose prose-lg max-w-none">
                    <div className="font-serif text-lg leading-relaxed text-gray-800 whitespace-pre-wrap">
                      {poem.content || 'No content available.'}
                    </div>
                  </div>

                  {/* Signature */}
                  <div className="mt-12 pt-6 border-t border-gray-200 text-right">
                    <p className="text-sm text-gray-500 italic">
                      Written on {formatDate(poem.timestamp)}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Sidebar with all the existing content... */}
            <div className="space-y-6">
              {/* Stats Card */}
              <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Statistics</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Lines</span>
                    <span className="font-medium text-gray-900">{lineCount}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Words</span>
                    <span className="font-medium text-gray-900">{wordCount}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Characters</span>
                    <span className="font-medium text-gray-900">{poem.content.length}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Reading time</span>
                    <span className="font-medium text-gray-900">
                      {Math.max(1, Math.ceil(wordCount / 200))} min
                    </span>
                  </div>
                </div>
              </div>

              {/* Creation Details */}
              <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Details</h3>
                <div className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <Calendar className="h-5 w-5 text-gray-400 mt-0.5" />
                    <div>
                      <p className="text-sm font-medium text-gray-900">Created</p>
                      <p className="text-sm text-gray-600">{formatDate(poem.timestamp)}</p>
                    </div>
                  </div>
                  
                  {poem.selections?.topic && (
                    <div className="flex items-start space-x-3">
                      <Hash className="h-5 w-5 text-gray-400 mt-0.5" />
                      <div>
                        <p className="text-sm font-medium text-gray-900">Topic</p>
                        <p className="text-sm text-gray-600 capitalize">
                          {poem.selections.topic.replace('_', ' ')}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Inspirations Used */}
              {poem.selections && (
                <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Inspirations Used</h3>
                  <div className="space-y-4">
                    {poem.selections.emotions?.length > 0 && (
                      <div>
                        <div className="flex items-center space-x-2 mb-2">
                          <Heart className="h-4 w-4 text-rose-500" />
                          <span className="text-sm font-medium text-gray-900">Emotions</span>
                        </div>
                        <div className="flex flex-wrap gap-1">
                          {poem.selections.emotions.map((emotion, index) => (
                            <span
                              key={index}
                              className="inline-block px-2 py-1 text-xs bg-rose-100 text-rose-700 rounded-full"
                            >
                              {emotion}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    {poem.selections.moments?.length > 0 && (
                      <div>
                        <div className="flex items-center space-x-2 mb-2">
                          <Clock className="h-4 w-4 text-blue-500" />
                          <span className="text-sm font-medium text-gray-900">Moments</span>
                        </div>
                        <div className="flex flex-wrap gap-1">
                          {poem.selections.moments.map((moment, index) => (
                            <span
                              key={index}
                              className="inline-block px-2 py-1 text-xs bg-blue-100 text-blue-700 rounded-full"
                            >
                              {moment.replace('_', ' ')}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    {poem.selections.rhymes?.length > 0 && (
                      <div>
                        <div className="flex items-center space-x-2 mb-2">
                          <Hash className="h-4 w-4 text-purple-500" />
                          <span className="text-sm font-medium text-gray-900">Words Used</span>
                                                </div>
                        <div className="flex flex-wrap gap-1">
                          {poem.selections.rhymes.slice(0, 6).map((word, index) => (
                            <span
                              key={index}
                              className="inline-block px-2 py-1 text-xs bg-purple-100 text-purple-700 rounded-full"
                            >
                              {word}
                            </span>
                          ))}
                          {poem.selections.rhymes.length > 6 && (
                            <span className="inline-block px-2 py-1 text-xs bg-gray-100 text-gray-600 rounded-full">
                              +{poem.selections.rhymes.length - 6} more
                            </span>
                          )}
                        </div>
                      </div>
                    )}

                    {poem.selections.phrases?.length > 0 && (
                      <div>
                        <div className="flex items-center space-x-2 mb-2">
                          <Share2 className="h-4 w-4 text-indigo-500" />
                          <span className="text-sm font-medium text-gray-900">Phrases</span>
                        </div>
                        <div className="space-y-1">
                          {poem.selections.phrases.slice(0, 3).map((phrase, index) => (
                            <p key={index} className="text-xs text-gray-600 italic">
                              "{phrase.length > 50 ? phrase.substring(0, 50) + '...' : phrase}"
                            </p>
                          ))}
                          {poem.selections.phrases.length > 3 && (
                            <p className="text-xs text-gray-500">
                              +{poem.selections.phrases.length - 3} more phrases used
                            </p>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* PDF Export Modal */}
      <PDFExportModal
        poem={poem}
        isOpen={showPDFExport}
        onClose={() => setShowPDFExport(false)}
      />
    </>
  );
}