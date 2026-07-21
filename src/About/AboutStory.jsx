import React from "react";
import AboutCard from "./AboutCard";

const AboutStory = () => {
  return (
    <section className="py-24 bg-gradient-to-b from-white via-slate-50 to-white">
      <div className="max-w-7xl mx-auto px-6">

        <AboutCard
          badge="ABOUT OUR STORY"
          title="Your Journey,"
          highlight="Our Passion"
          description1="At Aventra, we believe travel is more than reaching a destination—it's about creating unforgettable memories, discovering new cultures, and experiencing the world in the most meaningful way."
          description2="Whether you're dreaming of relaxing beaches, mountain adventures, luxury escapes, or family vacations, we design personalized travel experiences that perfectly match your lifestyle and budget."
          buttonText="Discover More"
          image="https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=900&q=80"
        />

      </div>
    </section>
  );
};

export default AboutStory;