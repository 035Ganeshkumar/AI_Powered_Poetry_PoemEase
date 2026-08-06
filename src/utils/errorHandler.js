export const handleAPIError = (error) => {
  if (error.message?.includes('401') || error.message?.includes('403')) {
    return 'Invalid API key. Please check your Gemini API key configuration.';
  }
  if (error.message?.includes('429')) {
    return 'Rate limit exceeded. Please wait a moment and try again.';
  }
  if (error.message?.includes('500') || error.message?.includes('503')) {
    return 'Gemini service is temporarily unavailable. Please try again later.';
  }
  if (error.message?.includes('network')) {
    return 'Network error. Please check your internet connection.';
  }
  if (error.message?.includes('safety')) {
    return 'Content was blocked by safety filters. Please try adjusting your input.';
  }
  return error.message || 'An unexpected error occurred. Please try again.';
};