import React from "react";
import { motion } from "framer-motion";
import { Plane, Wallet, ShieldCheck } from "lucide-react";
import Card from "./Card";

const features = [
  {
    Icon: Plane,
    title: "Best Destinations",
    description:
      "Explore handpicked destinations with exclusive travel packages and luxury experiences.",
    iconColor: "text-blue-700",
  },
  {
    Icon: Wallet,
    title: "Affordable Luxury",
    description:
      "Enjoy premium vacations at unbeatable prices without compromising quality.",
    iconColor: "text-yellow-500",
  },
  {
    Icon: ShieldCheck,
    title: "24/7 Support",
    description:
      "Our travel experts are available anytime to ensure your journey is safe and stress-free.",
    iconColor: "text-green-600",
  },
];

const WhyChooseUs = () => {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 70 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-center text-blue-900">
            Why Choose Aventra?
          </h2>

          <p className="text-center text-gray-500 mt-5 max-w-3xl mx-auto">
            We make every journey luxurious, comfortable and memorable with
            premium services and trusted travel experts.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-8 mt-16">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.6,
                delay: index * 0.2,
              }}
            >
              <Card
                Icon={feature.Icon}
                title={feature.title}
                description={feature.description}
                iconColor={feature.iconColor}
              />
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default WhyChooseUs;