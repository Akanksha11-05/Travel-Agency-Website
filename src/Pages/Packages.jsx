import React from "react";
import { motion } from "framer-motion";

const packages = [
  {
    id: 1,
    title: "Bali Escape",
    image:
      "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=600",
    duration: "5 Days / 4 Nights",
    price: "$799",
    description:
      "Enjoy pristine beaches, temples, and unforgettable sunsets.",
  },
  {
    id: 2,
    title: "Paris Getaway",
    image:
      "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=600",
    duration: "6 Days / 5 Nights",
    price: "$1,299",
    description:
      "Discover iconic landmarks, fine dining, and romantic streets.",
  },
  {
    id: 3,
    title: "Dubai Luxury Tour",
    image:
      "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=600",
    duration: "4 Days / 3 Nights",
    price: "$999",
    description:
      "Experience luxury shopping, desert safari, and skyscrapers.",
  },
  {
    id: 4,
    title: "Maldives Paradise",
    image:
      "https://images.unsplash.com/photo-1573843981267-be1999ff37cd?w=600",
    duration: "5 Days / 4 Nights",
    price: "$1,499",
    description:
      "Relax in luxurious overwater villas with crystal-clear waters.",
  },
  {
    id: 5,
    title: "Swiss Alps Adventure",
    image:
      "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=600",
    duration: "7 Days / 6 Nights",
    price: "$1,799",
    description:
      "Explore breathtaking mountain landscapes and snowy adventures.",
  },
  {
    id: 6,
    title: "Goa Beach Holiday",
    image:
      "https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?w=600",
    duration: "3 Days / 2 Nights",
    price: "$499",
    description:
      "Enjoy beaches, water sports, nightlife, and local cuisine.",
  },
];


const Packages = () => {
  return (
    <section className="bg-gradient-to-b from-white to-blue-50 py-24">

      <div className="max-w-7xl mx-auto px-6">


        {/* Heading */}

        <motion.div
          initial={{opacity:0, y:40}}
          whileInView={{opacity:1, y:0}}
          transition={{duration:0.7}}
          viewport={{once:true}}
          className="text-center mb-14"
        >

          <h1 className="
          text-4xl 
          md:text-5xl 
          font-bold 
          text-gray-800
          ">
            Explore Our Travel Packages
          </h1>

          <p className="
          mt-4
          text-gray-500
          text-lg
          ">
            Handpicked experiences crafted for unforgettable journeys.
          </p>

        </motion.div>



        {/* Cards */}

        <div className="
        grid 
        gap-10
        sm:grid-cols-2
        lg:grid-cols-3
        ">


        {
          packages.map((pkg,index)=>(

          <motion.div

          key={pkg.id}

          initial={{
            opacity:0,
            y:50
          }}

          whileInView={{
            opacity:1,
            y:0
          }}

          transition={{
            duration:0.5,
            delay:index*0.1
          }}

          viewport={{
            once:true
          }}

          className="
          group
          bg-white
          rounded-3xl
          overflow-hidden
          shadow-lg
          hover:shadow-2xl
          transition
          duration-500
          "

          >


          {/* Image */}

          <div className="
          relative
          overflow-hidden
          ">

            <img
              src={pkg.image}
              alt={pkg.title}
              className="
              w-full
              h-64
              object-cover
              group-hover:scale-110
              transition
              duration-700
              "
            />


            {/* Price */}

            <div className="
            absolute
            top-5
            right-5
            bg-white/90
            backdrop-blur
            px-4
            py-2
            rounded-full
            font-bold
            text-blue-600
            shadow
            ">
              {pkg.price}
            </div>


          </div>



          {/* Content */}

          <div className="p-6">


            <h2 className="
            text-2xl
            font-bold
            text-gray-800
            ">
              {pkg.title}
            </h2>


            <div className="
            flex
            justify-between
            mt-4
            text-sm
            text-gray-500
            ">

              <span>
                🕒 {pkg.duration}
              </span>

              <span>
                ✈️ Tour Package
              </span>

            </div>


            <p className="
            mt-4
            text-gray-600
            leading-relaxed
            ">
              {pkg.description}
            </p>



            <button
            className="
            mt-6
            w-full
            py-3
            rounded-full
            bg-gradient-to-r
            from-blue-600
            to-cyan-500
            text-white
            font-semibold
            hover:scale-105
            transition
            duration-300
            "
            >

              Book Your Trip

            </button>


          </div>


          </motion.div>

          ))
        }


        </div>

      </div>

    </section>
  );
};

export default Packages;