import { FaTrophy, FaRedo, FaListUl } from 'react-icons/fa';

const ResultModal = ({ score, total, onRetryWrong, onRestart, hasWrongAnswers }) => {
  const percentage = Math.round((score / total) * 100);
  const correct = score;
  const wrong = total - score;
  
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-sm p-4">
      <div className="bg-white rounded-3xl p-8 max-w-sm w-full shadow-xl border border-slate-100 flex flex-col items-center animate-in fade-in zoom-in duration-300">
        
        <div className="w-20 h-20 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full flex items-center justify-center mb-6 shadow-md border-4 border-white">
          <FaTrophy className="text-white text-3xl" />
        </div>
        
        <h2 className="text-3xl font-bold text-slate-800 mb-1">
          {percentage}%
        </h2>
        <p className="text-slate-500 font-medium mb-8">Quiz Completed!</p>
        
        <div className="w-full grid grid-cols-2 gap-4 mb-8">
          <div className="bg-green-50 border border-green-100 rounded-2xl p-4 flex flex-col items-center">
            <span className="text-green-600 text-2xl font-bold mb-1">{correct}</span>
            <span className="text-green-800 text-xs font-semibold uppercase tracking-wider">Correct</span>
          </div>
          <div className="bg-red-50 border border-red-100 rounded-2xl p-4 flex flex-col items-center">
            <span className="text-red-600 text-2xl font-bold mb-1">{wrong}</span>
            <span className="text-red-800 text-xs font-semibold uppercase tracking-wider">Wrong</span>
          </div>
        </div>
        
        <div className="w-full flex flex-col gap-3">
          {hasWrongAnswers && (
            <button 
              onClick={onRetryWrong}
              className="w-full py-3 px-4 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-xl shadow-sm hover:shadow transition-colors flex items-center justify-center gap-2"
            >
              <FaRedo /> Retry Wrong Answers
            </button>
          )}
          <button 
            onClick={onRestart}
            className={`w-full py-3 px-4 font-medium rounded-xl shadow-sm transition-colors flex items-center justify-center gap-2 ${
              hasWrongAnswers 
                ? "bg-white text-slate-700 border border-slate-200 hover:bg-slate-50" 
                : "bg-indigo-600 hover:bg-indigo-700 text-white"
            }`}
          >
            <FaListUl /> Restart Full Quiz
          </button>
        </div>
        
      </div>
    </div>
  );
};

export default ResultModal;
