import React from "react";
import { motion } from "framer-motion";
import {
  FaGlobeAsia,
  FaHandshake,
  FaHeadset,
  FaPlaneDeparture,
} from "react-icons/fa";

const features = [
  {
    icon: <FaPlaneDeparture />,
    title: "Tailor-Made Experiences",
    description:
      "Every journey is customized to match your travel style, interests, and budget.",
  },
  {
    icon: <FaGlobeAsia />,
    title: "Global Destinations",
    description:
      "Discover handpicked destinations across the world with unforgettable experiences.",
  },
  {
    icon: <FaHandshake />,
    title: "Trusted Travel Partner",
    description:
      "Thousands of happy travelers trust Aventra for seamless and memorable vacations.",
  },
  {
    icon: <FaHeadset />,
    title: "24/7 Dedicated Support",
    description:
      "Our travel experts are always available to assist you before and during your trip.",
  },
];

const WhyChooseUs = () => {
  return (
    <section className="py-24 bg-gradient-to-b from-slate-50 via-white to-slate-100">
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block rounded-full bg-cyan-100 px-5 py-2 text-sm font-semibold text-cyan-700">
            WHY CHOOSE AVENTRA
          </span>

          <h2 className="mt-6 text-4xl md:text-5xl font-bold text-slate-900">
            Why Travelers
            <span className="block text-cyan-600">
              Love Aventra
            </span>
          </h2>

          <p className="mt-6 max-w-3xl mx-auto text-lg leading-8 text-slate-600">
            We don't just plan trips—we create unforgettable experiences with
            personalized itineraries, premium service, and complete peace of
            mind from start to finish.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-4">

          {features.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.6,
                delay: index * 0.15,
              }}
              viewport={{ once: true }}
              whileHover={{
                y: -12,
              }}
              className="group rounded-3xl border border-slate-200 bg-white p-8 shadow-lg transition-all duration-300 hover:border-cyan-300 hover:shadow-2xl"
            >
              {/* Icon */}
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 text-3xl text-white shadow-lg transition duration-300 group-hover:rotate-6">
                {item.icon}
              </div>

              {/* Title */}
              <h3 className="mt-8 text-2xl font-bold text-slate-900">
                {item.title}
              </h3>

              {/* Description */}
              <p className="mt-4 leading-8 text-slate-600">
                {item.description}
              </p>

              {/* Bottom Line */}
              <div className="mt-8 h-1 w-14 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 transition-all duration-300 group-hover:w-24"></div>
            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
};

export default WhyChooseUs;