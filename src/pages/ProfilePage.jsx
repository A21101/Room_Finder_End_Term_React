import React from "react";
import { useAuth } from "../context/AuthContext";
import { useRooms } from "../hooks/useRooms";
import RoomCard from "../components/RoomCard";
import { AiOutlineLogout, AiOutlineUser, AiOutlineHeart } from "react-icons/ai";
import { useNavigate } from "react-router-dom";
import { toggleFavoriteRoom } from "../services/roomService";

const ProfilePage = () => {
  const { currentUser, userData, logout } = useAuth();
  const { rooms } = useRooms();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await logout();
      navigate("/");
    } catch (err) {
      console.error("Failed to log out", err);
    }
  };

  const favoriteRooms = rooms.filter(room => 
    userData?.savedRooms?.includes(room.id)
  );

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar Info */}
          <div className="lg:col-span-1">
            <div className="glass-panel rounded-3xl p-8 sticky top-24">
              <div className="flex flex-col items-center text-center">
                <div className="w-24 h-24 rounded-full bg-brand-100 dark:bg-brand-900 overflow-hidden mb-4 border-4 border-white dark:border-slate-800 shadow-xl">
                  {currentUser.photoURL ? (
                    <img src={currentUser.photoURL} alt="Profile" className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-brand-600">
                      <AiOutlineUser size={48} />
                    </div>
                  )}
                </div>
                <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
                  {userData?.displayName || "Guest User"}
                </h2>
                <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">{currentUser.email}</p>
                
                <button
                  onClick={handleLogout}
                  className="mt-8 flex items-center justify-center gap-2 text-red-600 font-bold hover:bg-red-50 dark:hover:bg-red-900/20 w-full py-3 rounded-xl transition-all"
                >
                  <AiOutlineLogout size={20} />
                  Log Out
                </button>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            <div className="mb-8 flex items-center justify-between">
              <h3 className="text-2xl font-extrabold text-slate-900 dark:text-white flex items-center gap-3">
                <AiOutlineHeart className="text-red-500" />
                My Saved Rooms ({favoriteRooms.length})
              </h3>
            </div>

            {favoriteRooms.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {favoriteRooms.map(room => (
                  <RoomCard
                    key={room.id}
                    room={room}
                    isFavorite={true}
                    toggleFavorite={() => toggleFavoriteRoom(currentUser.uid, room.id, true)}
                    onClick={() => {}} // Could navigate to room details or open modal
                  />
                ))}
              </div>
            ) : (
              <div className="glass-panel rounded-3xl p-12 text-center">
                <div className="w-16 h-16 bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-400">
                  <AiOutlineHeart size={32} />
                </div>
                <h4 className="text-lg font-bold text-slate-900 dark:text-white">No saved rooms yet</h4>
                <p className="text-slate-500 dark:text-slate-400 mt-2">Explore rooms and click the heart icon to save them here.</p>
                <button
                  onClick={() => navigate("/")}
                  className="btn-primary mt-6 px-8"
                >
                  Explore Rooms
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
