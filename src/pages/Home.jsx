import bg from "../assets/bikes/bg.jpg";
import { FaAppStore, FaFacebook, FaInstagram, FaLinkedin, FaTimes } from "react-icons/fa";
import { ShoppingCart, MapPin, Map, KeySquare } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { RiSecurePaymentFill } from "react-icons/ri";
import { CgOptions } from "react-icons/cg";
import { MdDirectionsBike, MdVerifiedUser } from "react-icons/md";
import { FaMoneyBillWave } from "react-icons/fa";
import { MdLocationOn } from "react-icons/md";
import { ImPriceTag } from "react-icons/im";
import { BiLogoPlayStore } from "react-icons/bi";
import { PiAppStoreLogo } from "react-icons/pi";
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';
import 'swiper/css';
import activa from '../assets/bikes/activa.png'
import fzs from '../assets/bikes/fzs.png'
import suzuki from '../assets/bikes/SuzukiIntruderCruiser.png'

export const Home = () => {
  const navigate = useNavigate();

  const exclusiveDeals = [
    {
      type: "Scooters",
      price: "₹50/hour",
      image: activa
    },
    {
      type: "Standard Bike",
      price: "₹80/hour",
      image: fzs
    },
    {
      type: "Cruiser",
      price: "₹100/hour",
      image: suzuki
    },
    {
      type: "Scooters",
      price: "₹50/hour",
      image: activa
    },
    {
      type: "Standard Bike",
      price: "₹80/hour",
      image: fzs
    },
    {
      type: "Cruiser",
      price: "₹100/hour",
      image: suzuki
    }
  ];

  return (
    <div className="w-full overflow-x-hidden">

      {/* Hero Section */}
      <div className="relative h-screen">
        <img
          src={bg}
          alt="hero"
          className="absolute inset-0 w-full h-full object-cover 
               object-[85%_center] md:object-center"
        />

        <div className="absolute inset-0 flex flex-col justify-start md:justify-center pt-20 items-start px-12">
          <h1 className="text-4xl md:text-6xl font-bold text-white drop-shadow-lg max-w-2xl">
            Reach Your <span className="text-[#FC4100]">Apex</span> - Rent Premium Bikes
          </h1>
          <p className="text-md md:text-xl text-white mt-4 mb-6">
            Experience the pinnacle of bike rentals
          </p>
          <button
            className="md:mt-6 px-8 py-2 text-md rounded-xl font-semibold shadow-lg bg-[#FC4100] hover:bg-[#e63900]"
            onClick={() => navigate("/bikes")}
          >
            Rent Now
          </button>
        </div>
      </div>


      {/* How it Works Section */}
      <section className="py-8 md:py-12 px-4">
        <h2 className="text-2xl md:text-3xl font-bold text-center mb-8 md:mb-12">How it Works?</h2>
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-6 md:gap-10 max-w-7xl mx-auto px-4 md:px-8 text-center">
          <div className="flex flex-col items-center p-4">
            <KeySquare className="w-12 h-12 md:w-16 md:h-16 text-[#FC4100] mb-4" />
            <h3 className="font-semibold text-base md:text-lg mb-2">Select Rental Product</h3>
            <p className="text-gray-600 text-xs md:text-sm">
              Search & select a bike from our wide range.
            </p>
          </div>
          <div className="flex flex-col items-center p-4">
            <ShoppingCart className="w-12 h-12 md:w-16 md:h-16 text-[#FC4100] mb-4" />
            <h3 className="font-semibold text-base md:text-lg mb-2">Add to Cart</h3>
            <p className="text-gray-600 text-xs md:text-sm">
              Add multiple bikes or book directly.
            </p>
          </div>
          <div className="flex flex-col items-center p-4">
            <MapPin className="w-12 h-12 md:w-16 md:h-16 text-[#FC4100] mb-4" />
            <h3 className="font-semibold text-base md:text-lg mb-2">Pick Your Product</h3>
            <p className="text-gray-600 text-xs md:text-sm">
              Choose your pickup location & confirm.
            </p>
          </div>
          <div className="flex flex-col items-center p-4">
            <Map className="w-12 h-12 md:w-16 md:h-16 text-[#FC4100] mb-4" />
            <h3 className="font-semibold text-base md:text-lg mb-2">Ride Anywhere</h3>
            <p className="text-gray-600 text-xs md:text-sm">No kilometer limits, enjoy the ride!</p>
          </div>
        </div>
      </section>

      {/* Exclusive Deals Swiper Section */}
      <section className="py-12 md:py-16 px-4">
        <h2 className="text-2xl md:text-3xl font-bold text-center mb-8 md:mb-12">Exclusive Deals</h2>

        <div className="max-w-5xl mx-auto">
          <Swiper
            spaceBetween={20}
            slidesPerView={1}
            centeredSlides={true}
            autoplay={{
              delay: 4000,
              disableOnInteraction: false,
            }}
            loop={true}
            breakpoints={{
              640: {
                slidesPerView: 1.5,
                spaceBetween: 20,
              },
              768: {
                slidesPerView: 2,
                spaceBetween: 25,
              },
              1024: {
                slidesPerView: 3,
                spaceBetween: 30,
              },
            }}
            modules={[Autoplay]}
            className="exclusive-deals-swiper"
          >
            {exclusiveDeals.map((deal, index) => (
              <SwiperSlide key={index} className="pb-10">
                <div className="h-full bg-white rounded-lg shadow-md overflow-hidden flex flex-col mx-2 transition-all duration-300 hover:shadow-xl">
                  <div className="h-40 sm:h-48 flex items-center justify-center p-4">
                    <img src={deal.image} alt={deal.type} className="max-h-full max-w-full object-contain" />
                  </div>
                  <div className="p-4 flex-grow flex flex-col">
                    <h3 className="text-lg sm:text-xl font-bold mb-1 text-gray-800">{deal.type}</h3>
                    <p className="text-gray-600 mb-2 text-sm sm:text-base font-medium">
                      Rent starting from <span className="font-semibold text-[#FC4100]">{deal.price}</span>
                    </p>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-12 md:py-16 bg-gray-50 px-4">
        <h2 className="text-2xl md:text-3xl font-bold text-center mb-8 md:mb-12">Why Choose Us</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-3 gap-6 md:gap-10 max-w-6xl mx-auto px-4 text-center">

          {/* Affordable Prices */}
          <div className="flex flex-col items-center p-4">
            <ImPriceTag className="w-12 h-12 md:w-16 md:h-16 text-[#FC4100] mb-4" />
            <h3 className="font-semibold text-base md:text-lg mb-2">Affordable Prices</h3>
            <p className="text-gray-600 text-xs md:text-sm">Guaranteed Genuine Prices</p>
          </div>

          {/* Multiple Locations */}
          <div className="flex flex-col items-center p-4">
            <MdLocationOn className="w-12 h-12 md:w-16 md:h-16 text-[#FC4100] mb-4" />
            <h3 className="font-semibold text-base md:text-lg mb-2">Multiple Locations</h3>
            <p className="text-gray-600 text-xs md:text-sm">Choose a vehicle near you</p>
          </div>

          {/* Secure Payments */}
          <div className="flex flex-col items-center p-4">
            <RiSecurePaymentFill className="w-12 h-12 md:w-16 md:h-16 text-[#FC4100] mb-4" />
            <h3 className="font-semibold text-base md:text-lg mb-2">Secure Payments</h3>
            <p className="text-gray-600 text-xs md:text-sm">Our payment partners are leaders</p>
          </div>

          {/* Wide Range */}
          <div className="flex flex-col items-center p-4">
            <CgOptions className="w-12 h-12 md:w-16 md:h-16 text-[#FC4100] mb-4" />
            <h3 className="font-semibold text-base md:text-lg mb-2">Wide Range</h3>
            <p className="text-gray-600 text-xs md:text-sm">Choose from a wide range of vehicles</p>
          </div>

          {/* Verified Dealers */}
          <div className="flex flex-col items-center p-4">
            <MdVerifiedUser className="w-12 h-12 md:w-16 md:h-16 text-[#FC4100] mb-4" />
            <h3 className="font-semibold text-base md:text-lg mb-2">Verified Dealers</h3>
            <p className="text-gray-600 text-xs md:text-sm">Every dealer is committed to quality service</p>
          </div>

          {/* 100% Moneyback */}
          <div className="flex flex-col items-center p-4">
            <FaMoneyBillWave className="w-12 h-12 md:w-16 md:h-16 text-[#FC4100] mb-4" />
            <h3 className="font-semibold text-base md:text-lg mb-2">100% Moneyback*</h3>
            <p className="text-gray-600 text-xs md:text-sm">Not happy? Take your money back</p>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-8 md:py-12 px-4">
        <h2 className="text-2xl md:text-3xl font-bold text-center mb-6">Frequently Asked Questions</h2>
        <div className="max-w-6xl mx-auto space-y-4">
          <details className="border py-3 px-4 md:py-4 md:px-8 rounded-xl">
            <summary className="font-semibold cursor-pointer text-sm md:text-base">What documents do I need?</summary>
            <p className="mt-2 text-gray-600 text-sm md:text-base">A valid driving license and an ID proof (like Aadhaar or Passport) are required.</p>
          </details>

          <details className="border py-3 px-4 md:py-4 md:px-8 rounded-xl">
            <summary className="font-semibold cursor-pointer text-sm md:text-base">Can I cancel my booking?</summary>
            <p className="mt-2 text-gray-600 text-sm md:text-base">Yes, bookings can be canceled from your account page before the ride starts. Cancellation policies may apply.</p>
          </details>

          <details className="border py-3 px-4 md:py-4 md:px-8 rounded-xl">
            <summary className="font-semibold cursor-pointer text-sm md:text-base">Are helmets provided?</summary>
            <p className="mt-2 text-gray-600 text-sm md:text-base">Yes, we provide one helmet per booking. Extra helmets can be requested at an additional cost.</p>
          </details>

          <details className="border py-3 px-4 md:py-4 md:px-8 rounded-xl">
            <summary className="font-semibold cursor-pointer text-sm md:text-base">What happens if the bike breaks down?</summary>
            <p className="mt-2 text-gray-600 text-sm md:text-base">We offer 24/7 roadside assistance. Contact our support team and we'll guide you through the next steps.</p>
          </details>

          <details className="border py-3 px-4 md:py-4 md:px-8 rounded-xl">
            <summary className="font-semibold cursor-pointer text-sm md:text-base">Do you offer home delivery?</summary>
            <p className="mt-2 text-gray-600 text-sm md:text-base">Yes, home delivery and pickup are available in select locations for an extra fee.</p>
          </details>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black text-white py-10 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 border-t border-orange-500 pt-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <MdDirectionsBike size={28} className="text-white" />
              <span className="text-white font-bold text-xl">Apex</span>
            </div>
            <p className="text-sm text-gray-400">Reach your riding potential</p>
          </div>
          <div>
            <h3 className="font-bold mb-3 md:mb-4 text-sm md:text-base">BIKES</h3>
            <ul className="space-y-2 md:space-y-4 text-xs md:text-sm">
              <li className="text-md font-medium">About Us</li>
              <li className="text-md font-medium">Bikes</li>
              <li className="text-md font-medium">FAQs</li>
              <li className="text-md font-medium">Offers</li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold mb-3 md:mb-4 text-sm md:text-base">POLICIES</h3>
            <ul className="space-y-1 md:space-y-4 text-xs md:text-sm">
              <li className="text-md font-medium">Terms of Use</li>
              <li className="text-md font-medium">Pricing Policy</li>
              <li className="text-md font-medium">Insurance Policy</li>
              <li className="text-md font-medium">Delivery T&C</li>
            </ul>
          </div>
          <div>
            <p className="mb-4 text-xs md:text-sm font-normal">
              APEX is here to redefine the way you travel! Rent a bike hourly, daily, weekly, or monthly. We also provide leasing solutions for businesses and last-mile delivery.
            </p>
            <div className="flex gap-4 md:gap-6 text-lg md:text-xl my-4 md:my-6">
              <FaTimes size={20} /> <FaFacebook size={20} /> <FaInstagram size={20} /> <FaLinkedin size={20} />
            </div>
            <div className="flex flex-col sm:flex-row gap-4 md:gap-6">
              <h2 className="flex items-center text-bold gap-2 text-xs md:text-sm"> <BiLogoPlayStore size={20} />Google Play</h2>
              <h2 className="flex items-center text-bold gap-2 text-xs md:text-sm"> <PiAppStoreLogo size={20} />App Store</h2>
            </div>
          </div>
        </div>
      </footer>
      <footer className="bg-gray-800 text-white py-4 md:py-6 text-center text-xs md:text-sm">
        <p>© {new Date().getFullYear()} BikeRental. All rights reserved.</p>
      </footer>
    </div>
  );
};