import React from 'react';
import { useApp } from '../contexts/AppContext';
import TopicSelection from './steps/TopicSelection';
import EmotionSelection from './steps/EmotionSelection';
import MomentSelection from './steps/MomentSelection';
import RhymeSelection from './steps/RhymeSelection';
import PhraseSelection from './steps/PhraseSelection';
import ThemeSelection from './steps/ThemeSelection';
import WritingInterface from './writing/WritingInterface';
import PoemLibrary from './poems/PoemLibrary';
import AIWritingInterface from './writing/AIWritingInterface';

export default function StepRenderer() {
  const { state } = useApp();

// Update the mode handling section:
if (state.writingMode === 'manual') {
  return <WritingInterface />;
}

if (state.writingMode === 'ai') {
  return <AIWritingInterface />;
}

if (state.writingMode === 'library') {
  return <PoemLibrary />;
}

    // here can add writingMode == ai....
  //  ------------------------------------------

  // Otherwise, show the current step
  const renderStep = () => {
    switch (state.currentStep) {
      case 1:
        return <TopicSelection />;
      case 2:
        return <EmotionSelection />;
      case 3:
        return <MomentSelection />;
      case 4:
        return <RhymeSelection />;
      case 5:
        return <PhraseSelection />;
      case 6:
        return <ThemeSelection />;
      default:
        return <TopicSelection />;
    }
  };

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="animate-fade-in">
        {renderStep()}
      </div>
    </main>
  );
}