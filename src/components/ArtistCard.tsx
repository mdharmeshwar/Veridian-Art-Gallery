import React from 'react';
import { Link } from 'react-router-dom';
import { Artist } from '../types';
import { ArrowRight } from 'lucide-react';

interface ArtistCardProps {
  artist: Artist;
}

const ArtistCard: React.FC<ArtistCardProps> = ({ artist }) => {
  return (
    <div className="bg-card-dark border border-white/5 rounded-xl overflow-hidden shadow-lg transition-all duration-300 hover:shadow-xl hover:border-gold-accent/30">
      <div className="relative h-64 bg-[#0c0e0c] overflow-hidden">
        <img
          src={artist.profileImageUrl}
          alt={`Portrait of artist ${artist.artistName}`}
          className="w-full h-full object-cover object-top transition-transform duration-550 hover:scale-103"
          loading="lazy"
        />
        <div className="absolute top-4 right-4 bg-bg-dark/95 backdrop-blur-sm px-3 py-1 rounded-full text-gold-accent text-[10px] font-mono font-medium tracking-wide shadow-sm uppercase border border-white/10">
          {artist.artworkCount} Works Catalogued
        </div>
      </div>

      <div className="p-6 flex flex-col justify-between min-h-[220px]">
        <div>
          <span className="font-mono text-[10px] text-gold-accent uppercase tracking-widest font-semibold block">
            {artist.artistMovement}
          </span>
          <h3 className="font-serif text-xl font-bold text-white mt-1 hover:text-[#c5a059] transition-colors">
            <Link to={`/artists/${artist.artistId}`}>{artist.artistName}</Link>
          </h3>
          <p className="text-stone-300 text-sm mt-3 line-clamp-3 leading-relaxed">
            {artist.bio}
          </p>
        </div>

        <div className="pt-4 mt-4 border-t border-white/5">
          <Link
            to={`/artists/${artist.artistId}`}
            className="inline-flex items-center space-x-2 text-xs font-semibold text-white uppercase tracking-widest hover:text-gold-accent transition-colors group"
          >
            <span>View Portfolio</span>
            <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ArtistCard;
