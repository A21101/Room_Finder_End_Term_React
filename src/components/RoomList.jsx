import React from 'react';
import RoomCard from './RoomCard';

const RoomList = ({ rooms, onRoomClick, favorites, toggleFavorite }) => {
  if (rooms.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-center animate-fade-in">
        <div className="h-20 w-20 rounded-2xl flex items-center justify-center mb-5 bg-gradient-to-br from-brand-50/70 to-indigo-50/40 dark:from-brand-900/25 dark:to-slate-900/10 border border-brand-200/40 dark:border-brand-400/15">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"
            strokeWidth={1.3} stroke="currentColor"
            className="w-10 h-10 text-brand-600 dark:text-brand-300"
          >
            <path strokeLinecap="round" strokeLinejoin="round"
              d="M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" />
          </svg>
        </div>
        <h3
          className="text-xl font-bold text-slate-900 dark:text-white mb-2"
          style={{ fontFamily: "'Outfit', sans-serif" }}
        >
          No properties found
        </h3>
        <p className="text-slate-500 dark:text-slate-400 max-w-xs text-sm leading-relaxed">
          We couldn't find any properties matching your current filters. Try adjusting your search or price range.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5 card-stagger">
      {rooms.map((room) => (
        <RoomCard
          key={room.id}
          room={room}
          onClick={onRoomClick}
          isFavorite={favorites.includes(room.id)}
          toggleFavorite={toggleFavorite}
        />
      ))}
    </div>
  );
};

export default RoomList;
