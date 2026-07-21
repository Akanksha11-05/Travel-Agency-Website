import React from "react";
import FooterData from "./FotterData";
import FooterIcons from "./FooterIcons";
import FooterLinks from "./FooterLinks";
import NewsletterFooter from "./NewsletterFooter";


const Footer = () => {
  return (
    <footer className="
    bg-slate-950
    text-white
    pt-16
    pb-8
    ">


      <div className="
      max-w-7xl
      mx-auto
      px-6
      ">


        <div className="
        grid
        lg:grid-cols-4
        md:grid-cols-2
        gap-10
        ">



          {/* Brand */}

          <div>

            <h2 className="
            text-3xl
            font-bold
            text-cyan-400
            ">
              Aventra
            </h2>


            <p className="
            mt-4
            text-gray-400
            leading-7
            ">
              Explore the world with Aventra.
              We create unforgettable journeys
              and premium travel experiences.
            </p>


            <div className="mt-6">
            <FooterIcons/>
            </div>


          </div>





          {/* Links */}

  <FooterLinks/>





          {/* Newsletter */}

       <NewsletterFooter/>



        </div>





        {/* Bottom */}

        <div className="
        border-t
        border-white/10
        mt-12
        pt-6
        text-center
        text-gray-400
        text-sm
        ">

          © {new Date().getFullYear()} Aventra.
          All Rights Reserved.

        </div>



      </div>


    </footer>
  );
};


export default Footer;