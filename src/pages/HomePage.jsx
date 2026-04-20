import React, { useState, useMemo } from 'react';
import Header from '../components/Header';
import SidebarFilter from '../components/SidebarFilter';
import RoomList from '../components/RoomList';
import RoomModal from '../components/RoomModal';
import { useRooms } from '../hooks/useRooms';
import { useAuth } from '../context/AuthContext';
import { useChat } from '../context/ChatContext';
import { toggleFavoriteRoom } from '../services/roomService';
import { useNavigate } from 'react-router-dom';
import { AiOutlinePlus } from 'react-icons/ai';

const HomePage = () => {
  const { rooms, loading } = useRooms();
  const { currentUser, userData, logout } = useAuth();
  const { openChat } = useChat();
  const navigate = useNavigate();

  const [darkMode, setDarkMode] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState({ city: '', type: '', maxPrice: 50000, sortBy: 'recommended' });
  const [selectedRoom, setSelectedRoom] = useState(null);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    document.documentElement.classList.toggle('dark');
  };

  const handleToggleFavorite = async (roomId) => {
    if (!currentUser) {
      return navigate("/login");
    }
    const isFavorite = userData?.savedRooms?.includes(roomId);
    await toggleFavoriteRoom(currentUser.uid, roomId, isFavorite);
  };

  const filteredRooms = useMemo(() => {
    let res = rooms;
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      res = res.filter(r => 
        r.title.toLowerCase().includes(q) || 
        r.location.toLowerCase().includes(q) || 
        r.city.toLowerCase().includes(q)
      );
    }
    if (filters.city) res = res.filter(r => r.city === filters.city);
    if (filters.type) res = res.filter(r => r.type === filters.type);
    res = res.filter(r => r.price <= filters.maxPrice);
    
    if (filters.sortBy === 'price-low') res = [...res].sort((a, b) => a.price - b.price);
    else if (filters.sortBy === 'price-high') res = [...res].sort((a, b) => b.price - a.price);
    else if (filters.sortBy === 'rating') res = [...res].sort((a, b) => b.rating - a.rating);
    
    return res;
  }, [rooms, searchQuery, filters]);

  return (
    <div className="min-h-screen transition-colors duration-500" style={{ backgroundColor: "var(--rf-bg)" }}>
      <Header 
        darkMode={darkMode} 
        toggleDarkMode={toggleDarkMode} 
        searchQuery={searchQuery} 
        setSearchQuery={setSearchQuery} 
      />

      {/* Hero Strip */}
      <div className="relative overflow-hidden bg-gradient-to-r from-brand-700 via-brand-600 to-indigo-700 py-12">
        <div className="absolute inset-0 opacity-10 pointer-events-none" 
             style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '40px 40px' }} />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div>
              <h2 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight">
                Find Your Ideal Stay in India
              </h2>
              <p className="text-brand-100 mt-3 text-lg max-w-xl">
                Explore thousands of verified rooms and PGs. Join over 10,000 users finding homes every day.
              </p>
              
              <div className="mt-8 flex flex-wrap gap-4">
                <button 
                  onClick={() => navigate("/post-room")}
                  className="bg-white text-brand-700 font-bold px-6 py-3 rounded-xl flex items-center gap-2 hover:bg-brand-50 transition-all shadow-lg shadow-black/10"
                >
                  <AiOutlinePlus size={20} />
                  Post a Room
                </button>
                {!currentUser && (
                  <button 
                    onClick={() => navigate("/login")}
                    className="bg-brand-800/40 backdrop-blur-md text-white border border-white/20 font-bold px-6 py-3 rounded-xl hover:bg-brand-800/60 transition-all"
                  >
                    Login / Sign Up
                  </button>
                )}
                {currentUser && (
                  <button 
                    onClick={() => navigate("/profile")}
                    className="bg-brand-800/40 backdrop-blur-md text-white border border-white/20 font-bold px-6 py-3 rounded-xl hover:bg-brand-800/60 transition-all"
                  >
                    My Profile
                  </button>
                )}
              </div>
            </div>

            <div className="hidden lg:flex gap-4 shrink-0">
              <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-6 text-center w-32">
                <p className="text-3xl font-extrabold text-white">{rooms.length}+</p>
                <p className="text-xs text-brand-200 mt-1 uppercase font-bold tracking-wider">Rooms</p>
              </div>
              <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-6 text-center w-32">
                <p className="text-3xl font-extrabold text-white">50+</p>
                <p className="text-xs text-brand-200 mt-1 uppercase font-bold tracking-wider">Cities</p>
              </div>
              <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-6 text-center w-32">
                <p className="text-3xl font-extrabold text-white">24/7</p>
                <p className="text-xs text-brand-200 mt-1 uppercase font-bold tracking-wider">Support</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="flex flex-col lg:flex-row gap-10">
          {/* Sidebar */}
          <aside className="lg:w-72 shrink-0">
            <SidebarFilter filters={filters} setFilters={setFilters} />
          </aside>

          {/* Listings */}
          <div className="flex-1">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-xl font-extrabold text-slate-900 dark:text-white">
                {filteredRooms.length} {filteredRooms.length === 1 ? 'Room' : 'Rooms'} Found
                {filters.city && ` in ${filters.city}`}
              </h3>
            </div>

            {loading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[1, 2, 3, 4].map(i => (
                  <div key={i} className="glass-panel rounded-2xl aspect-[4/5] animate-pulse" />
                ))}
              </div>
            ) : filteredRooms.length > 0 ? (
              <RoomList 
                rooms={filteredRooms} 
                onRoomClick={setSelectedRoom} 
                favorites={userData?.savedRooms || []} 
                toggleFavorite={handleToggleFavorite} 
              />
            ) : (
              <div className="glass-panel rounded-3xl p-16 text-center">
                <p className="text-lg font-bold text-slate-900 dark:text-white">No rooms found matching your filters</p>
                <p className="text-slate-500 mt-2">Try adjusting your filters or search query.</p>
                <button 
                  onClick={() => setFilters({ city: '', type: '', maxPrice: 50000, sortBy: 'recommended' })}
                  className="btn-secondary mt-6"
                >
                  Clear All Filters
                </button>
              </div>
            )}
          </div>
        </div>
      </main>

      {selectedRoom && (
        <RoomModal 
          room={selectedRoom} 
          onClose={() => setSelectedRoom(null)} 
          onOpenChat={openChat}
        />
      )}
    </div>
  );
};

export default HomePage;
