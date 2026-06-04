import type { Photo } from '../types';
import { useEffect, useState } from 'react';

export function useFetchPhotos() {
    const [photos, setPhotos] = useState<Photo[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);
    useEffect(() => {
        async function fetchPhotos() {
            try {
                setLoading(true); 
                setError(null);
                const response = await fetch('https://picsum.photos/v2/list?limit=30');
                if(!response.ok) throw new Error('Server error');
                const data = await response.json();
                setPhotos(data);
            } catch (err) {
                setError("We couldn't load the gallery pictures right now. Please check you internet connection or try again later.");
            } finally {
                setLoading(false);
            }
        }
        fetchPhotos();
    }, []);
    return { photos, loading, error };
}