import React from "react";
import { motion } from "framer-motion";

const Navbutton = ({ mobile=false, setOpenBooking }) => {

  return (
    <div
      className={
        mobile
        ? "flex flex-col items-center gap-4 mt-6 px-6 pb-6"
        : "hidden md:flex items-center"
      }
    >

      <motion.button
        whileHover={{scale:1.05}}
        whileTap={{scale:0.95}}
        onClick={() => setOpenBooking(true)}
        className="
        px-5 py-2
        rounded-full
        bg-yellow-500
        text-white
        font-semibold
        shadow-md
        "
      >
        Book Now
      </motion.button>

    </div>
  );
};

export default Navbutton;