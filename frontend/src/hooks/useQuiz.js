import { useState, useRef, useCallback } from 'react';
import { generateQuiz } from '../services/api';

const validateQuizResponse = (data) => {
  if (!data || !data.questions || !Array.isArray(data.questions)) {
    throw new Error('Unexpected AI response. Questions array missing.');
  }
  if (data.questions.length === 0) {
    throw new Error('AI returned no content.');
  }
  for (const q of data.questions) {
    if (!q.question || !q.options || !Array.isArray(q.options) || q.options.length !== 4 || !q.correctAnswer) {
      throw new Error('Unexpected AI response. Malformed quiz question.');
    }
  }
  return true;
};

export const useQuiz = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const abortControllerRef = useRef(null);

  const fetchQuiz = useCallback(async (notes) => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort(); // Cancel previous request
    }
    abortControllerRef.current = new AbortController();
    
    setLoading(true);
    setError(null);
    setData(null);

    try {
      const response = await generateQuiz(notes, abortControllerRef.current.signal);
      validateQuizResponse(response);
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

  return { data, loading, error, fetchQuiz, clearQuiz: () => setData(null) };
};
