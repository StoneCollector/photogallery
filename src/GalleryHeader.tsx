interface GalleryHeaderProps {
  favoritesCount: number;
  searchTerm: string;
  onSearchChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
}

export function GalleryHeader({ favoritesCount, searchTerm, onSearchChange }: GalleryHeaderProps) {
  return (
    <header className="sticky top-0 z-10 bg-white/90 backdrop-blur-md border-b border-[#c8e0ca] px-6 py-3 sm:px-8">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">

        {/* Brand */}
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 bg-[#4E9459] rounded-lg flex items-center justify-center flex-shrink-0">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect x="1" y="1" width="6" height="6" rx="1.5" fill="white" fillOpacity="0.9" />
              <rect x="9" y="1" width="6" height="6" rx="1.5" fill="white" fillOpacity="0.9" />
              <rect x="1" y="9" width="6" height="6" rx="1.5" fill="white" fillOpacity="0.9" />
              <rect x="9" y="9" width="6" height="6" rx="1.5" fill="white" fillOpacity="0.55" />
            </svg>
          </div>
          <div>
            <h1 className="text-base font-semibold tracking-tight text-gray-900 leading-none">
              PhotoGallery
            </h1>
            <span className="inline-flex items-center gap-1 mt-1 bg-[#edf5ee] text-[#2e6b35] text-[11.5px] font-medium px-2 py-0.5 rounded-full border border-[#c0dbc2]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#4E9459] inline-block" />
              {favoritesCount} favorites saved
            </span>
          </div>
        </div>

        {/* Search */}
        <div className="relative w-full sm:w-56">
          <svg
            className="absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none text-[#7ab880]"
            width="15" height="15" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"
          >
            <circle cx="6.5" cy="6.5" r="4.5" stroke="currentColor" strokeWidth="1.75" />
            <path d="M10 10L14 14" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
          </svg>
          <input
            type="text"
            value={searchTerm}
            onChange={onSearchChange}
            placeholder="Search by artist…"
            className="w-full pl-8 pr-3 py-[7px] text-sm bg-gray-50 border border-[#d2e8d4] rounded-[10px] text-gray-900 placeholder:text-gray-400 focus:bg-white focus:border-[#4E9459] focus:ring-2 focus:ring-[#4E9459]/10 outline-none transition-all duration-150"
          />
        </div>

      </div>
    </header>
  );
}