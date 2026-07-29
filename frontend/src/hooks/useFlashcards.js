import { useState, useRef, useCallback } from 'react';
import { generateFlashcards } from '../services/api';

const validateFlashcardsResponse = (data) => {
  if (!data || !data.flashcards || !Array.isArray(data.flashcards)) {
    throw new Error('Unexpected AI response. Flashcards array missing.');
  }
  if (data.flashcards.length === 0) {
    throw new Error('AI returned no content.');
  }
  for (const card of data.flashcards) {
    if (!card.question || !card.answer) {
      throw new Error('Unexpected AI response. Malformed flashcard.');
    }
  }
  return true;
};

export const useFlashcards = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const abortControllerRef = useRef(null);

  const fetchFlashcards = useCallback(async (notes) => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort(); // Cancel previous request
    }
    abortControllerRef.current = new AbortController();
    
    setLoading(true);
    setError(null);
    setData(null);

    try {
      const response = await generateFlashcards(notes, abortControllerRef.current.signal);
      validateFlashcardsResponse(response);
      setData(response);
    } catch (err) {
      if (err.name === 'CanceledError' || err.name === 'AbortError') {
        console.log('Request aborted due to race condition');
        return;
      }
      
      console.error(err);
      if (err.code === 'ECONNABORTED') {
        setError('Request timed out. Please try again.');
      } else if (err.response) {
        setError(err.response.data?.error || 'Server unavailable.');
      } else if (err.message.includes('Unexpected') || err.message.includes('no content')) {
        setError(err.message);
      } else {
        setError('Server unavailable or network error. Please retry.');
      }
    } finally {
      setLoading(false);
    }
  }, []);

  return { data, loading, error, fetchFlashcards, clearFlashcards: () => setData(null) };
};
