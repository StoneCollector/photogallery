import { useState, useMemo, useCallback, useReducer } from 'react';
import { useFetchPhotos } from './hooks/useFetchPhotos';
import { favReducer } from './reducers/favReducer';
import { PhotoCard } from './components/PhotoCard';
import { Spinner } from './components/Spinner';
import { ErrorMessage } from './components/ErrorMessage';
import { GalleryHeader } from './GalleryHeader';
import type { Photo } from './types';

const PHOTOS_BASE_URL = import.meta.env.VITE_PHOTOS_BASE_URL;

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
  const [page, setPage] = useState<number>(1);
  const { photos, loading, error } = useFetchPhotos(page, 30);
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [favorites, dispatch] = useReducer(favReducer, [], getInitialFavorites);
  const [selectedPhoto, setSelectedPhoto] = useState<Photo | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);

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
    console.log('Filtering photos', photos.length, searchTerm);
    if (!searchTerm.trim()) return photos;
    return photos.filter((photo) =>
      photo.author.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [photos, searchTerm]);

  const handleToggleFavorite = useCallback((photo: Photo) => {
    dispatch({ type: 'TOG_FAV', payload: photo });
  }, []);

  const handlePreviousPage = useCallback(() => {
    setPage((current) => Math.max(current - 1, 1));
  }, []);

  const handleNextPage = useCallback(() => {
    setPage((current) => current + 1);
  }, []);

  return (
    <div className="min-h-screen bg-gray-50/50 text-gray-900 antialiased">
      <GalleryHeader
        favoritesCount={favorites.length}
        searchTerm={searchTerm}
        onSearchChange={handleSearchChange}
        sidebarOpen={sidebarOpen}
        onToggleSidebar={() => setSidebarOpen((v) => !v)}
        page={page}
        onPreviousPage={handlePreviousPage}
        onNextPage={handleNextPage}
      />
      {/* Main + optional sidebar (inline section) */}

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
              src={`${PHOTOS_BASE_URL}/id/${selectedPhoto.id}/1400/1400`}
              alt={`By ${selectedPhoto.author}`}
              className="max-h-[90vh] w-full object-contain bg-black"
            />
          </div>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 py-8 sm:px-8">
        <main className={`flex-1 ${sidebarOpen ? 'mr-80' : ''}`}>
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

      {/* Fixed favorites panel on the right (individually scrollable, single vertical divider) */}
      <aside
        className={`fixed right-0 top-16 h-[calc(100vh-4rem)] w-80 bg-white border-l border-gray-100 p-4 overflow-y-auto shadow-lg z-40 transform transition-transform duration-300 ${
          sidebarOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
        aria-hidden={!sidebarOpen}
      >
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-lg font-semibold text-gray-900">Favorites</h3>
          <div className="flex items-center gap-2">
            <p className="text-sm text-gray-500">{favorites.length} saved</p>
            <button
              type="button"
              onClick={() => setSidebarOpen(false)}
              className="inline-flex items-center justify-center rounded-lg px-3 py-1.5 text-sm font-medium transition-all bg-red-600 text-white focus:outline-none focus:ring-2 focus:ring-red-300 hover:bg-red-700"
              aria-label="Close favorites sidebar"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          </div>
        </div>

        {favorites.length === 0 ? (
          <p className="text-sm text-gray-500">No favorites yet. Click the heart on a photo to save it.</p>
        ) : (
          <div className="grid grid-cols-2 gap-3">
            {favorites.map((photo) => (
              <PhotoCard
                key={photo.id}
                photo={photo}
                isFavorite={true}
                onToggleFavorite={handleToggleFavorite}
                onOpen={(p) => {
                  handleOpenPhoto(p);
                  setSidebarOpen(false);
                }}
              />
            ))}
          </div>
        )}
      </aside>
    </div>
  );
}
