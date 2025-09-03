import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { FiMenu, FiX, FiEdit, FiLogOut } from "react-icons/fi";
import { FaShoppingCart, FaUserCircle } from "react-icons/fa";
import { MdDirectionsBike } from "react-icons/md";
import { useSelector, useDispatch } from "react-redux";
import { clearCustomer } from "../redux/slices/customerSlice";

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  
  // ✅ Get customer data from Redux store
  const customer = useSelector((state) => state.customer.data);
  const isLoggedIn = !!customer; // Check if customer exists

  console.log("redux customer state:",customer);
  console.log("navbarisLoggedIn:",isLoggedIn);
  
  
  const profileRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close profile dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setIsProfileOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // (Optional) lock body scroll when drawer is open
  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => (document.body.style.overflow = "");
  }, [isOpen]);

  const go = (path) => {
    setIsOpen(false);
    navigate(path);
  };

  const handleLogout = () => {
    dispatch(clearCustomer());
    localStorage.removeItem("customer");
    setIsProfileOpen(false);
    navigate("/");
  };

  const handleUpdateProfile = () => {
    setIsProfileOpen(false);
    navigate("/profile");
  };

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300
        ${isScrolled ? "backdrop-blur-md bg-white/70 shadow-md" : "bg-transparent"}`}
    >
      <div className="flex items-center justify-between py-4 px-8">
        {/* Left Logo */}
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => go("/")}>
          
          <span className="text-black font-extrabold text-xl"> APEX</span>
        </div>

        {/* Desktop Menu */}
        <ul className="hidden md:flex items-center gap-10 font-semibold">
          <li className="text-black cursor-pointer" onClick={() => go("/")}>Home</li>
          <li className="text-black cursor-pointer" onClick={() => go("/bikes")}>Bikes</li>
          <li className="text-black cursor-pointer" onClick={() => go("/aboutus")}>About Us</li>
        </ul>

        {/* Desktop: Cart & Login/Profile */}
        <div className="hidden md:flex items-center gap-4">
          <FaShoppingCart size={24} className="text-black cursor-pointer" onClick={() => go("/cart")} />
          
          {/* ✅ Check isLoggedIn instead of hardcoded false */}
          {isLoggedIn ? (
            <div className="relative" ref={profileRef}>
              <button 
                onClick={() => setIsProfileOpen(!isProfileOpen)}
                className="flex items-center gap-2  rounded-full  hover:bg-gray-200 transition"
              >
                <FaUserCircle size={24} className="text-black" />
                {/* <span className="text-sm font-medium">{customer.firstName}</span> */}
              </button>
              
              {/* Profile Dropdown */}
              {isProfileOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg border border-gray-200 py-1 z-50">
                  <div className="px-4 py-2 border-b border-gray-100">
                    <p className="text-sm font-medium text-gray-900">{customer.firstName} {customer.lastName}</p>
                    <p className="text-xs text-gray-500 truncate">{customer.email}</p>
                  </div>
                  
                  <button
                    onClick={handleUpdateProfile}
                    className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                  >
                    <FiEdit className="mr-2" size={14} />
                    Update Profile
                  </button>
                  
                  <button
                    onClick={handleLogout}
                    className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                  >
                    <FiLogOut className="mr-2" size={14} />
                    Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            <button 
              className="bg-black text-white font-semibold px-3 py-1 rounded-md hover:bg-gray-800 transition"
              onClick={() => go("/login")}
            >
              Login
            </button>
          )}
        </div>

        {/* Mobile: Cart & Hamburger */}
        <div className="flex md:hidden items-center gap-4">
          <FaShoppingCart size={24} className="text-black cursor-pointer" onClick={() => go("/cart")} />
          
          {/* ✅ Mobile profile icon for logged in users */}
          {/* {isLoggedIn && (
            <FaUserCircle 
              size={26} 
              className="text-black cursor-pointer" 
              onClick={() => navigate("/profile")} 
            />
          )} */}
          
          <button className="text-black" onClick={() => setIsOpen(true)}>
            <FiMenu size={28} />
          </button>
        </div>
      </div>

      {/* Mobile Fullscreen Drawer - FIXED */}
      {/* Mobile Fullscreen Drawer - SMOOTH ANIMATION */}
      <div
        aria-hidden={!isOpen}
        className={`fixed inset-0 md:hidden z-[60] bg-white
          transition-all duration-500 ease-in-out 
          ${isOpen ? "translate-x-0 opacity-100 visible" : "translate-x-full opacity-0 invisible"}`}
      >
        {/* Drawer header */}
        <div className="flex items-center justify-between px-8 pt-4 ">
          <div className="flex items-center gap-2">
            {/* <MdDirectionsBike size={28} className="text-black" /> */}
            <span className="text-black font-bold text-xl"></span>
          </div>
          <button className="text-black" onClick={() => setIsOpen(false)}>
            <FiX size={32} />
          </button>
        </div>

        {/* Drawer content - Fixed height issue */}
        <div className="px-6 py-8 h-[calc(105vh-80px)] flex flex-col bg-white">
          {/* Navigation Links */}
          <ul className="flex flex-col gap-2 text-md font-semibold mb-8">
            <li className="text-black cursor-pointer py-2 border-b border-gray-100" onClick={() => go("/")}>
              Home
            </li>
            <li className="text-black cursor-pointer py-2 border-b border-gray-100" onClick={() => go("/bikes")}>
              Bikes
            </li>
            <li className="text-black cursor-pointer py-2 border-b border-gray-100" onClick={() => go("/aboutus")}>
              About Us
            </li>
            
            {/* ✅ Show Profile link for logged in users */}
            {isLoggedIn && (
              <li className="text-black cursor-pointer py-2 border-b border-gray-100" onClick={() => go("/profile")}>
                Profile
              </li>
            )}
          </ul>
          
          {/* User Section - Pushed to bottom */}
          <div className="mt-auto">
            {isLoggedIn ? (
              <div className="space-y-4">
                <div className="bg-gray-100 p-4 rounded-lg">
                  <p className="font-medium text-gray-900">{customer.firstName} {customer.lastName}</p>
                  <p className="text-sm text-gray-600 mt-1">{customer.email}</p>
                </div>
                <button
                  onClick={handleLogout}
                  className="w-full bg-red-600 text-white font-semibold px-4 py-3 rounded-md hover:bg-red-700 transition-colors"
                >
                  Logout
                </button>
              </div>
            ) : (
              <button
                className="w-full bg-black text-white font-semibold px-4 py-3 rounded-md hover:bg-gray-800 transition-colors"
                onClick={() => go("/login")}
              >
                Login
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Backdrop overlay for better UX - Add this at the end */}
      <div 
        className={`fixed inset-0 bg-black bg-opacity-30 z-[55] md:hidden transition-opacity duration-500 ease-in-out
          ${isOpen ? "opacity-100 visible" : "opacity-0 invisible pointer-events-none"}`}
        onClick={() => setIsOpen(false)}
      />
      
    </nav>
  );
};