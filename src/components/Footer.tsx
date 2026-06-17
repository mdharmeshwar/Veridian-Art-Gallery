import React from 'react';
import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#040504] text-stone-450 py-16 border-t border-white/5 mt-auto">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12">
        {/* Gallery Intro columns */}
        <div className="space-y-4 md:col-span-2">
          <Link to="/" className="font-serif text-lg font-bold text-white tracking-widest uppercase">
            Veridian <span className="text-gold-accent font-sans font-light text-sm">COLLECTIVE</span>
          </Link>
          <p className="text-stone-400 text-sm max-w-sm leading-relaxed font-light">
            An elite digital ecosystem dedicated to fine art discovery. We curate premium oil compositions, contemporary digital media, and botanical impressionisms.
          </p>
          <p className="font-mono text-[10px] text-stone-500">
            Established MMXVI • All Rights Reserved
          </p>
        </div>

        {/* Directory links */}
        <div>
          <h4 className="font-mono text-xs uppercase text-white tracking-widest font-semibold mb-4">
            Navigation
          </h4>
          <ul className="space-y-2.5 text-sm">
            <li>
              <Link to="/" className="hover:text-gold-accent transition-colors">Current Exhibitions</Link>
            </li>
            <li>
              <Link to="/artists" className="hover:text-gold-accent transition-colors">Artists Register</Link>
            </li>
            <li>
              <Link to="/wishlist" className="hover:text-gold-accent transition-colors">Patron Wishlist</Link>
            </li>
            <li>
              <Link to="/contact" className="hover:text-gold-accent transition-colors">Curator Desk (Contact)</Link>
            </li>
          </ul>
        </div>

        {/* Studio hours */}
        <div>
          <h4 className="font-mono text-xs uppercase text-white tracking-widest font-semibold mb-4">
            Visiting Hours
          </h4>
          <ul className="space-y-2 text-xs text-stone-400 leading-relaxed font-mono">
            <li>
              <span className="text-stone-500">Mon - Fri:</span> 10:00 AM – 06:00 PM
            </li>
            <li>
              <span className="text-stone-500">Saturday:</span> 11:00 AM – 04:00 PM
            </li>
            <li>
              <span className="text-stone-500">Sunday:</span> By Private Invitation
            </li>
            <li className="pt-3 text-[10px] text-gold-accent uppercase tracking-wider">
              77 Arts Plaza, New York, NY
            </li>
          </ul>
        </div>
      </div>

      {/* Branded Footer strip */}
      <div className="max-w-7xl mx-auto px-6 mt-12 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-xs text-stone-550 gap-4">
        <p>© {currentYear} Veridian Gallery Collective. Designed for premium arts patronage.</p>
        <p className="flex items-center space-x-1">
          <span>Curated with</span>
          <Heart size={12} className="text-rose-500 fill-rose-500" />
          <span>for selective collectors worldwide.</span>
        </p>
      </div>
    </footer>
  );
};

export default Footer;
