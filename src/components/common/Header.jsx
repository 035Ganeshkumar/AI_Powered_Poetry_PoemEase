import React from 'react';
import { Feather, Heart, Book } from 'lucide-react';
import { useApp } from '../../contexts/AppContext';

export default function Header() {
  const { state, dispatch } = useApp(); // Add 'state' here

  const handleLibraryAccess = () => {
    dispatch({ type: 'SET_WRITING_MODE', payload: 'library' });
  };

  return (
    <header className="bg-white shadow-sm border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-3">
            <div className="bg-primary-500 p-2 rounded-xl">
              <Feather className="h-6 w-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-elegant font-bold text-gray-900">
                IzziPoem
              </h1>
              <p className="text-sm text-gray-500 -mt-1">
                Your Poetry Writing Assistant
              </p>
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            {/* Show "My Poems" on step 6 (Theme Selection) OR when in writing mode */}
            {/* we can add the  state.writingMode in the below to add the my poem section*/}
            {(state.currentStep === 6) && (
              <button
                onClick={handleLibraryAccess}
                className="flex items-center space-x-2 px-3 py-2 text-sm text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-lg transition-colors duration-200"
              >
                <Book className="h-4 w-4" />
                <span className="hidden sm:inline">My Poems</span>
              </button>
            )}
            
            <div className="flex items-center space-x-2 text-sm text-gray-500">
              <span>Made with</span>
              <Heart className="h-4 w-4 text-red-500 fill-current" />
              <span>for poets</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}