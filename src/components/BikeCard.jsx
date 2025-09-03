// BikeCard.jsx
import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { setBooking } from "../redux/slices/bookingSlice";
import { LoginModal } from "./LoginModal";
import { BikeModal } from "./BikeModal";

export const BikeCard = ({ bike, days, pickup, drop, pickupTime, dropTime, location }) => {
  // ✅ FIX: Get customer data from customer slice, not auth slice
  const customer = useSelector((state) => state.customer.data);
  const customerId = customer ? customer.id : null; // Get the ID from customer data
  
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [showBikeModal, setShowBikeModal] = useState(false);

  const isAvailable = bike.availableQuantity > 0;
  const isFullyBooked = bike.availableQuantity === 0;

  const totalPrice = days * bike.pricePerHour;

  const handleBookNow = (e) => {
    e.stopPropagation();

    if (!isAvailable) {
      alert("This bike is currently out of stock");
      return;
    }
    
    // ✅ FIX: Check customer ID from customer data
    if (!customerId) {
      // Show login modal if not logged in
      setShowLoginModal(true);
      return;
    }

    if (!pickup || !drop || !location) {
      alert("Please select pickup, drop date and location first!");
      return;
    }

    // Show bike details modal
    setShowBikeModal(true);

    // Save booking info to Redux
    dispatch(
      setBooking({
        bike,
        pickup,
        drop,
        pickupTime,
        dropTime,
        totalPrice,
        location,
      })
    );
  };

  const handleConfirmBooking = () => {
    // Close modal and redirect to cart
    setShowBikeModal(false);
    navigate("/cart");
  };

  return (
    <>
      <div
        className={`bg-white rounded-xl shadow-md border hover:shadow-xl transition relative p-4 flex flex-col justify-between cursor-pointer ${
          isFullyBooked ? "opacity-60 grayscale" : ""
        }`}
        onClick={() => !isFullyBooked && setShowBikeModal(true)}
      >
        <div className={`absolute top-4 right-4 text-sm font-semibold ${
          isFullyBooked ? "text-red-600" : "text-[#FC4100]"
        }`}>
          {isFullyBooked ? "Out of Stock" : `${bike.availableQuantity} Bikes left`}
        </div>

        <div className="pt-8 text-center">
          <h3 className="font-semibold text-lg">{bike.model}</h3>
        </div>

        <div className="flex justify-center">
          <img
            src={bike.imageUrl}
            alt={bike.model}
            className="h-40 object-contain"
          />
        </div>

        <div className="flex gap-2 items-center mt-3 justify-between">
          <div>
            <div className="flex items-center gap-1 pb-2">
              <p className="text-gray-900 text-sm font-bold">₹ {totalPrice}</p>
              <p className="font-light text-sm">(inclusive of taxes)</p>
            </div>
            <p className="text-gray-500 text-xs">Zero Deposit Fee</p>
            
          </div>

          <div>
            <button
              onClick={handleBookNow}
              disabled={isFullyBooked}
              className={`${isFullyBooked
                  ? "bg-gray-400 cursor-not-allowed"
                  : "bg-[#FC4100] hover:bg-white border-2 border-[#FC4100] hover:text-[#FC4100] font-semibold"
                } text-white font-normal px-4 py-2 rounded-md transition w-full`}
            >
              {isFullyBooked ? "Not Available" : "Book Now"}
            </button>
          </div>
        </div>
      </div>

      {/* Login Modal if user not logged in */}
      <LoginModal
        isOpen={showLoginModal}
        onRequestClose={() => setShowLoginModal(false)}
      />

      {/* Bike Details Modal */}
      <BikeModal
        isOpen={showBikeModal}
        bike={bike}
        onClose={() => setShowBikeModal(false)}
        pickup={pickup}
        drop={drop}
        pickupTime={pickupTime}
        dropTime={dropTime}
        days={days}
        totalPrice={totalPrice}
        onConfirm={handleConfirmBooking}
      />
    </>
  );
};