import React from 'react';
import RoomCard from './RoomCard';

const FavoritesList = ({ rooms, favorites, toggleFavorite, onRoomClick }) => {
  const favoriteRooms = rooms.filter(room => favorites.includes(room.id));

  if (favoriteRooms.length === 0) {
    return (
      <div
        className="glass-panel rounded-2xl overflow-hidden border-2 border-dashed border-brand-200/60 dark:border-brand-400/20"
      >
        <div className="p-6 text-center">
          <div
            className="h-14 w-14 rounded-2xl mx-auto mb-3 flex items-center justify-center"
            style={{
              background: 'linear-gradient(135deg, rgba(239,68,68,0.08) 0%, rgba(239,68,68,0.05) 100%)',
              border: '1.5px solid rgba(239,68,68,0.12)',
            }}
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"
              strokeWidth={1.5} stroke="#ef4444" className="w-7 h-7">
              <path strokeLinecap="round" strokeLinejoin="round"
                d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
            </svg>
          </div>
          <p className="font-semibold text-sm text-slate-800 dark:text-slate-200 mb-1">No saved properties</p>
          <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
            Tap the ❤️ on any listing to save it here
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="glass-panel rounded-2xl overflow-hidden">
      {/* Header */}
      <div
        className="px-5 py-4 flex items-center justify-between"
        style={{
          background: 'linear-gradient(135deg, rgba(239,68,68,0.06) 0%, rgba(239,68,68,0.03) 100%)',
          borderBottom: '1px solid rgba(239,68,68,0.08)',
        }}
      >
        <div className="flex items-center gap-2">
          <div
            className="h-7 w-7 rounded-lg flex items-center justify-center"
            style={{ background: 'rgba(239,68,68,0.1)' }}
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="#ef4444"
              className="w-4 h-4">
              <path d="M11.645 20.91l-.007-.003-.022-.012a15.247 15.247 0 01-.383-.218 25.18 25.18 0 01-4.244-3.17C4.688 15.36 2.25 12.174 2.25 8.25 2.25 5.322 4.714 3 7.688 3A5.5 5.5 0 0112 5.052 5.5 5.5 0 0116.313 3c2.973 0 5.437 2.322 5.437 5.25 0 3.925-2.438 7.111-4.739 9.256a25.175 25.175 0 01-4.244 3.17 15.247 15.247 0 01-.383.219l-.022.012-.007.004-.003.001a.752.752 0 01-.704 0l-.003-.001z" />
            </svg>
          </div>
          <h2 className="font-bold text-sm text-slate-900 dark:text-slate-50">Saved Properties</h2>
        </div>
        <span
          className="text-xs font-bold px-2.5 py-1 rounded-full"
          style={{
            background: 'rgba(239,68,68,0.1)',
            color: '#ef4444',
            border: '1px solid rgba(239,68,68,0.15)',
          }}
        >
          {favoriteRooms.length}
        </span>
      </div>

      {/* Cards */}
      <div className="p-3 space-y-3">
        {favoriteRooms.map(room => (
          <RoomCard
            key={room.id}
            room={room}
            onClick={onRoomClick}
            isFavorite={true}
            toggleFavorite={toggleFavorite}
          />
        ))}
      </div>
    </div>
  );
};

export default FavoritesList;
