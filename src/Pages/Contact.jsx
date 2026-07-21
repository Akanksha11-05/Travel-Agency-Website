import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  FaMapMarkerAlt,
  FaEnvelope,
  FaPhoneAlt,
  FaGlobeAsia,
  FaCheckCircle,
} from "react-icons/fa";


const ContactCard = () => {

  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [success, setSuccess] = useState(false);


  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };


  const handleSubmit = (e) => {
    e.preventDefault();

    setSuccess(true);

    setForm({
      name:"",
      email:"",
      message:"",
    });


    setTimeout(()=>{
      setSuccess(false);
    },3000);
  };


  return (

    <section className="
    bg-gradient-to-br
    from-blue-50
    via-white
    to-cyan-50
    rounded-3xl
    p-8
    lg:p-12
    ">


      <div className="
      grid
      lg:grid-cols-2
      gap-12
      items-center
      my-20
      ">



        {/* LEFT SIDE */}


        <motion.div

        initial={{
          opacity:0,
          x:-40
        }}

        whileInView={{
          opacity:1,
          x:0
        }}

        transition={{
          duration:0.7
        }}

        viewport={{
          once:true
        }}

        >


          <span className="
          inline-flex
          items-center
          gap-2
          bg-blue-100
          text-blue-600
          px-4
          py-2
          rounded-full
          text-sm
          font-semibold
          ">

          <FaGlobeAsia/>
          Travel With Aventra

          </span>



          <h2 className="
          mt-6
          text-4xl
          lg:text-5xl
          font-bold
          text-gray-800
          leading-tight
          ">

          Ready To Plan Your
          
          <span className="
          block
          text-blue-600
          ">
          Dream Vacation?
          </span>

          </h2>



          <p className="
          mt-5
          text-gray-600
          leading-7
          ">
          Tell us your travel dreams and our experts will
          create a perfect journey designed especially for you.
          </p>



          <div className="
          mt-8
          space-y-5
          ">


            <div className="
            flex
            gap-4
            items-center
            ">

              <div className="
              h-12
              w-12
              rounded-xl
              bg-blue-600
              text-white
              flex
              items-center
              justify-center
              ">
                <FaMapMarkerAlt/>
              </div>

              <div>
                <h4 className="font-semibold">
                  Location
                </h4>

                <p className="text-gray-500 text-sm">
                  Pune, Maharashtra, India
                </p>
              </div>

            </div>




            <div className="
            flex
            gap-4
            items-center
            ">

              <div className="
              h-12
              w-12
              rounded-xl
              bg-cyan-500
              text-white
              flex
              items-center
              justify-center
              ">
                <FaEnvelope/>
              </div>

              <div>
                <h4 className="font-semibold">
                  Email
                </h4>

                <p className="text-gray-500 text-sm">
                  hello@aventra.com
                </p>
              </div>

            </div>



            <div className="
            flex
            gap-4
            items-center
            ">

              <div className="
              h-12
              w-12
              rounded-xl
              bg-blue-600
              text-white
              flex
              items-center
              justify-center
              ">
                <FaPhoneAlt/>
              </div>

              <div>
                <h4 className="font-semibold">
                  Phone
                </h4>

                <p className="text-gray-500 text-sm">
                  +91 98765 43210
                </p>
              </div>

            </div>


          </div>


        </motion.div>






        {/* RIGHT FORM */}



        <motion.div

        initial={{
          opacity:0,
          x:40
        }}

        whileInView={{
          opacity:1,
          x:0
        }}

        transition={{
          duration:0.7
        }}

        viewport={{
          once:true
        }}

        className="
        bg-white
        rounded-3xl
        shadow-xl
        p-8
        border
        border-gray-100
        "

        >


          <h3 className="
          text-3xl
          font-bold
          text-gray-800
          ">
            Send Us A Message
          </h3>


          <p className="
          text-gray-500
          mt-2
          ">
            We will get back to you shortly.
          </p>



          <form
          onSubmit={handleSubmit}
          className="mt-6 space-y-5"
          >


            <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Your Name"
            className="
            w-full
            px-5
            py-4
            rounded-xl
            bg-gray-50
            outline-none
            focus:ring-2
            focus:ring-blue-400
            "
            required
            />



            <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="Email Address"
            className="
            w-full
            px-5
            py-4
            rounded-xl
            bg-gray-50
            outline-none
            focus:ring-2
            focus:ring-blue-400
            "
            required
            />



            <textarea
            name="message"
            value={form.message}
            onChange={handleChange}
           placeholder="Tell us about your dream trip and we'll plan it for you..."
            rows="5"
            className="
            w-full
            px-5
            py-4
            rounded-xl
            bg-gray-50
            outline-none
            focus:ring-2
            focus:ring-blue-400
            "
            required
            />



            <button
            className="
            w-full
            py-4
            rounded-xl
            bg-gradient-to-r
            from-blue-600
            to-cyan-500
            text-white
            font-semibold
            hover:scale-105
            transition
            "
            >

            Send Inquiry

            </button>


          </form>



          {
            success && (

            <motion.div

            initial={{
              opacity:0,
              y:20
            }}

            animate={{
              opacity:1,
              y:0
            }}

            className="
            mt-5
            flex
            items-center
            gap-3
            text-green-600
            font-semibold
            "
            >

            <FaCheckCircle/>
          "Thanks! We'll reach out soon."

            </motion.div>

            )
          }


        </motion.div>



      </div>

    </section>

  );
};


export default ContactCard;