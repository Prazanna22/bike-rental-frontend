import { Route, Routes, BrowserRouter as Router } from "react-router-dom";
import { Home } from "./pages/Home";
import { Bikes } from "./pages/Bikes";
import { Cart } from "./pages/Cart";
import { Navbar } from "./components/Navbar";
import { Login } from "./components/Login";
import { Signup } from "./components/Signup";
import { AboutUs } from "./pages/AboutUs";
import { Profile } from "./components/Profile";
import { useDispatch } from "react-redux";
import { useEffect } from "react";
import { setCustomer, clearCustomer } from "./redux/slices/customerSlice";


function App() {
const dispatch = useDispatch();

  useEffect(() => {
    // Check if customer data exists in localStorage on app load
    const storedCustomer = localStorage.getItem("customer");
    if (storedCustomer) {
      try {
        const customerData = JSON.parse(storedCustomer);
        dispatch(setCustomer(customerData));
      } catch (error) {
        console.error("Error parsing stored customer data:", error);
        localStorage.removeItem("customer");
        dispatch(clearCustomer());
      }
    }
  }, [dispatch]);
  return (
    <Router>
      <div className="relative min-h-screen">
        <Navbar/>
             
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/bikes" element={<Bikes />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/aboutus" element={<AboutUs />} />
          <Route path="/profile" element={<Profile />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;