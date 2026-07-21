import React from "react";
import { motion } from "framer-motion";

const AboutCard = ({
  badge,
  title,
  highlight,
  description1,
  description2,
  buttonText,
  image,
  reverse = false,
}) => {
  return (
    <div className="grid lg:grid-cols-2 gap-16 items-center">

      {/* Image */}
      <motion.div
        initial={{ opacity: 0, x: reverse ? 80 : -80 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className={`relative ${reverse ? "lg:order-2" : ""}`}
      >
        <div className="absolute -top-5 -left-5 w-full h-full rounded-3xl bg-gradient-to-br from-cyan-400 via-sky-500 to-blue-700"></div>

        <img
          src={image}
          alt={title}
          className="relative w-full h-[520px] rounded-3xl object-cover shadow-2xl"
        />
      </motion.div>

      {/* Content */}
      <motion.div
        initial={{ opacity: 0, x: reverse ? -80 : 80 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <span className="inline-block rounded-full bg-cyan-100 px-5 py-2 text-sm font-semibold tracking-wide text-cyan-700">
          {badge}
        </span>

        <h2 className="mt-6 text-5xl lg:text-6xl font-extrabold leading-tight text-slate-900">
          {title}

          {highlight && (
            <span className="block text-cyan-600">
              {highlight}
            </span>
          )}
        </h2>

        <p className="mt-8 max-w-xl text-lg leading-9 text-slate-600">
          {description1}
        </p>

        {description2 && (
          <p className="mt-6 max-w-xl text-lg leading-9 text-slate-600">
            {description2}
          </p>
        )}

        {buttonText && (
          <button className="mt-10 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 px-8 py-4 font-semibold text-white shadow-xl hover:scale-105 transition">
            {buttonText}
          </button>
        )}
      </motion.div>

    </div>
  );
};

export default AboutCard;