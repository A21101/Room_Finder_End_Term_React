import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { getOrCreateChat } from '../services/roomService';
import { useNavigate } from 'react-router-dom';
import SafeImage from './SafeImage';

const RoomModal = ({ room, onClose, onOpenChat }) => {
  const { currentUser, userData } = useAuth();
  const navigate = useNavigate();
  const [imgError, setImgError] = React.useState(false);

  // Reset image error state when room changes
  React.useEffect(() => { setImgError(false); }, [room?.id]);

  const mainImageUrl = room?.imageUrl || (room?.images && room?.images[0]);

  // Close on Escape key
  useEffect(() => {
    if (!room) return;
    const handler = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [room, onClose]);

  if (!room) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center p-0 sm:p-6">
      {/* Backdrop */}
      <div
        className="absolute inset-0 animate-fade-in"
        style={{ background: 'rgba(7,11,26,0.75)', backdropFilter: 'blur(6px)' }}
        onClick={onClose}
      />

      {/* Modal */}
      <div
        className="modal-enter relative w-full max-w-4xl overflow-hidden flex flex-col glass-panel rounded-t-3xl sm:rounded-3xl max-h-[92vh] shadow-2xl"
      >
        {/* On mobile: drag handle */}
        <div className="sm:hidden flex justify-center pt-3 pb-1 shrink-0">
          <div className="h-1 w-10 rounded-full bg-slate-300/70 dark:bg-slate-600/60" />
        </div>

        {/* Close button */}
        <button
          onClick={onClose}
          id="modal-close-btn"
          className="absolute top-4 right-4 z-10 h-9 w-9 flex items-center justify-center rounded-full transition-all duration-200 bg-white/80 dark:bg-slate-900/60 border border-brand-200/40 dark:border-brand-400/20 backdrop-blur-md hover:bg-white dark:hover:bg-slate-900"
          aria-label="Close modal"
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"
            strokeWidth={2.5} stroke="currentColor" className="w-4 h-4 text-brand-600 dark:text-brand-300">
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {/* Scrollable body */}
        <div className="overflow-y-auto flex-1">
          {/* Hero image */}
          <div className="relative w-full h-56 sm:h-72 bg-slate-200 shrink-0">
            <SafeImage
              src={mainImageUrl}
              alt={room.title}
              className="w-full h-full object-cover"
            />
            {/* Gradient overlay */}
            <div
              className="absolute inset-0"
              style={{ background: 'linear-gradient(to top, rgba(10,15,40,0.6) 0%, transparent 55%)' }}
            />
            {/* Badges on image */}
            <div className="absolute bottom-4 left-5 right-5 flex items-end justify-between">
              <div>
                <span
                  className="inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-lg"
                  style={{ background: 'rgba(255,255,255,0.15)', backdropFilter: 'blur(8px)', color: '#fff', border: '1px solid rgba(255,255,255,0.25)' }}
                >
                  {room.type === 'Room' ? '🏠' : '🏢'} {room.type}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span
                  className="inline-flex items-center gap-1 text-xs font-bold px-2.5 py-1.5 rounded-lg"
                  style={{ background: 'rgba(251,191,36,0.9)', color: '#78350f' }}
                >
                  ⭐ {room.rating} ({room.reviews} reviews)
                </span>
                <span
                  className="text-xs font-medium px-2.5 py-1.5 rounded-lg"
                  style={{ background: 'rgba(255,255,255,0.18)', backdropFilter: 'blur(8px)', color: '#fff' }}
                >
                  {room.images?.length || 1} photos
                </span>
              </div>
            </div>
          </div>

          {/* Content grid */}
          <div className="p-5 sm:p-8 flex flex-col lg:flex-row gap-8">

            {/* Left: Details */}
            <div className="flex-1 min-w-0">
              {/* Title and location */}
              <h2
                className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-slate-50 leading-tight mb-2"
                style={{ fontFamily: "'Outfit', sans-serif", letterSpacing: '-0.02em' }}
              >
                {room.title}
              </h2>
              <p className="flex items-center gap-1.5 text-slate-600 dark:text-slate-300 text-sm mb-6">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"
                  strokeWidth={1.5} stroke="#4263f5" className="w-4 h-4 shrink-0">
                  <path strokeLinecap="round" strokeLinejoin="round"
                    d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round"
                    d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                </svg>
                {room.location}, <span className="font-semibold text-brand-600 dark:text-brand-300">{room.city}</span>
              </p>

              <div
                className="h-px mb-6"
                style={{ background: 'linear-gradient(90deg, rgba(66,99,245,0.15), transparent)' }}
              />

              {/* Description */}
              <div className="mb-6">
                <h3 className="font-bold text-slate-900 dark:text-slate-50 text-base mb-2.5">About this place</h3>
                <p className="text-slate-700 dark:text-slate-300 text-sm leading-relaxed">{room.description}</p>
              </div>

              {/* Amenities */}
              <div className="mb-6">
                <h3 className="font-bold text-slate-900 dark:text-slate-50 text-base mb-3">What this place offers</h3>
                <div className="grid grid-cols-2 gap-2">
                  {room.amenities.map((amenity, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-2.5 text-sm text-slate-800 dark:text-slate-100 rounded-xl px-3 py-2.5 bg-brand-50/60 dark:bg-brand-900/20 border border-brand-200/40 dark:border-brand-400/15"
                    >
                      <div
                        className="h-5 w-5 rounded-full flex items-center justify-center shrink-0"
                        style={{ background: 'rgba(66,99,245,0.1)' }}
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"
                          strokeWidth={2.5} stroke="#4263f5" className="w-3 h-3">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                        </svg>
                      </div>
                      {amenity}
                    </div>
                  ))}
                </div>
              </div>

              {/* Host info */}
              <div
                className="flex items-center gap-4 p-4 rounded-2xl bg-gradient-to-br from-brand-50/60 to-white/40 dark:from-brand-900/20 dark:to-slate-900/10 border border-brand-200/40 dark:border-brand-400/15"
              >
                <SafeImage
                  src={room.ownerAvatar || room.host?.avatar}
                  alt={room.ownerName || room.host?.name}
                  className="w-12 h-12 rounded-full object-cover shadow-md"
                  style={{ border: '2px solid rgba(66,99,245,0.2)' }}
                />
                <div>
                  <h4 className="font-bold text-slate-900 dark:text-slate-50 text-sm">Hosted by {room.ownerName || room.host?.name}</h4>
                  <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">
                    <span
                      className="inline-flex items-center gap-1 text-xs font-semibold mr-2 px-1.5 py-0.5 rounded bg-brand-50 dark:bg-brand-900/30 text-brand-700 dark:text-brand-300 border border-brand-200/40 dark:border-brand-400/15"
                    >
                      ✓ Superhost
                    </span>
                    Joined in 2021
                  </p>
                </div>
              </div>
            </div>

            {/* Right: Booking panel */}
            <div className="lg:w-72 shrink-0">
              <div
                className="glass-panel rounded-2xl overflow-hidden sticky top-6 border border-brand-200/40 dark:border-brand-400/15 shadow-lg"
              >
                {/* Price header */}
                <div
                  className="px-6 py-5"
                  style={{
                    background: 'linear-gradient(135deg, rgba(66,99,245,0.06) 0%, rgba(124,58,237,0.04) 100%)',
                    borderBottom: '1px solid rgba(66,99,245,0.08)',
                  }}
                >
                  <div className="flex items-baseline gap-1">
                    <span
                      className="text-3xl font-extrabold"
                      style={{ color: '#4263f5', fontFamily: "'Outfit', sans-serif", letterSpacing: '-0.03em' }}
                    >
                      ₹{room.price.toLocaleString('en-IN')}
                    </span>
                    <span className="text-slate-500 dark:text-slate-400 text-sm font-medium">/ month</span>
                  </div>
                  <div className="stat-badge available mt-2">
                    <span>●</span> Available Now
                  </div>
                </div>

                {/* Fields and CTAs */}
                <div className="px-6 py-5 space-y-3">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400 mb-1.5">
                      Move-in Date
                    </label>
                    <input
                      type="date"
                      id="move-in-date"
                      className="input-field text-sm"
                    />
                  </div>

                  <button
                    id="contact-host-btn"
                    className="btn-primary w-full py-3 text-sm"
                    onClick={async () => {
                      if (!currentUser) return navigate("/login");
                      const ownerId = room.ownerId || room.host?.id || "fallback_id";
                      const chatId = await getOrCreateChat(currentUser.uid, ownerId, room.id);
                      onOpenChat({ id: chatId, name: room.ownerName || room.host?.name });
                      onClose();
                    }}
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"
                      strokeWidth={2} stroke="currentColor" className="w-4 h-4">
                      <path strokeLinecap="round" strokeLinejoin="round"
                        d="M8.625 12a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H8.25m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H12m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0h-.375M21 12c0 4.556-4.03 8.25-9 8.25a9.764 9.764 0 01-2.555-.337A5.972 5.972 0 015.41 20.97a.75.75 0 01-1.154-.63 4.5 4.5 0 001.203-2.551C3.411 16.32 3 14.35 3 12c0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25z" />
                    </svg>
                    Chat with Host
                  </button>

                  <button
                    id="save-later-btn"
                    className="btn-secondary w-full py-3 text-sm"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"
                      strokeWidth={2} stroke="currentColor" className="w-4 h-4">
                      <path strokeLinecap="round" strokeLinejoin="round"
                        d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
                    </svg>
                    Save for Later
                  </button>

                  <p className="text-center text-xs text-slate-500 dark:text-slate-400 pt-1">You won't be charged yet</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RoomModal;
