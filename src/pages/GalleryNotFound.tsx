import React from 'react';
import { Link } from 'react-router-dom';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { HelpCircle, ChevronRight } from 'lucide-react';

const GalleryNotFound: React.FC = () => {
  useDocumentTitle('404');

  return (
    <div className="fade-in bg-bg-dark min-h-[75vh] flex items-center justify-center py-20 px-6">
      <div className="max-w-md w-full text-center bg-card-dark border border-white/5 p-8 sm:p-12 rounded-2xl shadow-lg space-y-6">
        <div className="inline-flex p-4 bg-bg-dark border border-white/5 text-stone-400 rounded-full animate-bounce">
          <HelpCircle size={40} />
        </div>

        <div className="space-y-2">
          <span className="font-mono text-xs uppercase tracking-widest text-gold-accent font-semibold">
            Error 404
          </span>
          <h1 className="font-serif text-3xl font-black text-white">
            Gallery Not Found
          </h1>
          <p className="text-stone-300 text-sm leading-relaxed font-light">
            The masterpiece, corridor, or portfolio link you requested does not exist or has been relocated to private viewing archives.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 pt-4 justify-center">
          <Link
            to="/"
            className="px-5 py-3 bg-veridian-green text-white font-mono text-xs font-bold uppercase tracking-widest rounded-sm hover:bg-veridian-green/85 shadow-md active:scale-95 transition-all text-center cursor-pointer"
          >
            Return Home
          </Link>
          <Link
            to="/artists"
            className="px-5 py-3 border border-white/10 text-stone-300 hover:text-gold-accent hover:border-gold-accent hover:bg-white/5 font-mono text-xs font-bold uppercase tracking-widest rounded-sm active:scale-95 transition-all text-center flex items-center justify-center space-x-1 cursor-pointer"
          >
            <span>Browse Artists</span>
            <ChevronRight size={14} />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default GalleryNotFound;
