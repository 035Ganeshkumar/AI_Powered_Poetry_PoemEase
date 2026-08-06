export function buildAIPrompt(state, contentData, aiConfig) {
  const {
    selectedTopic,
    selectedEmotions,
    emotionDescriptions,
    selectedMoments,
    momentDescriptions,
    selectedRhymes,
    rhymeDescriptions,
    selectedPhrases,
    phraseDescriptions
  } = state;

  const topic = contentData.topics.find(t => t.id === selectedTopic);
  
  // Gemini responds well to clear, structured prompts
  let prompt = `You are a talented poet. Create a ${aiConfig.style.replace('-', ' ')} poem about "${topic.title}".\n\n`;

  // Add dedication if provided
  if (aiConfig.dedication) {
    prompt += `DEDICATION: ${aiConfig.dedication}\n\n`;
  }

  // Emotions section
  if (selectedEmotions.length > 0) {
    prompt += "EMOTIONS TO CONVEY:\n";
    selectedEmotions.forEach(emotionId => {
      const emotion = contentData.emotions[selectedTopic]?.find(e => e.id === emotionId);
      if (emotion) {
        prompt += `• ${emotion.title}`;
        if (emotionDescriptions[emotionId]) {
          prompt += `: "${emotionDescriptions[emotionId]}"`;
        }
        prompt += '\n';
      }
    });
    prompt += '\n';
  }

  // Moments section
  if (selectedMoments.length > 0) {
    prompt += "KEY MOMENTS TO INCORPORATE:\n";
    selectedMoments.forEach(momentId => {
      const moment = contentData.moments[selectedTopic]?.find(m => m.id === momentId);
      if (moment) {
        prompt += `• ${moment.title}`;
        if (momentDescriptions[momentId]) {
          prompt += `: "${momentDescriptions[momentId]}"`;
        }
        prompt += '\n';
      }
    });
    prompt += '\n';
  }

  // Words to include
  if (selectedRhymes.length > 0) {
    prompt += "IMPORTANT WORDS TO INCLUDE:\n";
    selectedRhymes.forEach(word => {
      prompt += `• "${word}"`;
      if (rhymeDescriptions[word]) {
        prompt += ` (significance: ${rhymeDescriptions[word]})`;
      }
      prompt += '\n';
    });
    prompt += '\n';
  }

  // Phrases for inspiration
  if (selectedPhrases.length > 0) {
    prompt += "INSPIRING PHRASES (use as inspiration, transform creatively):\n";
    selectedPhrases.forEach(phrase => {
      prompt += `• "${phrase}"`;
      if (phraseDescriptions[phrase]) {
        prompt += ` (meaning: ${phraseDescriptions[phrase]})`;
      }
      prompt += '\n';
    });
    prompt += '\n';
  }

  // Style requirements
  prompt += "REQUIREMENTS:\n";
  
  // Length requirements
  if (aiConfig.lineCount) {
    prompt += `• Write exactly ${aiConfig.lineCount} lines\n`;
  } else {
    const lengthMap = {
      'short': '8-12 lines',
      'medium': '16-24 lines',
      'long': '30-40 lines'
    };
    prompt += `• Length: ${lengthMap[aiConfig.length]}\n`;
  }

  // Style-specific requirements
  const styleRequirements = {
    'free-verse': 'Use natural speech patterns, varied line lengths, and organic flow without rhyme scheme',
    'rhyming': 'Use AABB rhyme scheme where consecutive lines rhyme',
    'haiku': 'Write exactly 3 lines with 5-7-5 syllable pattern, capturing a single moment',
    'sonnet': 'Write exactly 14 lines with ABAB CDCD EFEF GG rhyme scheme',
    'ghazal': 'Write 5-15 couplets, each couplet independent but exploring the theme'
  };
  
  prompt += `• Style: ${styleRequirements[aiConfig.style]}\n`;
  prompt += `• Make it deeply personal and emotionally authentic\n`;
  prompt += `• Use vivid imagery and sensory details\n`;
  prompt += `• Ensure natural flow and readability\n`;
  prompt += `• Create a cohesive, beautiful poem\n`;

  // Additional instructions
  if (aiConfig.additionalPrompt) {
    prompt += `\nADDITIONAL INSTRUCTIONS: ${aiConfig.additionalPrompt}\n`;
  }

  prompt += `\nNow create the poem:`;

  return prompt;
}