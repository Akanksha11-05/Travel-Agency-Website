import React from "react";
import { motion } from "framer-motion";
import { MapPin, Calendar, Users, Search } from "lucide-react";

const SearchCard = () => {
  return (
    <div>
      <section className="-mt-16 relative z-20 px-5">
        <motion.div
          initial={{ opacity: 0, y: 70 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-6xl mx-auto bg-white/80 backdrop-blur-xl shadow-2xl rounded-3xl border border-white p-6"
        >
          <div className="grid md:grid-cols-4 gap-5">
            {/* Destination */}
            <div className="flex items-center gap-3 border rounded-xl p-4 hover:shadow-lg duration-300">
              <MapPin className="text-blue-700" />
              <div>
                <p className="text-sm text-gray-500">Destination</p>
                <p className="font-semibold">Choose Place</p>
              </div>
            </div>

            {/* Date */}
            <div className="flex items-center gap-3 border rounded-xl p-4 hover:shadow-lg duration-300">
              <Calendar className="text-blue-700" />
              <div>
                <p className="text-sm text-gray-500">Date</p>
                <p className="font-semibold">Select Date</p>
              </div>
            </div>

            {/* Guests */}
            <div className="flex items-center gap-3 border rounded-xl p-4 hover:shadow-lg duration-300">
              <Users className="text-blue-700" />
              <div>
                <p className="text-sm text-gray-500">Guests</p>
                <p className="font-semibold">2 Travelers</p>
              </div>
            </div>

            {/* Search Button */}
            <button className="rounded-xl bg-gradient-to-r from-blue-900 to-blue-700 text-white flex justify-center items-center gap-3 hover:scale-105 duration-300 shadow-xl">
              <Search size={20} />
              Search
            </button>
          </div>
        </motion.div>
      </section>
    </div>
  );
};

export default SearchCard;