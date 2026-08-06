import React, { useState, useEffect } from 'react';
import { useApp } from '../../contexts/AppContext';
import { 
  Book, Plus, Search, Filter, Calendar, 
  Edit3, Trash2, Download, Eye, ArrowLeft, FileText 
} from 'lucide-react';
import PoemViewer from './PoemViewer';
import PoemEditor from './PoemEditor';
import PDFExportModal from './PDFExportModal';

export default function PoemLibrary() {
  const { dispatch } = useApp();
  const [poems, setPoems] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterBy, setFilterBy] = useState('all'); // all, topic, recent
  const [selectedPoem, setSelectedPoem] = useState(null);
  const [viewMode, setViewMode] = useState('library'); // library, view, edit

// In useEffect and save functions:
useEffect(() => {
  try {
    const savedPoems = JSON.parse(localStorage.getItem('poemease-saved-poems') || '[]');
    setPoems(savedPoems.reverse());
  } catch (error) {
    console.error('Error loading poems:', error);
    setPoems([]);
  }
}, []);

  const handleBackToWriting = () => {
    dispatch({ type: 'SET_WRITING_MODE', payload: 'manual' });
  };

  const handleNewPoem = () => {
    dispatch({ type: 'SET_WRITING_MODE', payload: 'manual' });
  };

  const handleViewPoem = (poem) => {
    setSelectedPoem(poem);
    setViewMode('view');
  };

  const handleEditPoem = (poem) => {
    setSelectedPoem(poem);
    setViewMode('edit');
  };

  const handleDeletePoem = (poemToDelete) => {
    if (window.confirm('Are you sure you want to delete this poem?')) {
      const updatedPoems = poems.filter(poem => poem.timestamp !== poemToDelete.timestamp);
      setPoems(updatedPoems);
      localStorage.setItem('poemease-saved-poems', JSON.stringify([...updatedPoems].reverse()));
    }
  };

