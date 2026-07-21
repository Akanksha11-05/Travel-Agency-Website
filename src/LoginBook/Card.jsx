import React from "react";
import { MapPin, Plane } from "lucide-react";

const Card = ({ children }) => {
  return (
    <div className="w-full max-w-5xl min-h-[600px] bg-white rounded-3xl overflow-hidden shadow-2xl flex flex-col md:flex-row">

      {/* Left Side */}
      <div className="relative w-full md:w-1/2 bg-gradient-to-br from-blue-700 via-cyan-600 to-sky-500 text-white p-10 flex flex-col justify-center overflow-hidden">

        {/* Background Circles */}
        <div className="absolute -top-16 -left-16 w-52 h-52 bg-white/10 rounded-full"></div>
        <div className="absolute bottom-0 right-0 w-64 h-64 bg-white/10 rounded-full"></div>

        {/* Content */}
        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-5">
            <Plane className="w-8 h-8 rotate-45" />
            <h1 className="text-4xl font-bold">Aventra</h1>
          </div>

          <h2 className="text-3xl font-bold leading-tight">
            Explore the <br /> World With Us
          </h2>

          <p className="mt-5 text-blue-100 leading-7">
            Discover breathtaking destinations, unforgettable experiences,
            and create memories that last forever.
          </p>

          <div className="mt-8 flex items-center gap-3">
            <MapPin className="text-yellow-300" />
            <span className="text-blue-100">
              Your journey begins here...
            </span>
          </div>
        </div>
      </div>

      {/* Right Side */}
      <div className="w-full md:w-1/2 bg-white p-8 md:p-10 flex items-center justify-center">
        <div className="w-full max-w-md">
          {children}
        </div>
      </div>

    </div>
  );
};

export default Card;