import { useState, useEffect } from 'react';
import Flashcard from './Flashcard';
import ProgressBar from './ProgressBar';
import { FaChevronLeft, FaChevronRight, FaRandom, FaRedo } from 'react-icons/fa';

const FlashcardList = ({ data, onRestart }) => {
  const [cards, setCards] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  useEffect(() => {
    if (data && data.flashcards) {
      setCards(data.flashcards);
      setCurrentIndex(0);
      setIsFlipped(false);
    }
  }, [data]);

  const handleNext = () => {
    if (currentIndex < cards.length - 1) {
      setIsFlipped(false);
      setTimeout(() => setCurrentIndex(prev => prev + 1), 150);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setIsFlipped(false);
      setTimeout(() => setCurrentIndex(prev => prev - 1), 150);
    }
  };

  const handleShuffle = () => {
    setIsFlipped(false);
    setTimeout(() => {
      const shuffled = [...cards].sort(() => Math.random() - 0.5);
      setCards(shuffled);
      setCurrentIndex(0);
    }, 150);
  };

  const handleRestart = () => {
    setIsFlipped(false);
    setTimeout(() => setCurrentIndex(0), 150);
  };

  if (!cards.length) return null;

  return (
    <div className="flex flex-col w-full max-w-3xl mx-auto space-y-6">
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
        <h2 className="text-xl font-bold text-slate-800 mb-6 text-center">{data.title || 'Flashcards'}</h2>
        
        <ProgressBar 
          current={currentIndex + 1} 
          total={cards.length} 
          label={`Card ${currentIndex + 1} / ${cards.length}`} 
        />
        
        <Flashcard 
          question={cards[currentIndex].question}
          answer={cards[currentIndex].answer}
          isFlipped={isFlipped}
          onFlip={() => setIsFlipped(!isFlipped)}
        />
        
        <div className="flex items-center justify-between mt-8 pt-6 border-t border-slate-100">
          <div className="flex gap-2">
            <button 
              onClick={handleShuffle}
              className="p-3 text-slate-500 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors shadow-sm bg-white border border-slate-200"
              title="Shuffle"
            >
              <FaRandom />
            </button>
            <button 
              onClick={handleRestart}
              className="p-3 text-slate-500 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors shadow-sm bg-white border border-slate-200"
              title="Restart"
            >
              <FaRedo />
            </button>
          </div>
          
          <div className="flex gap-3">
            <button 
              onClick={handlePrev}
              disabled={currentIndex === 0}
              className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 text-slate-700 rounded-lg shadow-sm hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <FaChevronLeft className="text-sm" /> <span>Prev</span>
            </button>
            <button 
              onClick={handleNext}
              disabled={currentIndex === cards.length - 1}
              className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg shadow-sm hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <span>Next</span> <FaChevronRight className="text-sm" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FlashcardList;
