import type { Photo } from '../types';

interface PhotoCardProps {
  photo: Photo;
  isFavorite: boolean;
  onToggleFavorite: (photo: Photo) => void;
}

export function PhotoCard({ photo, isFavorite, onToggleFavorite }: PhotoCardProps) {
  return (
    <div className="group relative bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 border border-gray-100">
      {/* Photo Wrapper with Aspect Ratio */}
      <div className="aspect-square bg-gray-100 overflow-hidden">
        <img
          // Using a smaller version of the image for performance
          src={`https://picsum.photos/id/${photo.id}/400/400`}
          alt={`By ${photo.author}`}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
      </div>

      {/* Info Overlay / Footer bar */}
      <div className="p-4 flex items-center justify-between bg-white">
        <div className="truncate pr-2">
          <p className="text-xs text-gray-400 font-medium uppercase tracking-wider">Author</p>
          <p className="text-sm font-semibold text-gray-800 truncate">{photo.author}</p>
        </div>

        {/* Heart Favorite Button */}
        <button
          onClick={() => onToggleFavorite(photo)}
          className="p-2 rounded-full hover:bg-gray-50 active:scale-95 transition-all cursor-pointer"
          aria-label="Favorite button"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill={isFavorite ? "currentColor" : "none"}
            stroke="currentColor"
            className={`w-6 h-6 transition-colors ${
              isFavorite ? "text-red-500 fill-red-500" : "text-gray-400 hover:text-red-400"
            }`}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
            />
          </svg>
        </button>
      </div>
    </div>
  );
}