const handleSaveEditedPoem = (editedPoem) => {
  const updatedPoems = poems.map(poem => 
    poem.timestamp === editedPoem.timestamp ? editedPoem : poem
  );
  setPoems(updatedPoems);
  // Store in original order (oldest first)
  const chronologicalOrder = [...updatedPoems].reverse();
  localStorage.setItem('poemease-saved-poems', JSON.stringify(chronologicalOrder));
  setViewMode('library');
  setSelectedPoem(null);
};

  const filteredPoems = poems.filter(poem => {
    const matchesSearch = poem.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         poem.content.toLowerCase().includes(searchTerm.toLowerCase());
    
    if (filterBy === 'all') return matchesSearch;
    if (filterBy === 'recent') {
      const oneWeekAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
      return matchesSearch && new Date(poem.timestamp) > oneWeekAgo;
    }
    return matchesSearch && poem.selections?.topic === filterBy;
  });

  // Get unique topics for filter
  const topics = [...new Set(poems.map(poem => poem.selections?.topic).filter(Boolean))];

  if (viewMode === 'view' && selectedPoem) {
    return (
      <PoemViewer 
        poem={selectedPoem} 
        onBack={() => setViewMode('library')}
        onEdit={() => setViewMode('edit')}
        onDelete={() => handleDeletePoem(selectedPoem)}
      />
    );
  }

  if (viewMode === 'edit' && selectedPoem) {
    return (
      <PoemEditor 
        poem={selectedPoem} 
        onSave={handleSaveEditedPoem}
        onCancel={() => setViewMode('library')}
      />
    );
  }

  return (
    <div className="min-h-screen bg-stone-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-100 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-4">
              <button
                onClick={handleBackToWriting}
                className="p-2 text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-lg transition-colors duration-200"
              >
                <ArrowLeft className="h-5 w-5" />
              </button>
              <div className="flex items-center space-x-3">
                <Book className="h-6 w-6 text-primary-600" />
                <div>
                  <h1 className="text-xl font-semibold text-gray-900">Poem Library</h1>
                  <p className="text-sm text-gray-500">{poems.length} poems saved</p>
                </div>
              </div>
            </div>

            <button
              onClick={handleNewPoem}
              className="btn-primary flex items-center space-x-2"
            >
              <Plus className="h-4 w-4" />
              <span>New Poem</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search and Filters */}
        <div className="mb-8">
          <div className="flex flex-col sm:flex-row gap-4">
            {/* Search */}
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search poems by title or content..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary-200 focus:border-primary-300 outline-none"
              />
            </div>

            {/* Filter */}
            <div className="relative">
              <Filter className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
              <select
                value={filterBy}
                onChange={(e) => setFilterBy(e.target.value)}
                className="pl-10 pr-8 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary-200 focus:border-primary-300 outline-none appearance-none bg-white"
              >
                <option value="all">All Poems</option>
                <option value="recent">Recent (7 days)</option>
                {topics.map(topic => (
                  <option key={topic} value={topic} className="capitalize">
                    {topic.replace('_', ' ')}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Poems Grid */}
        {filteredPoems.length === 0 ? (
          <div className="text-center py-16">
            <Book className="h-16 w-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-600 mb-2">
              {poems.length === 0 ? 'No poems yet' : 'No poems match your search'}
            </h3>
            <p className="text-gray-500 mb-6">
              {poems.length === 0 
                ? 'Start writing your first poem to see it here'
                : 'Try adjusting your search terms or filters'
              }
            </p>
            {poems.length === 0 && (
              <button
                onClick={handleNewPoem}
                className="btn-primary"
              >
                Write Your First Poem
              </button>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPoems.map((poem) => (
              <PoemCard
                key={poem.timestamp}
                poem={poem}
                onView={() => handleViewPoem(poem)}
                onEdit={() => handleEditPoem(poem)}
                onDelete={() => handleDeletePoem(poem)}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

// // Then update the PoemCard component to include PDF export:  Updated the PDF export component -------------------------------------
function PoemCard({ poem, onView, onEdit, onDelete }) {
  const [showPDFExport, setShowPDFExport] = useState(false);

  const formatDate = (timestamp) => {
    return new Date(timestamp).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getPreview = (content) => {
    return content.length > 150 ? content.substring(0, 150) + '...' : content;
  };

  const wordCount = poem.content.trim() ? poem.content.trim().split(/\s+/).length : 0;
  const lineCount = poem.content.split('\n').length;

  return (
    <>
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-all duration-300 group">
        <div className="p-6">
          {/* Header */}
          <div className="flex items-start justify-between mb-4">
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-gray-900 mb-1 line-clamp-2">
                {poem.title || 'Untitled Poem'}
              </h3>
              <div className="flex items-center space-x-4 text-xs text-gray-500">
                <span className="flex items-center space-x-1">
                  <Calendar className="h-3 w-3" />
                  <span>{formatDate(poem.timestamp)}</span>
                </span>
                {poem.selections?.topic && (
                  <span className="capitalize bg-primary-100 text-primary-700 px-2 py-1 rounded-full">
                    {poem.selections.topic.replace('_', ' ')}
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Content Preview */}
          <div className="mb-4">
            <p className="text-sm text-gray-600 font-serif leading-relaxed">
              {getPreview(poem.content) || 'No content'}
            </p>
          </div>

          {/* Stats */}
          <div className="flex items-center justify-between text-xs text-gray-500 mb-4 pt-4 border-t border-gray-100">
            <div className="flex space-x-4">
              <span>{lineCount} lines</span>
              <span>{wordCount} words</span>
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center space-x-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
            <button
              onClick={onView}
              className="flex-1 flex items-center justify-center space-x-1 py-2 px-3 text-sm text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-lg transition-colors duration-200"
            >
              <Eye className="h-4 w-4" />
              <span>View</span>
            </button>
            
            <button
              onClick={() => setShowPDFExport(true)}
              className="flex items-center justify-center space-x-1 py-2 px-3 text-sm text-orange-600 hover:text-orange-800 hover:bg-orange-100 rounded-lg transition-colors duration-200"
            >
              <FileText className="h-4 w-4" />
              <span>PDF</span>
            </button>
            
            <button
              onClick={onEdit}
              className="flex items-center justify-center space-x-1 py-2 px-3 text-sm text-blue-600 hover:text-blue-800 hover:bg-blue-100 rounded-lg transition-colors duration-200"
            >
              <Edit3 className="h-4 w-4" />
              <span>Edit</span>
            </button>
            
            <button
              onClick={onDelete}
              className="flex items-center justify-center p-2 text-sm text-red-600 hover:text-red-800 hover:bg-red-100 rounded-lg transition-colors duration-200"
            >
              <Trash2 className="h-4 w-4" />
            </button>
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