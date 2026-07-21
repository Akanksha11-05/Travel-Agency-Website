import React, { useState } from "react";
import { Routes, Route } from "react-router-dom";

import Home from "./Pages/Home";
import About from "./Pages/About";
import Contact from "./Pages/Contact";
import Destinations from "./Pages/Destinations";
import Packages from "./Pages/Packages";
import NotFound from "./Pages/NotFound";

import Navbar from "./Navbar/Navbar";
import Footer from "./Components/Footer";
import CursorGlow from "./Pages/CursorGlow";

import Booknow from "./LoginBook/Booknow";


const App = () => {

  const [openBooking, setOpenBooking] = useState(false);


  return (
    <div className="bg-slate-50 min-h-screen">

      <CursorGlow />


      {/* Navbar */}
      <Navbar
        setOpenBooking={setOpenBooking}
      />



      {/* Booking + Login Popup */}
      <Booknow
        isOpen={openBooking}
        onClose={() => setOpenBooking(false)}
      />



      {/* Routes */}
      <Routes>

        <Route 
          path="/" 
          element={<Home />} 
        />

        <Route 
          path="/about" 
          element={<About />} 
        />

        <Route 
          path="/destinations" 
          element={<Destinations />} 
        />

        <Route 
          path="/packages" 
          element={<Packages />} 
        />

        <Route 
          path="/contact" 
          element={<Contact />} 
        />

        <Route 
          path="*" 
          element={<NotFound />} 
        />

      </Routes>



      <Footer />


    </div>
  );
};


export default App;