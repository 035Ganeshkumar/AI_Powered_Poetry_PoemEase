import React, { createContext, useContext, useReducer, useEffect } from 'react';
import contentData from '../data/content.json';

const AppContext = createContext();

const initialState = {
  currentStep: 1,
  totalSteps: 6,
  selectedTopic: null,
  selectedEmotions: [],
  emotionDescriptions: {},
  selectedMoments: [],
  momentDescriptions: {},
  selectedRhymes: [],
  rhymeDescriptions: {},
  selectedPhrases: [],
  phraseDescriptions: {},
  selectedTheme: 'minimalist',
  writingMode: null, // 'manual' or 'ai'
  contentData: contentData
};

function appReducer(state, action) {
  switch (action.type) {
    case 'SET_STEP':
      return { ...state, currentStep: action.payload };
    
    case 'NEXT_STEP':
      return { 
        ...state, 
        currentStep: Math.min(state.currentStep + 1, state.totalSteps) 
      };
    
    case 'PREV_STEP':
      return { 
        ...state, 
        currentStep: Math.max(state.currentStep - 1, 1) 
      };
    
    case 'SELECT_TOPIC':
      return { 
        ...state, 
        selectedTopic: action.payload,
        // Reset dependent selections when topic changes
        selectedEmotions: [],
        emotionDescriptions: {},
        selectedMoments: [],
        momentDescriptions: {}
      };
    
    case 'TOGGLE_EMOTION':
      const emotions = state.selectedEmotions.includes(action.payload)
        ? state.selectedEmotions.filter(id => id !== action.payload)
        : [...state.selectedEmotions, action.payload];
      return { ...state, selectedEmotions: emotions };
    
    case 'UPDATE_EMOTION_DESCRIPTION':
      return {
        ...state,
        emotionDescriptions: {
          ...state.emotionDescriptions,
          [action.payload.emotionId]: action.payload.description
        }
      };
    
    case 'TOGGLE_MOMENT':
      const moments = state.selectedMoments.includes(action.payload)
        ? state.selectedMoments.filter(id => id !== action.payload)
        : [...state.selectedMoments, action.payload];
      return { ...state, selectedMoments: moments };
    
    case 'UPDATE_MOMENT_DESCRIPTION':
      return {
        ...state,
        momentDescriptions: {
          ...state.momentDescriptions,
          [action.payload.momentId]: action.payload.description
        }
      };
    
    case 'TOGGLE_RHYME':
      const rhymes = state.selectedRhymes.includes(action.payload)
        ? state.selectedRhymes.filter(word => word !== action.payload)
        : [...state.selectedRhymes, action.payload];
      return { ...state, selectedRhymes: rhymes };
    
    case 'UPDATE_RHYME_DESCRIPTION':
      return {
        ...state,
        rhymeDescriptions: {
          ...state.rhymeDescriptions,
          [action.payload.word]: action.payload.description
        }
      };
    
    case 'TOGGLE_PHRASE':
      const phrases = state.selectedPhrases.includes(action.payload)
        ? state.selectedPhrases.filter(phrase => phrase !== action.payload)
        : [...state.selectedPhrases, action.payload];
      return { ...state, selectedPhrases: phrases };
    
    case 'UPDATE_PHRASE_DESCRIPTION':
      return {
        ...state,
        phraseDescriptions: {
          ...state.phraseDescriptions,
          [action.payload.phrase]: action.payload.description
        }
      };
    
    case 'SELECT_THEME':
      return { ...state, selectedTheme: action.payload };
    
    case 'SET_WRITING_MODE':
      return { ...state, writingMode: action.payload };
    
    case 'LOAD_STATE':
      return { ...state, ...action.payload };
    
    case 'RESET_STATE':
      return { ...initialState, contentData: state.contentData };
    
    default:
      return state;
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  // Load state from localStorage on mount
  useEffect(() => {
    const savedState = localStorage.getItem('poemease-state');
    if (savedState) {
      try {
        const parsedState = JSON.parse(savedState);
        dispatch({ type: 'LOAD_STATE', payload: parsedState });
      } catch (error) {
        console.error('Error loading saved state:', error);
      }
    }
  }, []);

  // Save state to localStorage whenever it changes
  useEffect(() => {
    const stateToSave = { ...state };
    delete stateToSave.contentData; // Don't save the static content data
    localStorage.setItem('poemease-state', JSON.stringify(stateToSave));
  }, [state]);

  const value = {
    state,
    dispatch,
    // Helper functions
    goToStep: (step) => dispatch({ type: 'SET_STEP', payload: step }),
    nextStep: () => dispatch({ type: 'NEXT_STEP' }),
    prevStep: () => dispatch({ type: 'PREV_STEP' }),
    reset: () => dispatch({ type: 'RESET_STATE' })
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}