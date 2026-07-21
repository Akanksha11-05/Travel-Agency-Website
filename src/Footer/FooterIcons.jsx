import React from "react";
import {
  FaInstagram,
  FaFacebookF,
  FaLinkedinIn,
  FaTwitter,
} from "react-icons/fa";


const FooterIcons = () => {

  const icons = [
    {
      icon: <FaInstagram />,
      name: "Instagram",
    },
    {
      icon: <FaFacebookF />,
      name: "Facebook",
    },
    {
      icon: <FaLinkedinIn />,
      name: "LinkedIn",
    },
    {
      icon: <FaTwitter />,
      name: "Twitter",
    },
  ];


  return (
    <div>

      <h3 className="
      text-white
      text-lg
      font-semibold
      mb-5
      ">
        Follow Us
      </h3>


      <div className="flex gap-4">

        {
          icons.map((item, index) => (

            <div
              key={index}
              title={item.name}
              className="
              h-11
              w-11
              rounded-full
              bg-white/10
              flex
              items-center
              justify-center
              text-white
              text-lg
              hover:bg-cyan-500
              hover:scale-110
              transition
              duration-300
              cursor-pointer
              "
            >
              {item.icon}
            </div>

          ))
        }

      </div>


    </div>
  );
};

export default FooterIcons;