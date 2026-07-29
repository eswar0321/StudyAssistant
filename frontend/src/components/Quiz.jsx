import { useState, useEffect } from 'react';
import Question from './Question';
import ProgressBar from './ProgressBar';
import ResultModal from './ResultModal';
import { FaChevronLeft, FaChevronRight, FaCheck } from 'react-icons/fa';

const Quiz = ({ data }) => {
  const [questions, setQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [showResults, setShowResults] = useState(false);
  
  useEffect(() => {
    if (data && data.questions) {
      setQuestions(data.questions);
      setCurrentIndex(0);
      setAnswers({});
      setShowResults(false);
    }
  }, [data]);

  const handleSelect = (answer) => {
    setAnswers({
      ...answers,
      [questions[currentIndex].id]: answer
    });
  };

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(prev => prev + 1);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(prev => prev - 1);
    }
  };

  const handleSubmit = () => {
    setShowResults(true);
  };

  const calculateScore = () => {
    let score = 0;
    questions.forEach(q => {
      if (answers[q.id] === q.correctAnswer) {
        score++;
      }
    });
    return score;
  };

  const handleRetryWrong = () => {
    const wrongQuestions = questions.filter(q => answers[q.id] !== q.correctAnswer);
    setQuestions(wrongQuestions);
    setCurrentIndex(0);
    setAnswers({});
    setShowResults(false);
  };

  const handleRestartFull = () => {
    setQuestions(data.questions);
    setCurrentIndex(0);
    setAnswers({});
    setShowResults(false);
  };

  if (!questions.length) return null;

  const currentQ = questions[currentIndex];
  const allAnswered = questions.length === Object.keys(answers).length;

  return (
    <div className="flex flex-col w-full max-w-3xl mx-auto space-y-6">
      <div className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-slate-100">
        <h2 className="text-xl font-bold text-slate-800 mb-6 text-center">{data.title || 'Quiz'}</h2>
        
        <ProgressBar 
          current={currentIndex + 1} 
          total={questions.length} 
          label={`Question ${currentIndex + 1} / ${questions.length}`} 
        />
        
        <div className="mt-8">
          <Question 
            data={currentQ}
            index={currentIndex}
            selectedAnswer={answers[currentQ.id]}
            onSelect={handleSelect}
            showResult={showResults}
          />
        </div>
        
        <div className="flex items-center justify-between mt-10 pt-6 border-t border-slate-100">
          <button 
            onClick={handlePrev}
            disabled={currentIndex === 0}
            className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 text-slate-700 rounded-lg shadow-sm hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <FaChevronLeft className="text-sm" /> <span>Previous</span>
          </button>
          
          {currentIndex < questions.length - 1 ? (
            <button 
              onClick={handleNext}
              className="flex items-center gap-2 px-4 py-2 bg-slate-800 text-white rounded-lg shadow-sm hover:bg-slate-900 transition-colors"
            >
              <span>Next</span> <FaChevronRight className="text-sm" />
            </button>
          ) : (
            <button 
              onClick={handleSubmit}
              disabled={showResults || !allAnswered}
              className="flex items-center gap-2 px-6 py-2 bg-indigo-600 text-white rounded-lg shadow-sm hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <span>Submit Quiz</span> <FaCheck className="text-sm" />
            </button>
          )}
        </div>
      </div>
      
      {showResults && (
        <ResultModal 
          score={calculateScore()} 
          total={questions.length} 
          onRetryWrong={handleRetryWrong}
          onRestart={handleRestartFull}
          hasWrongAnswers={calculateScore() < questions.length}
        />
      )}
    </div>
  );
};

export default Quiz;
