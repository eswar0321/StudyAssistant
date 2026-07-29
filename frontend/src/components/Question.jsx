import { FaCheckCircle, FaTimesCircle } from 'react-icons/fa';

const Question = ({ 
  data, 
  index, 
  selectedAnswer, 
  onSelect, 
  showResult = false 
}) => {
  return (
    <div className="flex flex-col space-y-4">
      <h3 className="text-xl font-medium text-slate-800 mb-2">
        {index + 1}. {data.question}
      </h3>
      
      <div className="flex flex-col space-y-3">
        {data.options.map((option, i) => {
          const isSelected = selectedAnswer === option;
          const isCorrect = data.correctAnswer === option;
          
          let containerClass = "p-4 border rounded-xl cursor-pointer transition-all flex items-center space-x-3 ";
          
          if (!showResult) {
            containerClass += isSelected 
              ? "border-indigo-500 bg-indigo-50 shadow-sm" 
              : "border-slate-200 bg-white hover:border-indigo-300 hover:bg-slate-50";
          } else {
            // Show result state
            if (isCorrect) {
              containerClass += "border-green-500 bg-green-50 shadow-sm";
            } else if (isSelected && !isCorrect) {
              containerClass += "border-red-500 bg-red-50 shadow-sm";
            } else {
              containerClass += "border-slate-200 bg-white opacity-60";
            }
          }

          return (
            <label key={i} className={containerClass}>
              <div className="relative flex items-center justify-center">
                <input
                  type="radio"
                  name={`question-${data.id}`}
                  value={option}
                  checked={isSelected}
                  onChange={() => !showResult && onSelect(option)}
                  disabled={showResult}
                  className="sr-only"
                />
                <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                  isSelected && !showResult ? "border-indigo-600" : "border-slate-300"
                }`}>
                  {isSelected && !showResult && <div className="w-2.5 h-2.5 bg-indigo-600 rounded-full" />}
                </div>
              </div>
              <span className="flex-1 text-slate-700">{option}</span>
              
              {/* Show result icons */}
              {showResult && isCorrect && <FaCheckCircle className="text-green-500 text-xl" />}
              {showResult && isSelected && !isCorrect && <FaTimesCircle className="text-red-500 text-xl" />}
            </label>
          );
        })}
      </div>
    </div>
  );
};

export default Question;
