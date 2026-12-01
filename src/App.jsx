
import { useState } from "react";
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import HotelSection from "./components/HotelSection";

import HotelDetails from "./pages/HotelDetails";
import Booking from "./pages/Booking";
import Confirmation from "./pages/Confirmation";
import MyBookings from "./pages/MyBookings";
import Login from "./pages/Login";
import ProtectedRoute from "./components/ProtectedRoute";

function Home() {
  const [searchCriteria, setSearchCriteria] = useState({
    destination: "",
    checkIn: "",
    checkOut: "",
    guests: "2",
  });

  const handleSearch = (searchData) => {
    setSearchCriteria(searchData);
  };

  return (
    <>
      <HeroSection onSearch={handleSearch} />
      <HotelSection searchCriteria={searchCriteria} />
    </>
  );
}

function App() {
  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />

        <Route
          path="/hotel/:id"
          element={<HotelDetails />}
        />

        <Route
          path="/booking/:id"
          element={<Booking />}
        />

        <Route
          path="/booking-confirmation/:bookingId"
          element={<Confirmation />}
        />

        <Route
          path="/my-bookings"
          element={
            <ProtectedRoute>
              <MyBookings />
            </ProtectedRoute>
          }
        />
        <Route path="/login" element={<Login />} />
      </Routes>
    </div>
  );
}

export default App;
