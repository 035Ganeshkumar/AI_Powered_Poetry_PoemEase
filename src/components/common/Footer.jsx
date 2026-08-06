import React from 'react';
import { Heart,Coffee } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-100 mt-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center">
          <div className="flex items-center justify-center space-x-6 mb-4">
            <div className="flex items-center space-x-2 text-gray-600">
              <span>Built with</span>
              <Heart className="h-4 w-4 text-red-500 fill-current" />
              <span>for poets and writers</span>
            </div>
          </div>
          
          <div className="flex items-center justify-center space-x-6 text-sm text-gray-500">
            <span>© 2024 IzziPoem</span>
            <span>•</span>
            <span>Made with React & Tailwind CSS</span>
            <span>•</span>
            <span>Version 1.0.0</span>
          </div>
          
          <div className="mt-4 text-xs text-gray-400">
            Empowering creativity, one poem at a time
          </div>
        </div>
      </div>
    </footer>
  );
}