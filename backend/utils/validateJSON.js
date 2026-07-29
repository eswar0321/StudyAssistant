exports.validateFlashcards = (data) => {
  if (!data || typeof data !== 'object') return false;
  if (!Array.isArray(data.flashcards)) return false;
  
  for (const card of data.flashcards) {
    if (!card.question || typeof card.question !== 'string') return false;
    if (!card.answer || typeof card.answer !== 'string') return false;
  }
  
  return true;
};

exports.validateQuiz = (data) => {
  if (!data || typeof data !== 'object') return false;
  if (!Array.isArray(data.questions)) return false;
  
  for (const q of data.questions) {
    if (!q.question || typeof q.question !== 'string') return false;
    if (!Array.isArray(q.options) || q.options.length !== 4) return false;
    if (!q.correctAnswer || typeof q.correctAnswer !== 'string') return false;
    if (!q.options.includes(q.correctAnswer)) return false;
  }
  
  return true;
};
