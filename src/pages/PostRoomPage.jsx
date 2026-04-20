import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { addRoom } from "../services/roomService";
import { AiOutlineCloudUpload, AiOutlineHome, AiOutlineDollar, AiOutlineEnvironment } from "react-icons/ai";
import { citiesList } from "../data/rooms";

const PostRoomPage = () => {
  const { currentUser, userData } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [imageFile, setImageFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState("");

  const [formData, setFormData] = useState({
    title: "",
    type: "Room",
    price: "",
    city: "",
    location: "",
    description: "",
    amenities: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImageFile(file);
      setPreviewUrl(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!imageFile) return setError("Please upload an image");

    try {
      setError("");
      setLoading(true);

      const roomData = {
        ...formData,
        price: Number(formData.price),
        amenities: formData.amenities.split(",").map(a => a.trim()).filter(a => a),
        ownerId: currentUser.uid,
        ownerName: userData?.displayName || currentUser.displayName || "Owner",
        ownerAvatar: currentUser.photoURL || null,
        rating: 5.0, // Default rating for new posts
        reviews: 0
      };

      await addRoom(roomData, imageFile);
      navigate("/");
    } catch (err) {
      setError("Failed to post room: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 py-12 px-4">
      <div className="max-w-3xl mx-auto">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white">Post a New Room</h2>
            <p className="text-slate-500 dark:text-slate-400 mt-2">Fill in the details to list your property</p>
          </div>
          <button onClick={() => navigate("/")} className="btn-secondary">Cancel</button>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-xl mb-6 text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Image Upload */}
          <div className="glass-panel rounded-3xl p-8 border-2 border-dashed border-slate-200 dark:border-slate-800 hover:border-brand-500 transition-colors">
            <input
              type="file"
              accept="image/*"
              id="image-upload"
              className="hidden"
              onChange={handleImageChange}
            />
            <label htmlFor="image-upload" className="cursor-pointer flex flex-col items-center justify-center">
              {previewUrl ? (
                <div className="relative w-full aspect-video rounded-2xl overflow-hidden">
                  <img src={previewUrl} alt="Preview" className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
                    <p className="text-white font-bold">Change Image</p>
                  </div>
                </div>
              ) : (
                <div className="text-center">
                  <div className="w-16 h-16 bg-brand-50 dark:bg-brand-900/30 rounded-full flex items-center justify-center mx-auto mb-4 text-brand-600">
                    <AiOutlineCloudUpload size={32} />
                  </div>
                  <p className="text-lg font-bold text-slate-900 dark:text-white">Click to upload image</p>
                  <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">PNG, JPG up to 5MB</p>
                </div>
              )}
            </label>
          </div>

          <div className="glass-panel rounded-3xl p-8 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700 dark:text-slate-300">Property Title</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400">
                    <AiOutlineHome size={18} />
                  </div>
                  <input
                    type="text"
                    name="title"
                    required
                    className="input-field pl-11"
                    placeholder="e.g. Premium Studio in Mumbai"
                    value={formData.title}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700 dark:text-slate-300">Property Type</label>
                <select
                  name="type"
                  className="input-field"
                  value={formData.type}
                  onChange={handleChange}
                >
                  <option value="Room">Room</option>
                  <option value="PG">PG</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700 dark:text-slate-300">Monthly Rent (₹)</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400">
                    <AiOutlineDollar size={18} />
                  </div>
                  <input
                    type="number"
                    name="price"
                    required
                    className="input-field pl-11"
                    placeholder="e.g. 15000"
                    value={formData.price}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700 dark:text-slate-300">City</label>
                <select
                  name="city"
                  required
                  className="input-field"
                  value={formData.city}
                  onChange={handleChange}
                >
                  <option value="">Select City</option>
                  {citiesList.map(city => <option key={city} value={city}>{city}</option>)}
                </select>
              </div>

              <div className="col-span-1 md:col-span-2 space-y-2">
                <label className="text-sm font-bold text-slate-700 dark:text-slate-300">Location/Address</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400">
                    <AiOutlineEnvironment size={18} />
                  </div>
                  <input
                    type="text"
                    name="location"
                    required
                    className="input-field pl-11"
                    placeholder="e.g. Andheri West, near Station"
                    value={formData.location}
                    onChange={handleChange}
                  />
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700 dark:text-slate-300">Amenities (comma separated)</label>
              <input
                type="text"
                name="amenities"
                className="input-field"
                placeholder="e.g. WiFi, AC, Furnished, Kitchen"
                value={formData.amenities}
                onChange={handleChange}
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700 dark:text-slate-300">Description</label>
              <textarea
                name="description"
                rows="4"
                className="input-field py-3 resize-none"
                placeholder="Describe your property details, house rules, etc."
                value={formData.description}
                onChange={handleChange}
              ></textarea>
            </div>

            <button
              disabled={loading}
              type="submit"
              className="btn-primary w-full py-4 text-lg mt-4"
            >
              {loading ? "Posting Property..." : "Post Property"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default PostRoomPage;
