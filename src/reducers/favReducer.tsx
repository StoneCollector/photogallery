import type { Photo } from '../types';
export type FavState = Photo[];
export type FavAction = 
    { type: 'TOG_FAV'; payload: Photo } | 
    { type: 'SET_INIT'; payload: Photo[] };

export function favReducer(state: FavState, action: FavAction): FavState {
    switch (action.type) {
        case 'TOG_FAV': {
            const isFav = state.some(photo => photo.id === action.payload.id);
            const newFavs = isFav                
                ? state.filter(photo => photo.id !== action.payload.id)
                : [...state, action.payload];
            localStorage.setItem('favs', JSON.stringify(newFavs));
            return newFavs;
    }
    case 'SET_INIT':
        return action.payload;
    default:
        return state;
}
}