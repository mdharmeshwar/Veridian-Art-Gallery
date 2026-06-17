import React from 'react';

const LoadingSpinner: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 space-y-4">
      <div className="relative w-12 h-12">
        {/* Elegant themed spinning concentric circles */}
        <div className="absolute inset-0 border-4 border-gold-accent/10 rounded-full"></div>
        <div className="absolute inset-0 border-4 border-t-gold-accent border-r-transparent border-b-transparent border-l-transparent rounded-full animate-spin"></div>
      </div>
      <p className="font-mono text-xs text-stone-400 uppercase tracking-widest animate-pulse">
        Curating Collection...
      </p>
    </div>
  );
};

export default LoadingSpinner;
