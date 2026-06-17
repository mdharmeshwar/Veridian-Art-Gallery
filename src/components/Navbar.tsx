import React, { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { useWishlist } from '../context/PatronWishlistContext';
import { Menu, X, Heart } from 'lucide-react';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { curatedArtworks } = useWishlist();

  const toggleMenu = () => setIsOpen(!isOpen);
  const closeMenu = () => setIsOpen(false);

  const activeStyle = ({ isActive }: { isActive: boolean }) =>
    `font-mono text-xs uppercase tracking-widest transition-all duration-200 border-b-2 pb-1 ${
      isActive 
        ? 'border-gold-accent text-white font-bold' 
        : 'border-transparent text-stone-400 hover:text-white hover:border-gold-accent/40'
    }`;

  return (
    <nav className="sticky top-0 z-50 bg-[#0a0c0a]/95 backdrop-blur-md border-b border-white/10 shadow-xs">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        {/* Fine Art Branded Logo */}
        <Link 
          to="/" 
          onClick={closeMenu}
          className="font-serif text-xl font-black text-white tracking-widest inline-flex flex-col select-none group"
        >
          <span className="line-clamp-1">
            Veridian <span className="text-gold-accent group-hover:text-white transition-colors">COLLECTIVE</span>
          </span>
          <span className="text-[8px] font-mono tracking-[0.4em] text-stone-500 uppercase -mt-1 group-hover:text-gold-accent transition-colors">
            Fine Art Gallery
          </span>
        </Link>

        {/* Desktop link navigation */}
        <ul className="hidden md:flex items-center space-x-10">
          <li>
            <NavLink to="/" className={activeStyle}>
              Exhibitions
            </NavLink>
          </li>
          <li>
            <NavLink to="/artists" className={activeStyle}>
              Artists
            </NavLink>
          </li>
          <li>
            <NavLink to="/contact" className={activeStyle}>
              Contact
            </NavLink>
          </li>
          <li>
            <NavLink 
              to="/wishlist" 
              className={({ isActive }) => 
                `relative flex items-center space-x-1.5 px-3 py-1.5 rounded-full transition-all group ${
                  isActive 
                    ? 'bg-[#2a5a48]/20 text-white' 
                    : 'text-stone-300 hover:bg-stone-900 hover:text-gold-accent'
                }`
              }
            >
              <Heart 
                size={16} 
                className={`transition-transform duration-300 group-hover:scale-110 ${
                  curatedArtworks.length > 0 ? 'text-red-500 fill-red-500' : 'text-stone-400'
                }`}
              />
              <span className="font-mono text-xs uppercase tracking-widest">Wishlist</span>
              {curatedArtworks.length > 0 && (
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-gold-accent text-[9px] font-mono font-bold text-stone-950 shadow-xs">
                  {curatedArtworks.length}
                </span>
              )}
            </NavLink>
          </li>
        </ul>

        {/* Accessible mobile control */}
        <button
          onClick={toggleMenu}
          className="md:hidden p-2 text-stone-300 hover:text-white focus:outline-none focus:ring-2 focus:ring-gold-accent rounded"
          aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isOpen}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Responsive mobile drawer overlay */}
      <div 
        className={`md:hidden absolute top-20 left-0 w-full bg-[#151815] border-b border-white/10 shadow-md transition-all duration-350 ease-in-out ${
          isOpen ? 'opacity-100 translate-y-0 visible' : 'opacity-0 -translate-y-4 invisible pointer-events-none'
        }`}
      >
        <ul className="flex flex-col p-6 space-y-4">
          <li>
            <NavLink 
              to="/" 
              onClick={closeMenu}
              className="block font-mono text-xs uppercase tracking-widest text-stone-200 hover:text-gold-accent py-2"
            >
              Exhibitions
            </NavLink>
          </li>
          <li>
            <NavLink 
              to="/artists" 
              onClick={closeMenu}
              className="block font-mono text-xs uppercase tracking-widest text-stone-200 hover:text-gold-accent py-2"
            >
              Artists Directory
            </NavLink>
          </li>
          <li>
            <NavLink 
              to="/contact" 
              onClick={closeMenu}
              className="block font-mono text-xs uppercase tracking-widest text-stone-200 hover:text-gold-accent py-2"
            >
              Curator Contact
            </NavLink>
          </li>
          <li className="pt-2 border-t border-white/5">
            <NavLink 
              to="/wishlist" 
              onClick={closeMenu}
              className="flex items-center space-x-2 text-stone-200 hover:text-red-500 py-1"
            >
              <Heart 
                size={16} 
                className={curatedArtworks.length > 0 ? 'text-red-500 fill-red-500' : 'text-stone-400'}
              />
              <span className="font-mono text-xs uppercase tracking-widest">Patron Wishlist</span>
              {curatedArtworks.length > 0 && (
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-gold-accent text-[9px] font-mono font-bold text-stone-950">
                  {curatedArtworks.length}
                </span>
              )}
            </NavLink>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
