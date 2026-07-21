import React from "react";

const Stats = () => {
  return (
    <section className="py-20">
      <div className="max-w-6xl mx-auto grid md:grid-cols-4 gap-8 text-center px-6">

        <div>
          <h2 className="text-5xl font-bold text-blue-900">150+</h2>
          <p className="mt-2 text-gray-500">Destinations</p>
        </div>

        <div>
          <h2 className="text-5xl font-bold text-blue-900">20K+</h2>
          <p className="mt-2 text-gray-500">Happy Travelers</p>
        </div>

        <div>
          <h2 className="text-5xl font-bold text-blue-900">10+</h2>
          <p className="mt-2 text-gray-500">Years Experience</p>
        </div>

        <div>
          <h2 className="text-5xl font-bold text-blue-900">4.9★</h2>
          <p className="mt-2 text-gray-500">Customer Rating</p>
        </div>

      </div>
    </section>
  );
};

export default Stats;