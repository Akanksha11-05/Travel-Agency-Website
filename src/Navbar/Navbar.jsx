import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { HiMenu, HiX } from "react-icons/hi";

import Navbarlinks from "./Navbarlinks";
import Navbutton from "./Navbutton";


const Navbar = ({ setOpenBooking }) => {

  const [menuOpen, setMenuOpen] = useState(false);


  return (
    <>

      <motion.nav
        initial={{ y:-80, opacity:0 }}
        animate={{ y:0, opacity:1 }}
        transition={{duration:0.7}}
        className="
        fixed top-0 left-0 w-full z-50
        bg-white/85 backdrop-blur-xl
        shadow-lg border-b
        "
      >

        <div
          className="
          max-w-7xl mx-auto
          flex items-center justify-between
          px-6 lg:px-8 py-4
          "
        >

          {/* Logo */}

          <Link
            to="/"
            className="
            text-3xl font-extrabold
            bg-gradient-to-r
            from-blue-900
            to-cyan-500
            bg-clip-text
            text-transparent
            "
          >
            Avent<span className="text-yellow-500">ra</span>
          </Link>



          {/* Desktop */}

          <div className="hidden md:flex items-center gap-8">

            <Navbarlinks />

            <Navbutton
              setOpenBooking={setOpenBooking}
            />

          </div>



          {/* Mobile Button */}

          <button
            onClick={()=>setMenuOpen(!menuOpen)}
            className="md:hidden text-3xl text-cyan-600"
          >
            {
              menuOpen ? <HiX/> : <HiMenu/>
            }
          </button>


        </div>



        <AnimatePresence>

        {
          menuOpen && (

            <motion.div
              initial={{opacity:0,height:0}}
              animate={{opacity:1,height:"auto"}}
              exit={{opacity:0,height:0}}
              className="
              md:hidden bg-white
              shadow-xl border-t
              px-6 py-5
              "
            >

              <Navbarlinks
                mobile={true}
                onClick={()=>setMenuOpen(false)}
              />


              <Navbutton
                mobile={true}
                setOpenBooking={setOpenBooking}
              />

            </motion.div>

          )
        }

        </AnimatePresence>


      </motion.nav>

    </>
  );
};


export default Navbar;