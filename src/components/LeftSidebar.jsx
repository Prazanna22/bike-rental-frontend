import React, { useState } from 'react';

export const LeftSidebar = () => {

 
  return (
    <div className="w-full md:w-64 p-4 bg-white shadow-md rounded-md">
      <h2 className="text-xl font-semibold mb-4">Filter</h2>

      <label className="block mb-2 text-sm font-medium">Pickup Date</label>
      <input
        type="date"
        value={pickup}
        onChange={(e) => setPickup(e.target.value)}
        className="w-full border px-3 py-2 rounded mb-4"
      />

      <label className="block mb-2 text-sm font-medium">Drop Date</label>
      <input
        type="date"
        value={drop}
        onChange={(e) => setDrop(e.target.value)}
        className="w-full border px-3 py-2 rounded mb-4"
      />

      <button
        onClick={onSearch}
        className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
      >
        Update
      </button>
    </div>
  );
};


