import { FaSpinner } from 'react-icons/fa';

const Loading = ({ text }) => {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 bg-white rounded-2xl shadow-sm border border-slate-100">
      <FaSpinner className="animate-spin text-indigo-500 text-4xl mb-4" />
      <h3 className="text-lg font-medium text-slate-800">{text}</h3>
      <p className="text-sm text-slate-500 mt-2 text-center max-w-sm">
        This might take a few seconds. We're using AI to extract the most important information from your notes.
      </p>
    </div>
  );
};

export default Loading;
