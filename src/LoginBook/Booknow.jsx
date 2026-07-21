import React, { useState } from "react";
import Card from "./Card";
import Login from "./Login";
import Signin from "./Signin";
import { motion } from "framer-motion";
import { Plane } from "lucide-react";


const Booknow = ({ isOpen, onClose }) => {

  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showLogin, setShowLogin] = useState(true);

  const [planeAnimation, setPlaneAnimation] = useState(false);


  const [booking, setBooking] = useState({
    name: "",
    email: "",
    phone: "",
    destination: "",
    travelers: "",
    date: "",
  });



  if (!isOpen) return null;



  const handleLoginSuccess = () => {

    // Plane animation start
    setPlaneAnimation(true);


    // Animation complete hone ke baad booking open
    setTimeout(() => {

      setPlaneAnimation(false);
      setIsLoggedIn(true);

    }, 2500);

  };




  const handleChange = (e) => {

    setBooking({
      ...booking,
      [e.target.name]: e.target.value,
    });

  };




  const handleSubmit = (e) => {

    e.preventDefault();


    alert(
      `🎉 Booking Confirmed!\n\nThank you ${booking.name}.\nYour trip to ${booking.destination} has been booked successfully.`
    );


    setBooking({
      name: "",
      email: "",
      phone: "",
      destination: "",
      travelers: "",
      date: "",
    });


    onClose();

  };




  return (

    <div className="
      fixed inset-0 z-[9999]
      bg-black/60
      backdrop-blur-sm
      flex items-center justify-center
      p-4
    ">



      {/* Plane Animation */}

      {
        planeAnimation && (

          <motion.div

            className="
              fixed
              bottom-20
              left-1/2
              z-[10000]
              text-blue-500
            "

            animate={{
              y:-500,
              x:180,
              rotate:-20
            }}

            transition={{
              duration:2.5,
              ease:"easeInOut"
            }}

          >

            <Plane 
              size={90}
              strokeWidth={1.5}
            />

          </motion.div>

        )
      }





      {
        !isLoggedIn ? (


          <Card

            title={
              showLogin
              ? "Welcome Back 👋"
              : "Create Account"
            }


            subtitle={
              showLogin
              ? "Login to continue your journey"
              : "Join Aventra and start exploring"
            }

          >



            {
              showLogin ? (

                <Login

                  switchForm={() => setShowLogin(false)}

                  setIsLoggedIn={() => {}}

                  onLoginSuccess={handleLoginSuccess}

                />


              ) : (


                <Signin

                  switchForm={() => setShowLogin(true)}

                  setIsLoggedIn={() => {}}

                  onLoginSuccess={handleLoginSuccess}

                />


              )
            }



          </Card>




        ) : (



          <div className="
            relative
            w-full
            max-w-lg
            bg-white
            rounded-2xl
            shadow-2xl
            p-8
            max-h-[90vh]
            overflow-y-auto
          ">


            <button
              onClick={onClose}
              className="
              absolute right-5 top-3
              text-3xl
              text-gray-500
              hover:text-red-500
              "
            >
              ×
            </button>



            <h2 className="
              text-3xl
              font-bold
              text-center
              text-blue-700
            ">
              Book Your Trip ✈️
            </h2>




            <p className="
              text-center
              text-gray-500
              mt-2
              mb-6
            ">
              Fill your details and reserve your dream vacation.
            </p>





            <form
              onSubmit={handleSubmit}
              className="space-y-4"
            >



              <input
                type="text"
                name="name"
                placeholder="Full Name"
                value={booking.name}
                onChange={handleChange}
                required
                className="inputStyle"
              />



              <input
                type="email"
                name="email"
                placeholder="Email Address"
                value={booking.email}
                onChange={handleChange}
                required
                className="inputStyle"
              />



              <input
                type="tel"
                name="phone"
                placeholder="Phone Number"
                value={booking.phone}
                onChange={handleChange}
                required
                className="inputStyle"
              />



              <select
                name="destination"
                value={booking.destination}
                onChange={handleChange}
                required
                className="inputStyle"
              >

                <option value="">
                  Select Destination
                </option>

                <option>Goa</option>
                <option>Kashmir</option>
                <option>Manali</option>
                <option>Kerala</option>
                <option>Jaipur</option>
                <option>Leh Ladakh</option>
                <option>Andaman</option>

              </select>




              <input
                type="number"
                name="travelers"
                placeholder="Number of Travelers"
                value={booking.travelers}
                onChange={handleChange}
                required
                className="inputStyle"
              />



              <input
                type="date"
                name="date"
                value={booking.date}
                onChange={handleChange}
                required
                className="inputStyle"
              />




              <button
                type="submit"
                className="
                w-full
                bg-blue-600
                hover:bg-blue-700
                text-white
                py-3
                rounded-xl
                font-semibold
                "
              >
                Confirm Booking
              </button>



            </form>



          </div>


        )

      }


    </div>

  );
};


export default Booknow;