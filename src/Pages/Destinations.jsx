import React from "react";
import { motion } from "framer-motion";
import { PlaneTakeoff } from "lucide-react";

import DestinationCard from "../destination/DestinationCard";
import DestinationData from "../destination/DestinationData";

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: {
    opacity: 0,
    y: 60,
    scale: 0.95,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.7,
      ease: "easeOut",
    },
  },
};

const Destinations = () => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-white via-sky-50 to-blue-50 py-28">

      {/* Background Effects */}

      <motion.div
        animate={{
          x: [0, 40, 0],
          y: [0, 30, 0],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
        }}
        className="absolute -top-44 -left-44 w-[420px] h-[420px] rounded-full bg-blue-300/20 blur-[140px]"
      />

      <motion.div
        animate={{
          x: [0, -30, 0],
          y: [0, -40, 0],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
        }}
        className="absolute bottom-0 right-0 w-[420px] h-[420px] rounded-full bg-cyan-300/20 blur-[140px]"
      />

      <div className="max-w-7xl mx-auto px-6 relative z-10">

        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <span className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/80 backdrop-blur-lg border border-blue-100 shadow-lg text-blue-700 font-semibold tracking-widest">

            <PlaneTakeoff size={18} />

            EXPLORE THE WORLD

          </span>

          <h1 className="mt-8 text-5xl md:text-6xl lg:text-7xl font-extrabold leading-tight text-gray-900">

            Discover Our

            <span className="block bg-gradient-to-r from-blue-600 via-cyan-500 to-sky-500 bg-clip-text text-transparent">

              Premium Destinations

            </span>

          </h1>

          <p className="max-w-3xl mx-auto mt-8 text-lg leading-8 text-gray-600">

            Handpicked destinations offering breathtaking landscapes,
            luxury resorts, unforgettable adventures, and world-class
            travel experiences with Aventra.

          </p>

          {/* Decorative Divider */}

          <motion.div
            initial={{ opacity: 0, scaleX: 0 }}
            whileInView={{ opacity: 1, scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex justify-center mt-12"
          >
            <div className="flex items-center gap-4">

              <div className="w-20 h-[2px] bg-gradient-to-r from-transparent to-blue-500"></div>

              <div className="w-4 h-4 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 shadow-lg shadow-blue-400"></div>

              <div className="w-20 h-[2px] bg-gradient-to-l from-transparent to-cyan-500"></div>

            </div>
          </motion.div>
        </motion.div>

        {/* Destination Cards */}

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 mt-20"
        >
          {DestinationData.map((place) => (
            <motion.div
              key={place.id}
              variants={itemVariants}
            >
              <DestinationCard
                image={place.image}
                name={place.name}
                description={place.description}
                rating={place.rating}
                price={place.price}
              />
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
};

export default Destinations;