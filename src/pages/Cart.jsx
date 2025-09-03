import React, { useState, useEffect } from "react";
import { useSelector } from "react-redux";
import { api } from "../api/api";
import { MdDirectionsBike } from "react-icons/md";

export const Cart = () => {
  const { bike, pickup, drop, location, totalPrice } = useSelector((s) => s.booking);
  const loginCustomer = useSelector((state) => state.customer.data);
  const [bookingTicket, setBookingTicket] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  // Local customer form state
  const [customer, setCustomer] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phoneNumber: "",
    licenseNo: "",
    address: "",
    city: "",
    state: "",  
    country: "",
    pincode: "",
    id: null
  });

  // Load customer data from multiple sources - SIMPLIFIED VERSION
  useEffect(() => {
    let customerData = null;
    
    // First try Redux store
    if (loginCustomer && loginCustomer.id) {
      customerData = loginCustomer;
      console.log("Using customer data from Redux");
    } else {
      // Fallback to localStorage - with minimal processing
      try {
        const stored = localStorage.getItem("customer");
        if (stored) {
          customerData = JSON.parse(stored);
          console.log("Using customer data from localStorage");
        }
      } catch (error) {
        console.error("Error parsing localStorage customer:", error);
        // Clear invalid data from localStorage
        localStorage.removeItem("customer");
      }
    }

    if (customerData) {
      // Create a safe object with only the properties we need
      const safeCustomerData = {
        firstName: customerData.firstName || "",
        lastName: customerData.lastName || "",
        email: customerData.email || "",
        phoneNumber: customerData.phoneNumber || "",
        licenseNo: customerData.licenseNo || "",
        address: customerData.address || "",
        city: customerData.city || "",
        state: customerData.state || "",
        country: customerData.country || "",
        pincode: customerData.pincode || "",
        id: customerData.id || null
      };
      
      setCustomer(safeCustomerData);
    }
  }, [loginCustomer]); // Removed dispatch dependency

  const handleChange = (e) => {
    const { name, value } = e.target;
    setCustomer(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async () => {
    if (!bike) {
      alert("No bike in cart.");
      return;
    }
    if (!pickup || !drop) {
      alert("Pickup and drop times are required.");
      return;
    }

    // Basic validation
    if (!customer.firstName || !customer.lastName || !customer.email || !customer.phoneNumber) {
      alert("Please fill in all required customer details.");
      return;
    }

    setIsLoading(true);

    const payload = {
      customerId: customer.id,
      bikeId: bike.bikeId || bike.id,
      startTime: new Date(pickup).toISOString().slice(0, 19),
      endTime: new Date(drop).toISOString().slice(0, 19),
      location: location,
      totalPrice:totalPrice,
      // Include all customer details for updating
      firstName: customer.firstName,
      lastName: customer.lastName,
      email: customer.email,
      phoneNumber: customer.phoneNumber,
      licenseNo: customer.licenseNo,
      address: customer.address,
      city: customer.city,
      state: customer.state,
      country: customer.country,
      pincode: customer.pincode
    };

    console.log("Booking payload:", payload);

    try {
      const res = await api.post("/booking/create", payload);
      setBookingTicket(res.data);
      
      // Update localStorage only (no Redux dispatch)
      const updatedCustomer = { 
        id: customer.id,
        firstName: customer.firstName,
        lastName: customer.lastName,
        email: customer.email,
        phoneNumber: customer.phoneNumber,
        licenseNo: customer.licenseNo,
        address: customer.address,
        city: customer.city,
        state: customer.state,
        country: customer.country,
        pincode: customer.pincode
      };
      
      localStorage.setItem("customer", JSON.stringify(updatedCustomer));
      
      alert("Booking confirmed! Ticket ID: " + res.data.bookingId);
    } catch (err) {
      console.error("Booking error:", err);
      alert("Booking failed. Please try again. Error: " + (err.response?.data?.message || err.message));
    } finally {
      setIsLoading(false);
    }
  };

  if (!bike) {
    return (
      <div className="max-w-5xl mx-auto p-6 pt-20">
        <div className="text-center text-lg md:text-xl text-gray-700 bg-white rounded-xl shadow p-10">
          No bike in cart
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="max-w-6xl mx-auto p-4 pt-20">
        {/* Header */}
        <div className="flex items-center gap-3 mb-6">
          <MdDirectionsBike className="text-[#FC4100]" size={28} />
          <h1 className="text-2xl md:text-3xl font-bold">Confirm your booking</h1>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
          {/* Left: Summary */}
          <div className="lg:col-span-2 bg-white rounded-2xl shadow border">
            <div className="p-5 border-b">
              <h2 className="text-lg font-semibold">Booking summary</h2>
            </div>

            <div className="p-5 space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-24 h-24 bg-gray-50 rounded-lg flex items-center justify-center overflow-hidden">
                  <img
                    src={bike.imageUrl}
                    alt={bike.model}
                    className="object-contain max-w-full max-h-full"
                  />
                </div>
                <div>
                  <p className="text-base font-semibold">{bike.model}</p>
                  <p className="text-sm text-gray-500">
                    {bike.brand || "Bike"} • {bike.bikeType || "Standard"}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 text-sm">
                <div className="bg-gray-50 rounded-xl p-3">
                  <p className="text-gray-500">Pickup</p>
                  <p className="font-medium">{pickup || "-"}</p>
                </div>
                <div className="bg-gray-50 rounded-xl p-3">
                  <p className="text-gray-500">Drop</p>
                  <p className="font-medium">{drop || "-"}</p>
                </div>
              </div>

              <div className="bg-gray-50 rounded-xl p-4">
                <div className="flex items-center justify-between">
                  <p className="text-gray-600">Location</p>
                  <p className="text-md font-semibold">{location}</p>
                </div>
              </div>

              <div className="bg-gray-50 rounded-xl p-4">
                <div className="flex items-center justify-between">
                  <p className="text-gray-600">Total</p>
                  <p className="text-lg font-bold">₹ {totalPrice}</p>
                </div>
                <p className="text-xs text-gray-500 mt-1">(Inclusive of taxes)</p>
              </div>
            </div>
          </div>

          {/* Right: Form */}
          <div className="lg:col-span-3 bg-white rounded-2xl shadow border">
            <div className="p-5 border-b">
              <h2 className="text-lg font-semibold">Your details</h2>
              <p className="text-sm text-gray-500">
                {customer.id ? "Your information is prefilled from your account" : "Please fill in your details to complete booking"}
              </p>
            </div>

            <div className="p-5 space-y-5">
              {/* Row 1 */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="text-sm text-gray-600">First name *</label>
                  <input
                    name="firstName"
                    value={customer.firstName}
                    onChange={handleChange}
                    className="w-full mt-1 px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FC4100]"
                    required
                  />
                </div>
                <div>
                  <label className="text-sm text-gray-600">Last name *</label>
                  <input
                    name="lastName"
                    value={customer.lastName}
                    onChange={handleChange}
                    className="w-full mt-1 px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FC4100]"
                    required
                  />
                </div>
                <div>
                  <label className="text-sm text-gray-600">Email *</label>
                  <input
                    type="email"
                    name="email"
                    value={customer.email}
                    onChange={handleChange}
                    className="w-full mt-1 px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FC4100]"
                    required
                  />
                </div>
              </div>

              {/* Row 2 */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="text-sm text-gray-600">Phone number *</label>
                  <input
                    name="phoneNumber"
                    value={customer.phoneNumber}
                    onChange={handleChange}
                    className="w-full mt-1 px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FC4100]"
                    required
                  />
                </div>
                <div>
                  <label className="text-sm text-gray-600">Country *</label>
                  <input
                    name="country"
                    value={customer.country}
                    onChange={handleChange}
                    className="w-full mt-1 px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FC4100]"
                    required
                  />
                </div>
                <div>
                  <label className="text-sm text-gray-600">Pincode *</label>
                  <input
                    name="pincode"
                    value={customer.pincode}
                    onChange={handleChange}
                    className="w-full mt-1 px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FC4100]"
                    required
                  />
                </div>
              </div>

              {/* Row 3 */}
              <div>
                <label className="text-sm text-gray-600">Address *</label>
                <input
                  name="address"
                  value={customer.address}
                  onChange={handleChange}
                  className="w-full mt-1 px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FC4100]"
                  required
                />
              </div>

              {/* Row 4 */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm text-gray-600">City *</label>
                  <input
                    name="city"
                    value={customer.city}
                    onChange={handleChange}
                    className="w-full mt-1 px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FC4100]"
                    required
                  />
                </div>
                <div>
                  <label className="text-sm text-gray-600">State *</label>
                  <input
                    name="state"
                    value={customer.state}
                    onChange={handleChange}
                    className="w-full mt-1 px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FC4100]"
                    required
                  />
                </div>
              </div>

              {/* Row 5 */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm text-gray-600">Driving license no. *</label>
                  <input
                    name="licenseNo"
                    value={customer.licenseNo}
                    onChange={handleChange}
                    className="w-full mt-1 px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FC4100]"
                    required
                  />
                </div>
                {/* <div>
                  <label className="text-sm text-gray-600">Upload license image</label>
                  <input
                    type="file"
                    name="licenseImage"
                    accept="image/*"
                    className="w-full mt-1 block text-sm text-gray-700 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:bg-[#FC4100] file:text-white hover:file:bg-[#e33a00] cursor-pointer"
                  />
                </div> */}
              </div>

              {/* Submit */}
              <div className="pt-2">
                <button
                  onClick={handleSubmit}
                  disabled={isLoading}
                  className={`w-full md:w-auto px-6 py-3 rounded-xl font-semibold transition
                             ${isLoading 
                               ? "bg-gray-400 cursor-not-allowed" 
                               : "bg-[#FC4100] text-white hover:bg-[#e33a00]"
                             }`}
                >
                  {isLoading ? "Processing..." : "Confirm booking"}
                </button>
                <p className="text-xs text-gray-500 mt-2">
                  By confirming, you agree to our Terms & Policies.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Booking Ticket */}
      {bookingTicket && (
        <div className="max-w-2xl mx-auto mt-8 p-6 border rounded-xl shadow bg-white">
          <h2 className="text-2xl font-bold mb-4 text-center">Booking Confirmed! 🎉</h2>
          <div className="space-y-3">
            <p><strong>Booking ID:</strong> {bookingTicket.bookingId}</p>
            <p><strong>Customer:</strong> {bookingTicket.customerName}</p>
            <p><strong>Email:</strong> {bookingTicket.email}</p>
            <p><strong>License:</strong> {bookingTicket.licenseNo || "Not provided"}</p>
            <p><strong>Bike:</strong> {bookingTicket.bikeModel}</p>
            <p><strong>Start Time:</strong> {new Date(bookingTicket.startTime).toLocaleString()}</p>
            <p><strong>End Time:</strong> {new Date(bookingTicket.endTime).toLocaleString()}</p>
            <p><strong>Location:</strong> {bookingTicket.location}</p>
            <p><strong>Total Price:</strong> ₹{bookingTicket.totalPrice}</p>
            <p><strong>Status:</strong> <span className="text-green-600 font-semibold">{bookingTicket.status}</span></p>
          </div>
        </div>
      )}
    </>
  );
};