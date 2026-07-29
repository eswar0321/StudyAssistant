import { FaExclamationTriangle } from 'react-icons/fa';

const ErrorState = ({ message, onRetry }) => {
  return (
    <div className="flex flex-col items-center justify-center py-12 px-6 bg-red-50 rounded-2xl border border-red-100 text-center">
      <div className="bg-red-100 p-4 rounded-full mb-4">
        <FaExclamationTriangle className="text-red-500 text-2xl" />
      </div>
      <h3 className="text-lg font-semibold text-red-800 mb-2">Something went wrong</h3>
      <p className="text-sm text-red-600 mb-6 max-w-md">{message}</p>
      
      {onRetry && (
        <button
          onClick={onRetry}
          className="bg-white text-red-700 border border-red-200 hover:bg-red-100 font-medium py-2 px-6 rounded-lg transition-colors shadow-sm"
        >
          Try Again
        </button>
      )}
    </div>
  );
};

export default ErrorState;
