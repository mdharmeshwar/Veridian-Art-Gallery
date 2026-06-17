import React from 'react';
import { AlertCircle, RotateCcw } from 'lucide-react';

interface ErrorMessageProps {
  message: string;
  onRetry?: () => void;
}

const ErrorMessage: React.FC<ErrorMessageProps> = ({ message, onRetry }) => {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-6 text-center max-w-md mx-auto space-y-4">
      <div className="p-3 bg-red-950/30 text-red-400 rounded-full border border-red-900/20">
        <AlertCircle size={32} />
      </div>
      <div>
        <h3 className="font-serif text-lg font-bold text-white">Registry Interrupted</h3>
        <p className="text-stone-300 text-sm mt-1 font-light">{message}</p>
      </div>
      {onRetry && (
        <button
          onClick={onRetry}
          className="flex items-center space-x-2 px-5 py-2.5 bg-veridian-green text-white text-xs font-semibold uppercase tracking-wider roundedAndShadow hover:bg-veridian-green/85 hover:shadow-lg active:scale-95 transition-all cursor-pointer"
        >
          <RotateCcw size={14} />
          <span>Retry Connection</span>
        </button>
      )}
    </div>
  );
};

export default ErrorMessage;
