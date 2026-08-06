import React from 'react';
import { AppProvider } from './contexts/AppContext';
import { ThemeProvider } from './contexts/ThemeContext';
import Header from './components/common/Header';
import Footer from './components/common/Footer';
import ProgressBar from './components/common/ProgressBar';
import StepRenderer from './components/StepRenderer';

function AppContent() {
  return (
    <div className="min-h-screen bg-poetry-cream flex flex-col">
      <Header />
      <div className="flex-grow">
        <ProgressBar />
        <StepRenderer />
      </div>
      <Footer />
    </div>
  );
}

function App() {
  return (
    <AppProvider>
      <ThemeProvider>
        <AppContent />
      </ThemeProvider>
    </AppProvider>
  );
}

export default App;