import React from "react";
import { motion } from "framer-motion";
import AboutHero from "../About/AboutHero";
import AboutStory from "../About/AboutStory";
import AboutStats from "../About/AboutStats";
import WhyChooseUs from "../About/WhyChooseUs";
import Mission from "../About/Mission";
import Vision from "../About/Vision";

const About = () => {
  return (
    <div className="bg-gradient-to-b from-white via-slate-50 to-white overflow-hidden">
      
      {/* Hero Section */}
      <AboutHero />

    

 <AboutStory/>

<AboutStats/>

     <WhyChooseUs/>

     <Mission/>

     <Vision/>

    </div>
  );
};

export default About;