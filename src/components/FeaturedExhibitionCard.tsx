import React from 'react';

interface FeaturedExhibitionCardProps {
  title: string;
  description: string;
  artworkCount: number;
  imageUrl: string;
  onExplore?: () => void;
}

const FeaturedExhibitionCard: React.FC<FeaturedExhibitionCardProps> = ({
  title,
  description,
  artworkCount,
  imageUrl,
  onExplore,
}) => {
  return (
    <div className="relative group rounded-xl overflow-hidden shadow-sm aspect-[16/10] min-h-[250px] bg-stone-900">
      {/* Background curated photo */}
      <img
        src={imageUrl}
        alt={`Featured exhibition category: ${title}`}
        className="absolute inset-0 w-full h-full object-cover opacity-60 transition-transform duration-700 ease-out group-hover:scale-103"
        loading="lazy"
      />
      {/* Gradient fade layer */}
      <div className="absolute inset-x-0 bottom-0 top-0 bg-gradient-to-t from-stone-950 via-stone-950/40 to-stone-950/10 transition-opacity group-hover:opacity-90"></div>

      {/* Narrative content block */}
      <div className="absolute inset-x-0 bottom-0 p-6 md:p-8 flex flex-col justify-end text-left z-10">
        <span className="font-mono text-[9px] uppercase tracking-widest text-gold-accent font-bold">
          Featured Exhibition • {artworkCount} Artworks
        </span>
        <h3 className="font-serif text-xl md:text-2xl font-bold text-white mt-1.5 tracking-wide">
          {title}
        </h3>
        <p className="text-stone-300 text-xs md:text-sm mt-2 line-clamp-2 max-w-lg leading-relaxed">
          {description}
        </p>
        <div className="mt-4 pt-1">
          <button
            onClick={onExplore}
            className="inline-block px-5 py-2 border border-white/20 rounded-sm text-[10px] md:text-xs text-white uppercase font-bold tracking-widest hover:bg-gold-accent hover:text-stone-950 hover:border-gold-accent transition-all transform active:scale-95 cursor-pointer"
          >
            View Collection
          </button>
        </div>
      </div>
    </div>
  );
};

export default FeaturedExhibitionCard;
