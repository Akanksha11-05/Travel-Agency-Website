import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import NavbarData from "./NavbarData";

const Navbarlinks = ({ mobile = false, onClick }) => {
  return (
    <div
      className={
        mobile
          ? "flex flex-col items-center gap-6 py-6 text-gray-700 font-medium"
          : "hidden md:flex items-center gap-8 text-gray-700 font-medium"
      }
    >
      {NavbarData.map((item, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.5,
            delay: index * 0.08,
          }}
          whileHover={{ y: -3 }}
        >
          <Link
            to={item.path}
            onClick={onClick}
            className="
              relative
              transition
              hover:text-cyan-600
              group
              text-lg
            "
          >
            {item.name}

            <span
              className="
                absolute
                left-0
                -bottom-2
                h-[2px]
                w-0
                bg-cyan-500
                transition-all
                duration-300
                group-hover:w-full
              "
            ></span>
          </Link>
        </motion.div>
      ))}
    </div>
  );
};

export default Navbarlinks;