import React, { useEffect, useState } from "react";
import { api } from "../api/api";
import { BikeCard } from "../components/BikeCard";
import { FiFilter, FiX } from "react-icons/fi";
import { Filter, FilterIcon, FilterX } from "lucide-react";

export const Bikes = () => {
  // Get current date and time in required format
  const getCurrentDateTime = () => {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');

    return {
      date: `${year}-${month}-${day}`,
      time: `${hours}:${minutes < '30' ? '00' : '30'}`
    };
  };

  const currentDateTime = getCurrentDateTime();

  const [pickup, setPickup] = useState(currentDateTime.date);
  const [drop, setDrop] = useState(currentDateTime.date);
  const [pickupTime, setPickupTime] = useState(currentDateTime.time);
  const [dropTime, setDropTime] = useState(currentDateTime.time);
  const [location, setLocation] = useState("");
  const [bikes, setBikes] = useState([]);
  const [filteredBikes, setFilteredBikes] = useState([]);
  const [tab, setTab] = useState("All");
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const fetchBikes = () => {
    api
      .get("/bike/all")
      .then((res) => {
        setBikes(res.data);
        setFilteredBikes(res.data);
      })
      .catch((err) => console.log(err));
  };

  useEffect(() => {
    fetchBikes();
  }, []);

  // Filter bikes based on selected tab
  useEffect(() => {
    if (tab === "All") {
      setFilteredBikes(bikes);
    } else {
      const filtered = bikes.filter(bike => {
        if (tab === "EV") return bike.bikeType === "EV";
        if (tab === "Travel") return bike.bikeType === "TRAVEL";
        if (tab === "Standard") return bike.bikeType === "STANDARD";
        return true;
      });
      setFilteredBikes(filtered);
    }
  }, [tab, bikes]);

  const getDays = () => {
    if (!pickup || !drop) return 1;

    const d1 = new Date(pickup);
    const d2 = new Date(drop);
    const diff = d2 - d1;
    const days = Math.ceil(diff / (1000 * 60 * 60 * 24));
    return days > 0 ? days : 1;
  };

  const days = getDays();

  // Generate time options from 9AM to 9PM
  const generateTimeOptions = () => {
    const options = [];
    for (let hour = 9; hour <= 21; hour++) {
      const formattedHour = hour.toString().padStart(2, '0');
      options.push(`${formattedHour}:00`);
      if (hour < 21) options.push(`${formattedHour}:30`);
    }
    return options;
  };

  const timeOptions = generateTimeOptions();

  // Get minimum time based on selected date
  const getMinTime = (selectedDate, isPickup = true) => {
    const today = new Date().toISOString().split('T')[0];
    const now = new Date();
    const currentHour = now.getHours();
    const currentMinute = now.getMinutes();

    // If selected date is today, disable past times
    if (selectedDate === today) {
      // Find the next available time slot (round up to next 30 minutes)
      let nextHour = currentHour;
      let nextMinute = currentMinute < 30 ? '30' : '00';

      if (currentMinute >= 30) {
        nextHour = currentHour + 1;
        nextMinute = '00';
      }

      // If it's after 9PM, no available times today
      if (nextHour > 21) {
        return null;
      }

      return `${String(nextHour).padStart(2, '0')}:${nextMinute}`;
    }

    // If selected date is in the future, all times are available
    return "09:00";
  };

  // Check if a time should be disabled
  const isTimeDisabled = (time, selectedDate, isPickup = true) => {
    const today = new Date().toISOString().split('T')[0];

    if (selectedDate === today) {
      const [hours, minutes] = time.split(':').map(Number);
      const now = new Date();
      const currentHour = now.getHours();
      const currentMinute = now.getMinutes();

      if (hours < currentHour) return true;
      if (hours === currentHour && minutes <= currentMinute) return true;
    }

    return false;
  };

  return (
    <>
      <div className="pt-20">
        {/* Mobile Filter Toggle Button */}
        <div className="md:hidden fixed bottom-6 right-6 z-40">
          <button
            onClick={() => setIsFilterOpen(true)}
            className="bg-orange-500 text-white p-4 rounded-full shadow-lg hover:bg-orange-600 transition"
          >
            <FiFilter size={24} />
          </button>
        </div>

        {/* Mobile Filter Overlay */}
        {isFilterOpen && (
          <div className="fixed inset-0 bg-black bg-opacity-50 z-50 md:hidden">
            <div className="absolute right-0 top-0 h-full w-4/5 max-w-sm bg-white shadow-xl overflow-y-auto">
              <div className="p-4 border-b flex justify-between items-center">
                <h2 className="font-bold text-lg">Filters</h2>
                <button
                  onClick={() => setIsFilterOpen(false)}
                  className="text-gray-600 hover:text-black"
                >
                  <FiX size={24} />
                </button>
              </div>

              <div className="p-4">
                {/* Date & Time */}
                <div className="mb-4">
                  <label className="block text-sm font-medium mb-1">Pickup Date & Time</label>
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="date"
                      value={pickup}
                      min={new Date().toISOString().split("T")[0]}
                      onChange={(e) => {
                        setPickup(e.target.value);
                        if (e.target.value > drop) {
                          setDrop(e.target.value);
                        }
                      }}
                      className="w-full border px-3 py-2 rounded text-sm"
                    />
                    <select
                      value={pickupTime}
                      onChange={(e) => setPickupTime(e.target.value)}
                      className="w-full border px-3 py-2 rounded text-sm"
                    >
                      {timeOptions.map(time => (
                        <option
                          key={`pickup-mobile-${time}`}
                          value={time}
                          disabled={isTimeDisabled(time, pickup, true)}
                        >
                          {time}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="mb-4">
                  <label className="block text-sm font-medium mb-1">Drop Date & Time</label>
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="date"
                      value={drop}
                      min={pickup}
                      onChange={(e) => setDrop(e.target.value)}
                      className="w-full border px-3 py-2 rounded text-sm"
                    />
                    <select
                      value={dropTime}
                      onChange={(e) => setDropTime(e.target.value)}
                      className="w-full border px-3 py-2 rounded text-sm"
                    >
                      {timeOptions.map(time => (
                        <option
                          key={`drop-mobile-${time}`}
                          value={time}
                          disabled={isTimeDisabled(time, drop, false)}
                        >
                          {time}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Location */}
                <div className="mb-6">
                  <label className="block text-sm font-medium mb-1">Location</label>
                  <select
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className="w-full border px-3 py-2 rounded text-sm"
                  >
                    <option value="">Select Location</option>
                    <option value="Nungambakkam">Nungambakkam</option>
                    <option value="Velachery">Velachery</option>
                    <option value="Guindy">Guindy</option>
                    <option value="Porur">Porur</option>
                    <option value="Koyambedu">Koyambedu</option>
                  </select>
                </div>

                <button
                  onClick={() => setIsFilterOpen(false)}
                  className="w-full bg-orange-500 text-white py-2 rounded-md hover:bg-orange-600"
                >
                  Apply Filters
                </button>
              </div>
            </div>
          </div>
        )}

        <div className="px-4 md:px-6 lg:px-8 xl:px-12 flex gap-4 md:gap-6 lg:gap-8">
          {/* Left Filter - Desktop */}
          <div className="hidden md:block md:w-1/4 lg:w-1/5">
            <div className="bg-white shadow-md rounded-lg p-4 sticky top-24">
              <div className="flex items-center mb-4 gap-2">
                <p><Filter size={16} className="text-[#FC4100]"/></p>
                <h2 className="font-bold text-lg "> Filter</h2>

              </div>


              {/* Date & Time */}
              <div className="space-y-4 mb-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Pickup Date</label>
                  <input
                    type="date"
                    value={pickup}
                    min={new Date().toISOString().split("T")[0]}
                    onChange={(e) => {
                      setPickup(e.target.value);
                      if (e.target.value > drop) {
                        setDrop(e.target.value);
                      }
                    }}
                    className="w-full border px-3 py-2 rounded text-sm outline-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1">Pickup Time</label>
                  <select
                    value={pickupTime}
                    onChange={(e) => setPickupTime(e.target.value)}
                    className="w-full border px-3 py-2 rounded text-sm outline-none"
                  >
                    {timeOptions.map(time => (
                      <option
                        key={`pickup-${time}`}
                        value={time}
                        disabled={isTimeDisabled(time, pickup, true)}
                      >
                        {parseInt(time.split(':')[0]) >= 12
                          ? `${time} PM`
                          : `${time} AM`}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="space-y-4 mb-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Drop Date</label>
                  <input
                    type="date"
                    value={drop}
                    min={pickup}
                    onChange={(e) => setDrop(e.target.value)}
                    className="w-full border px-3 py-2 rounded text-sm outline-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1">Drop Time</label>
                  <select
                    value={dropTime}
                    onChange={(e) => setDropTime(e.target.value)}
                    className="w-full border px-3 py-2 rounded text-sm outline-none"
                  >
                    {timeOptions.map(time => (
                      <option
                        key={`drop-${time}`}
                        value={time}
                        disabled={isTimeDisabled(time, drop, false)}
                      >
                        {parseInt(time.split(':')[0]) >= 12
                          ? `${time} PM`
                          : `${time} AM`}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Location */}
              <div className="mb-4">
                <label className="block text-sm font-medium mb-1">Location</label>
                <select
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="w-full border px-3 py-2 rounded text-sm outline-none"
                >
                  <option value="porur">porur</option>
                  <option value="nungampakkam">nungampakkam</option>
                  <option value="Guindy">Guindy</option>
                </select>
              </div>
            </div>
          </div>

          {/* Right Section */}
          <div className="flex-1 w-full">
            {/* Tabs */}
            <div className="flex overflow-x-auto gap-4 md:gap-6 border-b mb-6 mt-4 pb-2 hide-scrollbar">
              {["All", "EV", "Travel"].map((t) => (
                <button
                  key={t}
                  className={`whitespace-nowrap px-3 py-2 font-medium text-sm md:text-base ${tab === t
                      ? "border-b-2 border-orange-500 text-orange-500"
                      : "text-gray-600 hover:text-gray-900"
                    }`}
                  onClick={() => setTab(t)}
                >
                  {t}
                </button>
              ))}
            </div>

            {/* Selected Time Summary (Mobile View) */}
            {(pickup || drop) && (
              <div className="md:hidden bg-white p-3 rounded-lg shadow-md mb-6">
                <h3 className="font-semibold mb-2 text-sm">Selected Times</h3>
                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div>
                    <p className="text-gray-600">Pickup</p>
                    <p className="font-medium">
                      {pickup ? `${pickup} ${pickupTime}` : "Not selected"}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-600">Drop</p>
                    <p className="font-medium">
                      {drop ? `${drop} ${dropTime}` : "Not selected"}
                    </p>
                  </div>
                </div>
                {location && (
                  <div className="mt-2 pt-2 border-t">
                    <p className="text-gray-600">Location</p>
                    <p className="font-medium">{location}</p>
                  </div>
                )}
              </div>
            )}

            {/* Bike List */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
              {filteredBikes.length > 0 ? (
                filteredBikes.map((bike) => (
                  <BikeCard
                    key={bike.bikeId}
                    bike={bike}
                    pickup={pickup}
                    drop={drop}
                    pickupTime={pickupTime}
                    dropTime={dropTime}
                    days={days}
                    location={location}
                  />
                ))
              ) : (
                <div className="col-span-3 text-center py-10">
                  <p className="text-gray-500">No bikes found in this category.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Custom CSS for hiding scrollbar */}
      <style jsx>{`
        .hide-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
        
        /* Style for disabled options */
        select option:disabled {
          color: #ccc;
          background-color: #f8f9fa;
        }
      `}</style>
    </>
  );
};