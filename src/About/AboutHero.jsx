import React from "react";
import { motion } from "framer-motion";
import { FaArrowRight } from "react-icons/fa";

const AboutHero = () => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-slate-50 via-white to-cyan-50 pt-36 pb-24">

      {/* Background Glow */}
      <div className="absolute top-10 -left-24 h-80 w-80 rounded-full bg-cyan-300/30 blur-[120px]" />
      <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-blue-300/30 blur-[150px]" />

      <div className="relative max-w-7xl mx-auto px-6">

        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Left Content */}
          <div>

            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: .6 }}
              className="inline-flex items-center rounded-full bg-cyan-100 px-5 py-2 text-cyan-700 font-medium"
            >
              ✈ Premium Travel Agency
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: .2 }}
              className="mt-8 text-5xl lg:text-7xl font-extrabold leading-tight text-slate-900"
            >
              Creating
              <span className="block text-transparent bg-gradient-to-r from-cyan-500 to-blue-600 bg-clip-text">
                Extraordinary
              </span>
              Journeys
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: .4 }}
              className="mt-8 text-lg leading-8 text-slate-600 max-w-xl"
            >
              Aventra transforms ordinary vacations into unforgettable
              experiences. Every destination is carefully selected and every
              journey is designed with comfort, luxury and adventure in mind.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: .6 }}
              className="mt-10 flex flex-wrap gap-5"
            >
              <button className="rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 px-8 py-4 text-white font-semibold shadow-lg hover:scale-105 transition">
                Explore Tours
              </button>

              <button className="flex items-center gap-2 rounded-full border border-slate-300 px-8 py-4 font-semibold text-slate-700 hover:bg-slate-100 transition">
                Learn More
                <FaArrowRight />
              </button>
            </motion.div>

          </div>

          {/* Right Side */}
          <motion.div
            initial={{ opacity: 0, x: 80 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: .5 }}
            className="relative flex justify-center"
          >

            {/* Main Card */}
            <div className="w-[420px] rounded-[40px] bg-white p-5 shadow-2xl">

              <img
                src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=80"
                alt=""
                className="h-[500px] w-full rounded-3xl object-cover"
              />

            </div>

            {/* Floating Card 1 */}
            <div className="absolute -left-6 top-12 rounded-3xl bg-white p-5 shadow-xl">
              <h3 className="text-3xl font-bold text-cyan-600">
                50+
              </h3>
              <p className="text-slate-600">
                Destinations
              </p>
            </div>

            {/* Floating Card 2 */}
            <div className="absolute -right-8 bottom-10 rounded-3xl bg-white p-5 shadow-xl">
              <h3 className="text-3xl font-bold text-blue-600">
                10K+
              </h3>
              <p className="text-slate-600">
                Happy Travelers
              </p>
            </div>

          </motion.div>

        </div>

      </div>

    </section>
  );
};

export default AboutHero;