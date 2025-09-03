import React, { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { setCustomer } from '../redux/slices/customerSlice'; 
import { api } from '../api/api';
import { useNavigate } from 'react-router-dom';

export const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const dispatch = useDispatch();
  const navigate = useNavigate();


const handleSubmit = async (e) => {
  e.preventDefault();
  
  try {
    const response = await api.post("/customer/login", { email, password });
    const customerData = response.data;
    
    console.log("API Response:", customerData);
    
    // Create a clean object
    const cleanCustomerData = {
      id: customerData.id,
      firstName: customerData.firstName || "",
      lastName: customerData.lastName || "",
      email: customerData.email || "",
      phoneNumber: customerData.phoneNumber || "",
      licenseNo: customerData.licenseNo || "",
      address: customerData.address || "",
      city: customerData.city || "",
      state: customerData.state || "",
      country: customerData.country || "",
      pincode: customerData.pincode || ""
    };
    
    console.log("Dispatching:", cleanCustomerData);
    
    // ✅ Dispatch the action
    dispatch(setCustomer(cleanCustomerData));
    
    // Also store in localStorage
    localStorage.setItem("customer", JSON.stringify(cleanCustomerData));
    
    // Force a re-render by navigating
    navigate("/", { replace: true });
    
  } catch (error) {
    console.error("Login failed:", error);
  }
};

  return (
    <div className="flex justify-center items-center h-screen bg-gray-100">
      <div className="bg-white p-8 rounded shadow-md w-96">
        <h2 className="text-2xl font-bold mb-4">Login</h2>
        <input
          type="email"
          placeholder="Email"
          className="w-full mb-4 px-3 py-2 border rounded"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          type="password"
          placeholder="Password"
          className="w-full mb-4 px-3 py-2 border rounded"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button
          onClick={handleSubmit}
          className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
        >
          Login
        </button>
        <p className="text-sm mt-4">
          Don't have an account?{" "}
          <a href="/signup" className="text-blue-600">Sign up</a>
        </p>
      </div>
    </div>
  );
};
