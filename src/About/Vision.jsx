import React from "react";
import AboutCard from "./AboutCard";

const Vision = () => {
  return (
    <section className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6">

        <AboutCard
          badge="OUR VISION"
          title="Building A"
          highlight="Global Travel Brand"
          description1="Our vision is to become a trusted travel partner connecting people with extraordinary destinations worldwide."
          description2="We aim to redefine travel through innovation, comfort, and unforgettable experiences."
          image="https://images.openai.com/static-rsc-4/U7qjk-FNWAprPI-5pG1gSaS42OP98W9LPqUg1fyyT49CZFYagKm1MYKlgOiWoU38iwR_bnXovI5ZD81mPz7HdZuFWYXrC3T6gHOLW0ychFIKDjijUiw8bOo4XEO7F0Pm7L6XSUEIf8FQqdhJxTsGVvlEDca-2HJN-P27yXYdniuF92TEhPHz9KOUOBa2ZNuY?purpose=fullsize"
          reverse={true}
        />

      </div>
    </section>
  );
};

export default Vision;