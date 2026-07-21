import React from "react";
import { motion } from "framer-motion";

const CTA = () => {
  return (
    <section className="py-24 bg-gradient-to-r from-blue-900 to-blue-700 text-white">

      <div className="max-w-5xl mx-auto text-center px-6">

        <motion.div
          initial={{ opacity: 0, scale: .9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: .8 }}
        >

          <h2 className="text-5xl font-bold">
            Ready For Your Next Adventure?
          </h2>

          <p className="mt-6 text-blue-100 text-lg">
            Book your dream vacation today and create memories that will last forever.
          </p>

          <button className="mt-10 bg-yellow-400 text-black font-bold px-8 py-4 rounded-full hover:scale-110 duration-300 shadow-xl">
            Book Your Trip
          </button>

        </motion.div>

      </div>

    </section>
  );
};

export default CTA;