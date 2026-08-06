import { useApp } from '../contexts/AppContext';

export function useStepNavigation() {
  const { state, nextStep, prevStep, goToStep } = useApp();

  const canGoNext = () => {
    switch (state.currentStep) {
      case 1: // Topic Selection
        return state.selectedTopic !== null;
      case 2: // Emotions
        return state.selectedEmotions.length > 0;
      case 3: // Moments
        return state.selectedMoments.length > 0;
      case 4: // Rhymes
        return state.selectedRhymes.length > 0;
      case 5: // Phrases
        return state.selectedPhrases.length > 0;
      case 6: // Theme
        return state.selectedTheme !== null;
      default:
        return true;
    }
  };

  const canGoPrev = () => {
    return state.currentStep > 1;
  };

  const getStepTitle = () => {
    const titles = {
      1: 'Choose Your Topic',
      2: 'Select Emotions',
      3: 'Pick Moments',
      4: 'Find Rhymes',
      5: 'Choose Phrases',
      6: 'Select Theme'
    };
    return titles[state.currentStep] || '';
  };

  const getStepDescription = () => {
    const descriptions = {
      1: 'What would you like to write about today?',
      2: 'Which emotions resonate with your experience?',
      3: 'What moments or situations inspire you?',
      4: 'Select words and rhymes that speak to you',
      5: 'Choose phrases that capture your feelings',
      6: 'Pick a theme for your writing space'
    };
    return descriptions[state.currentStep] || '';
  };

  return {
    canGoNext: canGoNext(),
    canGoPrev: canGoPrev(),
    nextStep,
    prevStep,
    goToStep,
    currentStep: state.currentStep,
    totalSteps: state.totalSteps,
    stepTitle: getStepTitle(),
    stepDescription: getStepDescription(),
    progress: (state.currentStep / state.totalSteps) * 100
  };
}