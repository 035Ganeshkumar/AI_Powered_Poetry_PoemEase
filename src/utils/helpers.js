// Helper functions for PoemEase

export const capitalizeFirst = (str) => {
  return str.charAt(0).toUpperCase() + str.slice(1);
};

export const formatCount = (count, singular, plural) => {
  return count === 1 ? `${count} ${singular}` : `${count} ${plural || singular + 's'}`;
};

export const truncateText = (text, maxLength = 100) => {
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength) + '...';
};

export const generateId = () => {
  return Math.random().toString(36).substring(2, 15);
};

// ADD these functions to helpers.js:

export const countWords = (text) => {
  return text.trim() ? text.trim().split(/\s+/).length : 0;
};

export const countLines = (text) => {
  return text.split('\n').filter(line => line.trim()).length;
};

export const estimateReadingTime = (text, wordsPerMinute = 200) => {
  const wordCount = countWords(text);
  return Math.max(1, Math.ceil(wordCount / wordsPerMinute));
};

export const validatePoemData = (poem) => {
  const errors = [];
  
  if (!poem.content || poem.content.trim() === '') {
    errors.push('Poem content is required');
  }
  
  if (!poem.title || poem.title.trim() === '') {
    errors.push('Poem title is required');
  }
  
  if (poem.content && countWords(poem.content) > 1000) {
    errors.push('Poem is quite long - consider breaking it into parts');
  }
  
  return {
    isValid: errors.length === 0,
    errors
  };
};

export const formatPoemForDisplay = (content) => {
  return content
    .split('\n')
    .map(line => line.trim() === '' ? '\u00A0' : line) // Use non-breaking space
    .join('\n');
};