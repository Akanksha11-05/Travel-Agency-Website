import React from "react";
import { motion } from "framer-motion";
import Card from "./Card";

const destinations = [
  {
    name: "Maldives",
    image:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80",
    price: "₹39,999",
  },
  {
    name: "Paris",
    image:
      "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=800&q=80",
    price: "₹74,999",
  },
  {
    name: "Switzerland",
    image:
      "https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&w=800&q=80",
    price: "₹89,999",
  },
];

const PopularDestination = () => {
  return (
    <section className="py-20 bg-gradient-to-b from-slate-50 to-white">
      <div className="max-w-7xl mx-auto px-6">

        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-center text-blue-900">
            Popular Destinations
          </h2>

          <p className="text-center text-gray-500 mt-4 max-w-2xl mx-auto">
            Discover handpicked luxury destinations carefully selected for
            unforgettable experiences.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 mt-16">
          {destinations.map((place, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 70 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                delay: index * 0.2,
                duration: 0.7,
              }}
            >
              <Card
                image={place.image}
                title={place.name}
                price={place.price}
                buttonText="Explore"
              />
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default PopularDestination;