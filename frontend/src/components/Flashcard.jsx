import { useState, useEffect } from 'react';
import { FaUndo } from 'react-icons/fa';

const Flashcard = ({ question, answer, isFlipped, onFlip }) => {
  return (
    <div 
      className="relative w-full max-w-xl aspect-[3/2] mx-auto cursor-pointer perspective-1000"
      onClick={onFlip}
    >
      <div 
        className={`w-full h-full absolute transition-transform duration-500 transform-style-preserve-3d rounded-2xl shadow-md border border-slate-100 ${
          isFlipped ? 'rotate-y-180' : ''
        }`}
      >
        {/* Front */}
        <div className="absolute w-full h-full backface-hidden bg-white rounded-2xl flex flex-col items-center justify-center p-8 text-center">
          <span className="absolute top-4 left-4 text-xs font-bold tracking-widest text-indigo-400 uppercase">Question</span>
          <h3 className="text-xl sm:text-2xl font-medium text-slate-800">{question}</h3>
          <div className="absolute bottom-4 flex items-center text-slate-400 text-sm mt-4 gap-2">
            <FaUndo /> <span>Click to flip</span>
          </div>
        </div>

        {/* Back */}
        <div className="absolute w-full h-full backface-hidden rotate-y-180 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-2xl flex flex-col items-center justify-center p-8 text-center">
          <span className="absolute top-4 left-4 text-xs font-bold tracking-widest text-indigo-200 uppercase">Answer</span>
          <p className="text-lg sm:text-xl font-medium text-white">{answer}</p>
        </div>
      </div>
    </div>
  );
};

export default Flashcard;
