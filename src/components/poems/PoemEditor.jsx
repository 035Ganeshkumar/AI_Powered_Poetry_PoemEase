import React, { useState, useRef, useEffect } from 'react';
import { 
  ArrowLeft, Save, X, Eye, Type, Palette 
} from 'lucide-react';

export default function PoemEditor({ poem, onSave, onCancel }) {
  const [title, setTitle] = useState(poem.title || '');
  const [content, setContent] = useState(poem.content || '');
  const [isPreviewMode, setIsPreviewMode] = useState(false);
  const [hasChanges, setHasChanges] = useState(false);
  const textareaRef = useRef(null);

  // Auto-resize textarea
  useEffect(() => {
    const textarea = textareaRef.current;
    if (textarea) {
      textarea.style.height = 'auto';
      textarea.style.height = `${textarea.scrollHeight}px`;
    }
  }, [content]);

  // Track changes
  useEffect(() => {
    setHasChanges(title !== (poem.title || '') || content !== (poem.content || ''));
  }, [title, content, poem]);

  const handleSave = () => {
    if (!title.trim() && !content.trim()) {
      alert('Please add a title or content before saving.');
      return;
    }

    const updatedPoem = {
      ...poem,
      title: title.trim() || 'Untitled Poem',
      content: content.trim(),
      lastModified: new Date().toISOString()
    };

    onSave(updatedPoem);
  };

  const handleCancel = () => {
    if (hasChanges && !window.confirm('You have unsaved changes. Are you sure you want to cancel?')) {
      return;
    }
    onCancel();
  };

  const wordCount = content.trim() ? content.trim().split(/\s+/).length : 0;
  const lineCount = content.split('\n').length;
  const charCount = content.length;

  return (
    <div className="min-h-screen bg-stone-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-100 sticky top-0 z-40">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-4">
              <button
                onClick={handleCancel}
                className="p-2 text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-lg transition-colors duration-200"
              >
                <ArrowLeft className="h-5 w-5" />
              </button>
              <div>
                <h1 className="text-lg font-semibold text-gray-900">Edit Poem</h1>
                <p className="text-sm text-gray-500">
                  {hasChanges ? 'Unsaved changes' : 'No changes'}
                </p>
              </div>
            </div>

            <div className="flex items-center space-x-2">
              {/* Preview Toggle */}
              <button
                onClick={() => setIsPreviewMode(!isPreviewMode)}
                className={`flex items-center space-x-2 px-3 py-2 text-sm rounded-lg transition-colors duration-200 ${
                  isPreviewMode 
                    ? 'bg-blue-100 text-blue-700' 
                    : 'text-gray-600 hover:text-gray-800 hover:bg-gray-100'
                }`}
              >
                {isPreviewMode ? <Type className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                <span>{isPreviewMode ? 'Edit' : 'Preview'}</span>
              </button>

              {/* Cancel */}
              <button
                onClick={handleCancel}
                className="flex items-center space-x-2 px-3 py-2 text-sm text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-lg transition-colors duration-200"
              >
                <X className="h-4 w-4" />
                <span>Cancel</span>
              </button>

              {/* Save */}
              <button
                onClick={handleSave}
                disabled={!hasChanges}
                className={`flex items-center space-x-2 px-4 py-2 text-sm rounded-lg transition-colors duration-200 ${
                  hasChanges
                    ? 'bg-primary-500 text-white hover:bg-primary-600'
                    : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                }`}
              >
                <Save className="h-4 w-4" />
                <span>Save Changes</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Editor/Preview Area */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden">
              {isPreviewMode ? (
                /* Preview Mode */
                <div className="p-8 lg:p-12">
                  <div className="text-center mb-8">
                    <h1 className="text-3xl font-elegant font-bold text-gray-900 mb-2">
                      {title || 'Untitled Poem'}
                    </h1>
                    <div className="w-24 h-px bg-gradient-to-r from-primary-400 to-primary-600 mx-auto"></div>
                  </div>
                  
                  <div className="prose prose-lg max-w-none">
                    <div className="font-serif text-lg leading-relaxed text-gray-800 whitespace-pre-wrap">
                      {content || 'Start writing your poem...'}
                    </div>
                  </div>
                </div>
              ) : (
                /* Edit Mode */
                <div className="p-8 lg:p-12">
                  {/* Title Input */}
                  <div className="text-center mb-8">
                    <input
                      type="text"
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      placeholder="Enter poem title..."
                      className="text-3xl font-elegant font-bold text-gray-900 bg-transparent border-b-2 border-gray-200 focus:border-primary-500 outline-none text-center w-full pb-2"
                    />
                    <div className="w-24 h-px bg-gradient-to-r from-primary-400 to-primary-600 mx-auto mt-4"></div>
                  </div>

                  {/* Content Textarea */}
                  <textarea
                    ref={textareaRef}
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    placeholder="Write your poem here...

Let the words flow naturally,
Line by line,
Verse by verse..."
                    className="w-full min-h-[400px] resize-none outline-none bg-transparent text-lg leading-relaxed font-serif text-gray-800 placeholder-gray-400"
                    style={{ lineHeight: '1.75' }}
                  />
                </div>
              )}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Writing Stats */}
            <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Writing Stats</h3>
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
                  <span className="font-medium text-gray-900">{charCount}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Reading time</span>
                  <span className="font-medium text-gray-900">
                    {Math.max(1, Math.ceil(wordCount / 200))} min
                  </span>
                </div>
              </div>
            </div>

            {/* Original Creation Info */}
            <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Original Info</h3>
              <div className="space-y-3 text-sm">
                <div>
                  <span className="text-gray-600">Created:</span>
                  <p className="text-gray-900 mt-1">
                    {new Date(poem.timestamp).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit'
                    })}
                  </p>
                </div>
                {poem.lastModified && poem.lastModified !== poem.timestamp && (
                  <div>
                    <span className="text-gray-600">Last modified:</span>
                    <p className="text-gray-900 mt-1">
                      {new Date(poem.lastModified).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit'
                      })}
                    </p>
                  </div>
                )}
                {poem.selections?.topic && (
                  <div>
                    <span className="text-gray-600">Topic:</span>
                    <p className="text-gray-900 mt-1 capitalize">
                      {poem.selections.topic.replace('_', ' ')}
                    </p>
                  </div>
                                )}
              </div>
            </div>

            {/* Writing Tips */}
            <div className="bg-blue-50 rounded-2xl border border-blue-200 p-6">
              <div className="flex items-center space-x-2 mb-3">
                <Palette className="h-5 w-5 text-blue-600" />
                <h4 className="font-medium text-blue-900">Editing Tips</h4>
              </div>
              <div className="space-y-2 text-sm text-blue-700">
                <p>• Use the preview mode to see how your poem looks</p>
                <p>• Changes are automatically tracked</p>
                <p>• Press Ctrl/Cmd + S to save quickly... Coming Soon</p>
                <p>• Take breaks to get fresh perspective</p>
              </div>
            </div>

            {/* Auto-save Status */}
            <div className="bg-green-50 rounded-xl border border-green-200 p-4">
              <div className="flex items-center space-x-2">
                <div className={`w-2 h-2 rounded-full ${hasChanges ? 'bg-yellow-400' : 'bg-green-400'}`}></div>
                <span className="text-sm text-green-700">
                  {hasChanges ? 'Unsaved changes' : 'All changes saved'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
              