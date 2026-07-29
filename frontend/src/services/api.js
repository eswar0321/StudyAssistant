import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:5000/api',
  timeout: 20000, // 20 second timeout
});

export const generateFlashcards = async (notes, signal) => {
  const response = await api.post('/flashcards', { notes }, { signal });
  return response.data;
};

export const generateQuiz = async (notes, signal) => {
  const response = await api.post('/quiz', { notes }, { signal });
  return response.data;
};

export default api;
