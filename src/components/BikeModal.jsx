import React from "react";
import { FiX } from "react-icons/fi";

export const BikeModal = ({ 
  isOpen, 
  bike, 
  onClose, 
  pickup, 
  drop, 
  days, 
  totalPrice, 
  onConfirm  // Make sure this prop is received
}) => {
    if (!isOpen || !bike) return null;

    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
            <div className="bg-white rounded-xl shadow-lg w-[800px] max-w-[90%] relative p-6">
                {/* Close button */}
                <button
                    onClick={onClose}
                    className="absolute top-3 right-3 text-gray-600 hover:text-black"
                >
                    <FiX size={24} />
                </button>

                <h2 className="text-xl font-bold mb-4">Vehicle Details</h2>

                <div className="flex flex-col md:flex-row gap-6 md:gap-20 ">
                    {/* Image */}
                    <div className="flex-shrink-0 flex justify-center items-center">
                        <img
                            src={bike.imageUrl}
                            alt={bike.model}
                            className="h-32 md:h-72 object-contain"
                        />
                    </div>

                    {/* Info */}
                    <div className="flex flex-col md:justify-start justify-center ">
                        <h3 className="text-lg font-bold text-orange-600">
                            {bike.brand || "Brand"}
                        </h3>
                        <p className="font-semibold">{bike.model}</p>

                        <h4 className="my-2 mt-4 font-semibold underline ">Specification</h4>

                        <div className="flex items-center gap-4">
                            <div className="flex flex-col">
                                <p className="my-1"><b>Type :</b></p>
                                <p className="my-1"><b>Brand :</b></p>
                                <p className="my-1"><b>Model :</b></p>
                                <p className="my-1"><b>Consumption :</b></p>
                                {/* <p className="my-1"><b>Power :</b></p>
                                <p className="my-1"><b>CC :</b></p> */}
                                <p className="my-1"><b>Available :</b></p>
                            </div>
                            <div className="flex flex-col">
                                <p className="my-1">{bike.bikeType || "60"}</p>
                                <p className="my-1">{bike.brand || "60"}</p>
                                <p className="my-1">{bike.model || "60"}</p>
                                <p className="my-1">{bike.consumption || "60"}</p>
                                {/* <p className="my-1">{bike.power || "8 bhp @ 7500 rpm"}</p>
                                <p className="my-1">{bike.cc || "109"}</p> */}
                                <p className="my-1">{bike.availableQuantity} of {bike.totalQuantity} available</p>
                            </div>
                        </div>
                        
                    </div>
                </div>

                {/* Booking info */}
                <div className="mt-6 p-4 bg-gray-50 rounded-lg">
                    <h4 className="font-semibold mb-2">Booking Summary</h4>
                    <div className="grid grid-cols-2 gap-2 text-sm">
                        <div>
                            <p><b>Pickup:</b> {pickup || "N/A"}</p>
                            <p><b>Drop:</b> {drop || "N/A"}</p>
                        </div>
                        <div>
                            <p><b>Days:</b> {days}</p>
                            <p><b>Total Price:</b> ₹{totalPrice}</p>
                        </div>
                    </div>
                </div>

                {/* Book button */}
                <div className="mt-6 text-center">
                    <button 
                        onClick={onConfirm}  // This calls the handleConfirmBooking function
                        // className="bg-gradient-to-r from-teal-400 to-cyan-500 text-white px-6 py-2 rounded-md hover:opacity-90 transition"
                        className="bg-gradient-to-r from-[#FC4100] to-orange-400 text-white px-6 py-2 rounded-md hover:opacity-90 transition"
                    >
                        Confirm Booking
                    </button>
                </div>
            </div>
        </div>
    );
};