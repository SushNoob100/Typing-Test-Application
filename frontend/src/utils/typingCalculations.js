// Calculate Words Per Minute
export const calculateWPM = (userInput, startTime) => {
  if (!startTime || !userInput) return 0;

  const timeElapsed = (Date.now() - startTime) / 1000 / 60; // in minutes
  const wordsTyped = userInput.length / 5; // standard: 5 characters = 1 word

  return Math.round(wordsTyped / timeElapsed);
};

// Calculate Accuracy Percentage
export const calculateAccuracy = (originalText, userInput) => {
  if (!userInput) return 100;

  const minLength = Math.min(originalText.length, userInput.length);
  let correctChars = 0;

  for (let i = 0; i < minLength; i++) {
    if (originalText[i] === userInput[i]) {
      correctChars++;
    }
  }

  return (correctChars / userInput.length) * 100;
};