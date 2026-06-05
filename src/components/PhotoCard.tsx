import { memo } from 'react';
import type { Photo } from '../types';

const PHOTOS_BASE_URL = import.meta.env.VITE_PHOTOS_BASE_URL;

interface PhotoCardProps {
  photo: Photo;
  isFavorite: boolean;
  onToggleFavorite: (photo: Photo) => void;
  onOpen: (photo: Photo) => void;
}

function PhotoCardComponent({ photo, isFavorite, onToggleFavorite, onOpen }: PhotoCardProps) {
  return (
    <div
      className="group relative bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 border border-gray-100"
      role="button"
      tabIndex={0}
      onClick={() => onOpen(photo)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onOpen(photo);
        }
      }}
      aria-label={`Open ${photo.author} photo full screen`}
    >

      {/* Photo + Overlay */}
      <div className="aspect-square bg-gray-100 overflow-hidden relative">
        <img
          src={`${PHOTOS_BASE_URL}/id/${photo.id}/400/400`}
          alt={`By ${photo.author}`}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500"
        />

        <div className="absolute bottom-0 left-0 right-0 pb-2 pt-2 transition-all duration-300 opacity-100 group-hover:opacity-0">
          <p className="inline-block rounded-r-xl bg-white/85 px-2 py-1 text-sm font-semibold text-gray-900 truncate">
            {photo.author}
          </p>
        </div>

        {/* Pinterest-style heart button — top right, appears on hover */}
        <button
          type="button"
          onClick={(event) => {
            event.stopPropagation();
            onToggleFavorite(photo);
          }}
          aria-label="Save to favorites"
          className={`
            absolute top-2.5 right-2.5
            w-9 h-9 rounded-full flex items-center justify-center
            transition-all duration-200 active:scale-95 cursor-pointer
            opacity-0 group-hover:opacity-100
            ${isFavorite
              ? 'bg-red-400 text-white hover:bg-red-700'
              : 'bg-white text-gray-500 hover:bg-red-400 hover:text-white'
            }
          `}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill={isFavorite ? 'currentColor' : 'none'}
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
            className="w-4 h-4"
          >
            <path d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
          </svg>
        </button>
      </div>

    </div>
  );
}

export const PhotoCard = memo(PhotoCardComponent);