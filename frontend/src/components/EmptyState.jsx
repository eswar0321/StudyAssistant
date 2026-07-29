import { FaRegLightbulb } from 'react-icons/fa';

const EmptyState = () => {
  return (
    <div className="flex flex-col items-center justify-center py-20 px-6 bg-white rounded-2xl border border-slate-100 border-dashed text-center">
      <div className="bg-indigo-50 p-5 rounded-full mb-5">
        <FaRegLightbulb className="text-indigo-400 text-4xl" />
      </div>
      <h3 className="text-xl font-medium text-slate-800 mb-2">Ready to learn?</h3>
      <p className="text-slate-500 max-w-md">
        Paste your notes in the input area above to generate flashcards or quizzes instantly using AI.
      </p>
    </div>
  );
};

export default EmptyState;
