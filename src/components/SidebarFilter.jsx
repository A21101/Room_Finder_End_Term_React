import React from 'react';
import { citiesList } from '../data/rooms';

const SidebarFilter = ({ filters, setFilters }) => {
  const handleTypeChange = (type) => setFilters(prev => ({ ...prev, type: prev.type === type ? '' : type }));
  const handlePriceChange = (e) => setFilters(prev => ({ ...prev, maxPrice: Number(e.target.value) }));
  const handleSortChange = (e) => setFilters(prev => ({ ...prev, sortBy: e.target.value }));
  const handleCityChange = (e) => setFilters(prev => ({ ...prev, city: e.target.value }));

  return (
    <div className="glass-panel rounded-2xl p-5 h-fit sticky top-24 space-y-5 border border-[var(--rf-border)] shadow-sm">

      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-base font-bold text-slate-800 dark:text-white flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg" style={{ background: 'linear-gradient(135deg,#2563eb,#4f46e5)' }}>
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="white" className="w-4 h-4">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 3c2.755 0 5.455.232 8.083.678.533.09.917.556.917 1.096v1.044a2.25 2.25 0 01-.659 1.591l-5.432 5.432a2.25 2.25 0 00-.659 1.591v2.927a2.25 2.25 0 01-1.244 2.013L9.75 21v-6.568a2.25 2.25 0 00-.659-1.591L3.659 7.409A2.25 2.25 0 013 5.818V4.774c0-.54.384-1.006.917-1.096A48.32 48.32 0 0112 3z" />
            </svg>
          </span>
          Filters
        </h2>
        <button
          onClick={() => setFilters({ city: '', type: '', maxPrice: 50000, sortBy: 'recommended' })}
          className="text-xs text-brand-600 dark:text-brand-400 font-semibold hover:underline transition-all"
        >
          Clear All
        </button>
      </div>

      {/* City */}
      <div>
        <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2 block">City</label>
        <select className="input-field text-sm" value={filters.city} onChange={handleCityChange}>
          <option value="">All Cities ({citiesList.length})</option>
          {citiesList.map(city => <option key={city} value={city}>{city}</option>)}
        </select>
      </div>

      {/* Property Type */}
      <div>
        <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2 block">Property Type</label>
        <div className="flex rounded-2xl p-1 bg-slate-100/80 dark:bg-slate-800/60 border border-[var(--rf-border)]">
          {['Room', 'PG'].map(type => (
            <button
              key={type}
              onClick={() => handleTypeChange(type)}
              className={`flex-1 py-2 text-sm rounded-xl font-semibold transition-all ${
                filters.type === type
                  ? 'text-white shadow-md bg-gradient-to-br from-brand-600 to-indigo-600'
                  : 'text-slate-700 dark:text-slate-200 hover:bg-white/70 dark:hover:bg-slate-900/40'
              }`}
            >
              {type}
            </button>
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div>
        <div className="flex justify-between items-center mb-2">
          <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Max Price</label>
          <span className="text-xs font-bold text-brand-600 dark:text-brand-400 bg-brand-50 dark:bg-brand-900/30 px-2.5 py-1 rounded-lg">
            ₹{filters.maxPrice.toLocaleString('en-IN')}
          </span>
        </div>
        <input
          type="range" min="5000" max="50000" step="1000"
          value={filters.maxPrice} onChange={handlePriceChange}
          className="price-slider"
        />
        <div className="flex justify-between text-[10px] text-slate-500 dark:text-slate-400 mt-1.5 font-medium">
          <span>₹5,000</span>
          <span>₹50,000+</span>
        </div>
      </div>

      {/* Sort By */}
      <div>
        <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2 block">Sort By</label>
        <select className="input-field text-sm" value={filters.sortBy} onChange={handleSortChange}>
          <option value="recommended">⭐ Recommended</option>
          <option value="price-low">💰 Price: Low to High</option>
          <option value="price-high">💎 Price: High to Low</option>
          <option value="rating">🏆 Highest Rated</option>
        </select>
      </div>
    </div>
  );
};

export default SidebarFilter;
