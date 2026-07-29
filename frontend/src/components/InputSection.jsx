import { useState } from 'react';
import { FaBolt, FaQuestionCircle } from 'react-icons/fa';

const InputSection = ({ onGenerateFlashcards, onGenerateQuiz, loading }) => {
  const [notes, setNotes] = useState('');
  
  const charCount = notes.length;
  const maxChars = 10000;

  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex flex-col space-y-4">
      <div className="space-y-1">
        <h2 className="text-lg font-semibold text-slate-800">Your Study Notes</h2>
        <p className="text-sm text-slate-500">Paste your study material below to generate interactive tools instantly.</p>
      </div>

      <div className="relative">
        <textarea
          className="w-full h-48 p-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 resize-none transition-all placeholder:text-slate-400 text-slate-700"
          placeholder="Paste notes here..."
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          maxLength={maxChars}
          disabled={loading}
        />
        <div className="absolute bottom-3 right-4 text-xs font-medium text-slate-400">
          {charCount} / {maxChars}
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-3 pt-2">
        <button
          onClick={() => onGenerateFlashcards(notes)}
          disabled={loading || charCount < 10}
          className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-3 px-4 rounded-xl shadow-sm hover:shadow-md transition-all flex items-center justify-center space-x-2 disabled:opacity-60 disabled:cursor-not-allowed"
        >
          <FaBolt />
          <span>Generate Flashcards</span>
        </button>
        <button
          onClick={() => onGenerateQuiz(notes)}
          disabled={loading || charCount < 10}
          className="flex-1 bg-purple-600 hover:bg-purple-700 text-white font-medium py-3 px-4 rounded-xl shadow-sm hover:shadow-md transition-all flex items-center justify-center space-x-2 disabled:opacity-60 disabled:cursor-not-allowed"
        >
          <FaQuestionCircle />
          <span>Generate Quiz</span>
        </button>
      </div>
    </div>
  );
};

export default InputSection;
