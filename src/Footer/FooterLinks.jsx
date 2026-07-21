import React from "react";
import FooterData from "./FooterData";

const FooterLinks = () => {
  return (
    <div className="grid grid-cols-2 gap-8">

      {/* Quick Links */}
      <div>
        <h3 className="
        text-white
        text-lg
        font-semibold
        mb-5
        ">
          Quick Links
        </h3>

        <ul className="space-y-3">

          {
            FooterData.quickLinks.map((item, index) => (
              <li
                key={index}
                className="
                text-gray-400
                hover:text-cyan-400
                cursor-pointer
                transition
                duration-300
                "
              >
                {item}
              </li>
            ))
          }

        </ul>
      </div>



      {/* Destinations */}

      <div>

        <h3 className="
        text-white
        text-lg
        font-semibold
        mb-5
        ">
          Popular Destinations
        </h3>


        <ul className="space-y-3">

          {
            FooterData.destinations.map((item, index) => (
              <li
                key={index}
                className="
                text-gray-400
                hover:text-cyan-400
                cursor-pointer
                transition
                duration-300
                "
              >
                {item}
              </li>
            ))
          }

        </ul>

      </div>


    </div>
  );
};

export default FooterLinks;