import React from "react";
import {
  Search,
  MapPin,
  Calendar,
  Users,
  Plane,
  ShieldCheck,
  Wallet,
} from "lucide-react";
import { motion } from "framer-motion";
import WhyChooseUs from "../Home/WhyChooseUs";
import CTA from "../Home/CTA";
import NewsLetter from "../Home/NewsLetter";
import Stats from "../Home/Stats";
import Searchcard from "../Home/Searchcard";
import SearchCard from "../Home/Searchcard";
import Hero from "../Home/Hero";
import PopularDestination from "../Home/PopularDestination";

const Home = () => {
  return (
    <div className="pt-20 overflow-hidden bg-white">
      <Hero />

      <SearchCard />

      <Stats />

      <PopularDestination />

      <WhyChooseUs />

      <CTA />

      <NewsLetter />
    </div>
  );
};

export default Home;
