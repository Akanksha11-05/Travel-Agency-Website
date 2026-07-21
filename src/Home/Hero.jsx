import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Play } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Hero = () => {
  const navigate = useNavigate();

  return (
    <section
      className="relative h-screen flex items-center justify-center bg-cover bg-center overflow-hidden"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1600&q=80')",
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-blue-900/80 via-blue-900/70 to-black/60"></div>

      {/* Blur Effects */}
      <div className="absolute top-20 left-16 w-72 h-72 bg-blue-500/20 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-16 right-16 w-80 h-80 bg-yellow-400/20 rounded-full blur-3xl animate-pulse"></div>

      {/* Hero Content */}
      <motion.div
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="relative z-10 text-center px-6 max-w-5xl"
      >
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white">
          ✈️ Premium Travel Experiences
        </div>

        {/* Heading */}
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-extrabold leading-tight text-white">
          Explore The World
          <br />
          <span className="text-yellow-400">With Aventra</span>
        </h1>

        {/* Description */}
        <p className="mt-8 text-lg md:text-xl text-gray-200 max-w-3xl mx-auto leading-relaxed">
          Discover breathtaking destinations, luxury vacations, curated travel
          experiences, and unforgettable adventures designed for modern
          explorers.
        </p>

        {/* Buttons */}
        <div className="flex flex-wrap justify-center gap-5 mt-12 mb-30">
          {/* Explore Tours */}
          <button
            onClick={() => navigate("/destinations")}
            className="flex items-center gap-2 bg-yellow-400 text-black px-8 py-4 rounded-full font-bold shadow-xl hover:scale-105 transition duration-300"
          >
            Explore Tours
            <ArrowRight size={20} />
          </button>

          {/* Watch Video */}
          <button className="flex items-center gap-2 border border-white/30 bg-white/10 backdrop-blur-md text-white px-8 py-4 rounded-full font-semibold hover:bg-white hover:text-blue-900 transition duration-300">
            <Play size={18} />
            Watch Video
          </button>
        </div>
      </motion.div>

      {/* Bottom Wave */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none">
        <svg viewBox="0 0 1440 320" className="w-full">
          <path
            fill="#ffffff"
            d="M0,224L80,197C160,171,320,117,480,117C640,117,800,171,960,192C1120,213,1280,203,1440,192L1440,320L0,320Z"
          />
        </svg>
      </div>
    </section>
  );
};

export default Hero;