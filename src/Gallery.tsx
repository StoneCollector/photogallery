import { useState, useMemo, useCallback, useReducer } from 'react';
import { useFetchPhotos } from './hooks/useFetchPhotos';
import { favReducer } from './reducers/favReducer';
import { PhotoCard } from './components/PhotoCard';
import { Spinner } from './components/Spinner';
import { ErrorMessage } from './components/ErrorMessage';
import { GalleryHeader } from './GalleryHeader';
import type { Photo } from './types';

function getInitialFavorites() {
  if (typeof window === 'undefined') return [];

  try {
    const saved = localStorage.getItem('favs');
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
}

export function Gallery() {
  const { photos, loading, error } = useFetchPhotos();
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [favorites, dispatch] = useReducer(favReducer, [], getInitialFavorites);
  const [selectedPhoto, setSelectedPhoto] = useState<Photo | null>(null);

  const handleSearchChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
  }, []);

  const handleOpenPhoto = useCallback((photo: Photo) => {
    setSelectedPhoto(photo);
  }, []);

  const handleClosePhoto = useCallback(() => {
    setSelectedPhoto(null);
  }, []);

  const favoriteIds = useMemo(() => new Set(favorites.map((photo) => photo.id)), [favorites]);
  const selectedPhotoFavorite = selectedPhoto ? favoriteIds.has(selectedPhoto.id) : false;

  const filteredPhotos = useMemo(() => {
    if (!searchTerm.trim()) return photos;
    return photos.filter((photo) =>
      photo.author.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [photos, searchTerm]);

  const handleToggleFavorite = useCallback((photo: Photo) => {
    dispatch({ type: 'TOG_FAV', payload: photo });
  }, []);

  return (
    <div className="min-h-screen bg-gray-50/50 text-gray-900 antialiased">
      <GalleryHeader
        favoritesCount={favorites.length}
        searchTerm={searchTerm}
        onSearchChange={handleSearchChange}
      />

      {selectedPhoto && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-4"
          role="dialog"
          aria-modal="true"
          aria-label={`Full screen view of photo by ${selectedPhoto.author}`}
          onClick={handleClosePhoto}
        >
          <div
            className="relative max-h-full w-full max-w-6xl overflow-hidden rounded-[28px] bg-black shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="absolute right-4 top-4 flex items-center gap-3">
              <button
                type="button"
                onClick={() => handleToggleFavorite(selectedPhoto)}
                className={`inline-flex items-center justify-center rounded-full border border-white/10 px-3 py-2 text-sm font-medium transition-all focus:outline-none focus:ring-2 focus:ring-white/40 ${
                  selectedPhotoFavorite
                    ? 'bg-[#4E9459] text-white'
                    : 'bg-white/90 text-gray-900 hover:bg-white'
                }`}
                aria-label={selectedPhotoFavorite ? 'Remove from favorites' : 'Add to favorites'}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill={selectedPhotoFavorite ? 'currentColor' : 'none'}
                  stroke="currentColor"
                  strokeWidth={2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="w-4 h-4"
                >
                  <path d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </button>

              <button
                type="button"
                onClick={handleClosePhoto}
                className="inline-flex items-center justify-center rounded-full border border-white/10 px-3 py-2 text-sm font-medium transition-all bg-red-600 text-white focus:outline-none focus:ring-2 focus:ring-red-300 hover:bg-red-700"
                aria-label="Close full screen photo"
              >
                <svg
                  className="w-4 h-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </div>

            <img
              src={`https://picsum.photos/id/${selectedPhoto.id}/1400/1400`}
              alt={`By ${selectedPhoto.author}`}
              className="max-h-[90vh] w-full object-contain bg-black"
            />
          </div>
        </div>
      )}

      <main className="max-w-7xl mx-auto px-4 py-8 sm:px-8">
        {loading && <Spinner />}

        {error && <ErrorMessage message={error} />}

        {!loading && !error && (
          <>
            {filteredPhotos.length === 0 ? (
              <div className="text-center py-12 text-gray-400">
                No photos found matching "{searchTerm}"
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {filteredPhotos.map((photo) => {
                  const isFav = favoriteIds.has(photo.id);
                  return (
                    <PhotoCard
                      key={photo.id}
                      photo={photo}
                      isFavorite={isFav}
                      onToggleFavorite={handleToggleFavorite}
                      onOpen={handleOpenPhoto}
                    />
                  );
                })}
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
}
