import { useState, useMemo, useCallback, useReducer, useEffect } from 'react';
import { useFetchPhotos } from './hooks/useFetchPhotos';
import { favReducer } from './reducers/favReducer';
import { PhotoCard } from './components/PhotoCard';
import { Spinner } from './components/Spinner';
import { ErrorMessage } from './components/ErrorMessage';
import type { Photo } from './types';

export default function App() {
  const { photos, loading, error } = useFetchPhotos();
  const [searchTerm, setSearchTerm] = useState<string>('');
  
  // Initialize useReducer with empty array, hydrate from localStorage on mount
  const [favorites, dispatch] = useReducer(favReducer, []);

  useEffect(() => {
    try {
      const saved = localStorage.getItem('gallery_favorites');
      if (saved) {
        dispatch({ type: 'SET_INIT', payload: JSON.parse(saved) });
      }
    } catch (e) {
      console.error("Failed to parse favorites from local storage", e);
    }
  }, []);

  // Requirement 7: useCallback on the input search handler
  const handleSearchChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
  }, []);

  // Requirement 7: useMemo computes client-side filtered photos down locally 
  const filteredPhotos = useMemo(() => {
    if (!searchTerm.trim()) return photos;
    return photos.filter((photo) =>
      photo.author.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [photos, searchTerm]);

  // Action dispatcher handler
  const handleToggleFavorite = useCallback((photo: Photo) => {
    dispatch({ type: 'TOG_FAV', payload: photo });
  }, []);

  return (
    <div className="min-h-screen bg-gray-50/50 text-gray-900 antialiased">
      {/* Header Container */}
      <header className="sticky top-0 z-10 bg-white/80 backdrop-blur-md border-b border-gray-100 px-4 py-4 sm:px-8">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-gray-900">PhotoGallery</h1>
            <p className="text-xs text-gray-500 mt-0.5">Favorites saved: {favorites.length}</p>
          </div>

          {/* Requirement 4: Search Input bar */}
          <div className="relative w-full sm:max-w-xs">
            <input
              type="text"
              value={searchTerm}
              onChange={handleSearchChange}
              placeholder="Search by artist..."
              className="w-full pl-4 pr-10 py-2 text-sm bg-gray-100 border border-transparent rounded-xl focus:bg-white focus:border-indigo-500 focus:outline-none transition-all"
            />
          </div>
        </div>
      </header>

      {/* Main Container */}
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
              /* Requirement 3: Responsive Grid Layout */
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {filteredPhotos.map((photo) => {
                  const isFav = favorites.some((f) => f.id === photo.id);
                  return (
                    <PhotoCard
                      key={photo.id}
                      photo={photo}
                      isFavorite={isFav}
                      onToggleFavorite={handleToggleFavorite}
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