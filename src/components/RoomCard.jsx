import React from 'react';
import SafeImage from "./SafeImage";

const RoomCard = ({ room, onClick, isFavorite, toggleFavorite }) => {
  return (
    <div
      className="room-card group animate-fade-in-up"
      onClick={() => onClick(room)}
    >
      {/* Image */}
      <div className="relative aspect-[4/3] overflow-hidden bg-slate-100 dark:bg-slate-800">
        <SafeImage
          src={room.imageUrl || (room.images && room.images[0])}
          alt={room.title}
          className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-700 ease-out"
        />
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        {/* Badges */}
        <div className="absolute top-3 left-3 flex gap-2">
          <span className="text-xs font-bold px-2.5 py-1 rounded-lg shadow-sm text-white"
            style={{ background: room.type === 'PG' ? 'linear-gradient(135deg,#7c3aed,#4f46e5)' : 'linear-gradient(135deg,#0ea5e9,#2563eb)' }}>
            {room.type}
          </span>
          <span className="bg-amber-400 text-amber-900 text-xs font-bold px-2.5 py-1 rounded-lg shadow-sm flex items-center gap-1">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-3 h-3">
              <path fillRule="evenodd" d="M10.868 2.884c-.321-.772-1.415-.772-1.736 0l-1.83 4.401-4.753.381c-.833.067-1.171 1.107-.536 1.651l3.62 3.102-1.106 4.637c-.194.813.691 1.456 1.405 1.02L10 15.591l4.069 2.485c.713.436 1.598-.207 1.404-1.02l-1.106-4.637 3.62-3.102c.635-.544.297-1.584-.536-1.65l-4.752-.382-1.831-4.401z" clipRule="evenodd" />
            </svg>
            {room.rating}
          </span>
        </div>

        {/* Favorite */}
        <button
          onClick={(e) => { e.stopPropagation(); toggleFavorite(room.id); }}
          className={`absolute top-3 right-3 p-2 rounded-full backdrop-blur-md transition-all active:scale-90 ${
            isFavorite
              ? 'bg-red-500 text-white shadow-lg shadow-red-500/40'
              : 'bg-white/70 hover:bg-white/95 text-slate-700 dark:bg-slate-900/60 dark:hover:bg-slate-900/80 dark:text-slate-200 border border-white/40 dark:border-slate-700/60'
          }`}
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill={isFavorite ? 'currentColor' : 'none'} viewBox="0 0 24 24" strokeWidth={isFavorite ? 0 : 1.5} stroke="currentColor" className="w-4 h-4">
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
          </svg>
        </button>
      </div>

      {/* Content */}
      <div className="p-4 flex flex-col flex-grow">
        <div className="flex justify-between items-start gap-2 mb-1.5">
          <h3 className="font-bold text-slate-900 dark:text-slate-50 line-clamp-1 group-hover:text-brand-600 transition-colors text-sm">
            {room.title}
          </h3>
          <div className="shrink-0 text-right">
            <p className="font-extrabold text-lg leading-none bg-gradient-to-r from-brand-600 to-indigo-600 bg-clip-text text-transparent">₹{room.price.toLocaleString('en-IN')}</p>
            <p className="text-[10px] text-slate-500 dark:text-slate-400 font-medium">/month</p>
          </div>
        </div>

        <p className="text-xs text-slate-600 dark:text-slate-300 flex items-center gap-1 mb-3">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-3.5 h-3.5 shrink-0 text-brand-400">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
          </svg>
          <span className="truncate">{room.location}, {room.city}</span>
        </p>

        <div className="mt-auto flex flex-wrap gap-1.5">
          {room.amenities.slice(0, 3).map((amenity, idx) => (
            <span key={idx} className="text-[11px] px-2 py-0.5 bg-brand-50 dark:bg-brand-900/20 text-brand-700 dark:text-brand-300 rounded-md font-medium">
              {amenity}
            </span>
          ))}
          {room.amenities.length > 3 && (
            <span className="text-[11px] px-2 py-0.5 bg-slate-100 dark:bg-slate-700/50 text-slate-500 dark:text-slate-400 rounded-md font-medium">
              +{room.amenities.length - 3} more
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

export default RoomCard;
