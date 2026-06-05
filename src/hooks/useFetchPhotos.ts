import type { Photo } from '../types';
import { useEffect, useState } from 'react';

export function useFetchPhotos(page = 1, limit = 30) {
    const [photos, setPhotos] = useState<Photo[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);
    useEffect(() => {
        async function fetchPhotos() {
            try {
                setLoading(true);
                setError(null);
                const photosBaseUrl = import.meta.env.VITE_PHOTOS_BASE_URL;
                const url = new URL('/v2/list', photosBaseUrl);
                url.searchParams.set('page', String(page));
                url.searchParams.set('limit', String(limit));
                const response = await fetch(url.toString());
                if (!response.ok) throw new Error('Server error');
                const data = await response.json();
                setPhotos(data);
            } catch (err) {
                setError("We couldn't load the gallery pictures right now. Please check you internet connection or try again later.");
            } finally {
                setLoading(false);
            }
        }
        fetchPhotos();
    }, [page, limit]);
    return { photos, loading, error };
}