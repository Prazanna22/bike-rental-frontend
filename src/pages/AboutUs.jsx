import React from 'react'
import img1 from '../assets/bikes/activa.png'
import { useNavigate } from 'react-router-dom'
import { Bike, Compass, Shield } from 'lucide-react';
import { GiAutoRepair } from 'react-icons/gi';

export const AboutUs = () => {
    const navigate = useNavigate();
    return (
        <div className="pt-24 pb-16 px-6 md:px-12 lg:px-20 max-w-7xl mx-auto">
            {/* Header Section */}
            <div className="text-center mb-16">
                <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">About Our Bike Rental</h1>
                <div className="w-20 h-1 bg-orange-500 mx-auto"></div>
            </div>

            {/* About Section */}
            <div className="flex flex-col lg:flex-row justify-center items-center gap-12 lg:gap-20 mb-20">
                <div className="lg:w-1/2">
                    <h2 className="text-3xl font-bold text-gray-800 mb-6">Our Story</h2>
                    <p className='text-lg text-gray-600 leading-relaxed mb-6'>
                        We love bikes. We love travelling. And, we want you to love them too! What started as a bike rental platform a year ago is now a complete ecosystem of bikes.
                    </p>
                    <p className='text-lg text-gray-600 leading-relaxed mb-6'>
                        From two wheeler rentals to riding gears, from exclusive bike merchandise to road trips and tours, from bike refurbishing and maintenance to fleet management system - we have them all.
                    </p>
                    <p className='text-lg text-gray-600 leading-relaxed'>
                        Our team of ninjas aim to bridge the gap between bike fanatics and their need for a perfect go-to for all their biking needs. Whether you're a student in a new city or someone who just joined work - you can rent a bike for a day, a week or even a couple of months.
                    </p>
                </div>
                <div className="lg:w-1/2">
                    <img 
                        src={img1} 
                        alt="Our bike rental service" 
                        className="rounded-xl shadow-xl w-full h-auto max-w-md mx-auto transform hover:scale-105 transition-transform duration-300"
                    />
                </div>
            </div>

            {/* Services Section */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
                <div className="bg-white p-6 rounded-xl shadow-md text-center hover:shadow-xl transition-shadow duration-300">
                    <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                        <span className="text-orange-600 font-bold text-xl"><Bike size={24}/></span>
                    </div>
                    <h3 className="text-xl font-semibold mb-3">Bike Rentals</h3>
                    <p className="text-gray-600">Daily, weekly, and monthly rentals for all your needs</p>
                </div>
                
                <div className="bg-white p-6 rounded-xl shadow-md text-center hover:shadow-xl transition-shadow duration-300">
                    <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                        <span className="text-orange-600 font-bold text-xl"><Shield size={24}/></span>
                    </div>
                    <h3 className="text-xl font-semibold mb-3">Riding Gear</h3>
                    <p className="text-gray-600">Quality helmets and safety equipment</p>
                </div>
                
                <div className="bg-white p-6 rounded-xl shadow-md text-center hover:shadow-xl transition-shadow duration-300">
                    <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                        <span className="text-orange-600 font-bold text-xl"><GiAutoRepair size={24}/></span>
                    </div>
                    <h3 className="text-xl font-semibold mb-3">Maintenance</h3>
                    <p className="text-gray-600">Professional bike servicing and repairs</p>
                </div>
                
                <div className="bg-white p-6 rounded-xl shadow-md text-center hover:shadow-xl transition-shadow duration-300">
                    <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                        <span className="text-orange-600 font-bold text-xl"><Compass size={24}/></span>
                    </div>
                    <h3 className="text-xl font-semibold mb-3">Tours & Trips</h3>
                    <p className="text-gray-600">Curated biking adventures and getaways</p>
                </div>
            </div>

            {/* Mission Section */}
            <div className="flex flex-col lg:flex-row-reverse justify-center items-center gap-12 lg:gap-20">
                <div className="lg:w-1/2">
                    <h2 className="text-3xl font-bold text-gray-800 mb-6">Our Mission</h2>
                    <p className='text-lg text-gray-600 leading-relaxed mb-6'>
                        We want you to ditch the tour guides and unkept promises to travel whenever you feel like you need a break.
                    </p>
                    <p className='text-lg text-gray-600 leading-relaxed'>
                        At Our APEX, you will rediscover the joy of travelling as we bring you the best handpicked and carefully curated tours, activities and attractions in and around your city. We give you the freedom to be spontaneous, because the best holidays are!
                    </p>
                </div>
                <div className="lg:w-1/2">
                    <img 
                        src={img1} 
                        alt="Our mission" 
                        className="rounded-xl shadow-xl w-full h-auto max-w-md mx-auto transform hover:scale-105 transition-transform duration-300"
                    />
                </div>
            </div>

            {/* CTA Section */}
            <div className="bg-gradient-to-r from-orange-500 to-red-500 rounded-2xl p-12 text-center mt-20">
                <h2 className="text-3xl font-bold text-white mb-6">Ready to Ride?</h2>
                <p className="text-white text-lg mb-8 max-w-2xl mx-auto">
                    Join thousands of satisfied customers who have discovered the freedom of two wheels with our premium bike rental service.
                </p>
                <button className="bg-white text-orange-600 font-bold px-8 py-4 rounded-xl hover:bg-gray-100 transition-colors duration-300 text-lg" onClick={()=>navigate("/bikes")}>
                    Rent a Bike Now
                </button>
            </div>
        </div>
    )
}