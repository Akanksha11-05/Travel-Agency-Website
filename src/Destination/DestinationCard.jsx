import React from "react";
import { motion } from "framer-motion";
import { MapPin, Star, ArrowRight } from "lucide-react";

const DestinationCard = ({
  image,
  name,
  description,
  rating,
  price,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      whileHover={{ y: -12 }}
      className="group relative overflow-hidden rounded-3xl bg-white border border-gray-200 shadow-lg hover:shadow-2xl transition-all duration-500"
    >
      {/* Image */}
      <div className="relative h-72 overflow-hidden">
        <motion.img
          src={image}
          alt={name}
          whileHover={{ scale: 1.12, rotate: 1 }}
          transition={{ duration: 0.6 }}
          className="w-full h-full object-cover"
        />

        {/* Premium Gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />

        {/* Popular Badge */}
        <div className="absolute top-5 left-5">
          <span className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white text-xs font-semibold px-4 py-1 rounded-full shadow-lg">
            ✨ Popular
          </span>
        </div>

        {/* Rating */}
        <motion.div
          whileHover={{ scale: 1.08 }}
          className="absolute top-5 right-5 backdrop-blur-md bg-white/20 border border-white/30 text-white px-3 py-2 rounded-full flex items-center gap-1 shadow-lg"
        >
          <Star
            size={16}
            className="fill-yellow-400 text-yellow-400"
          />
          <span className="font-semibold">{rating}</span>
        </motion.div>

        {/* Location */}
        <div className="absolute bottom-6 left-6 text-white">
          <div className="flex items-center gap-2">
            <MapPin size={18} className="text-yellow-400" />
            <h2 className="text-xl font-bold">{name}</h2>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <p className="text-gray-600 leading-7 text-sm">
          {description}
        </p>

        <div className="mt-7 flex items-center justify-between">
          <div>
            <p className="text-gray-500 text-xs uppercase tracking-wider">
              Starting From
            </p>

            <motion.h3
              whileHover={{ scale: 1.08 }}
              className="text-3xl font-extrabold bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent"
            >
              {price}
            </motion.h3>
          </div>

          <motion.button
            whileHover={{
              scale: 1.08,
            }}
            whileTap={{ scale: 0.95 }}
            className="group flex items-center gap-2 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 px-6 py-3 font-semibold text-white shadow-lg transition-all duration-300 hover:shadow-blue-300"
          >
            Explore
            <ArrowRight
              size={18}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </motion.button>
        </div>
      </div>

      {/* Animated Border Glow */}
      <div className="absolute inset-0 rounded-3xl border-2 border-transparent group-hover:border-blue-400 transition-all duration-500"></div>
    </motion.div>
  );
};

export default DestinationCard;