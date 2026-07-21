import React from "react";

const NewsletterFooter = () => {
  return (
    <div>

      <h3 className="
      text-white
      text-lg
      font-semibold
      mb-4
      ">
        Stay Updated
      </h3>


      <p className="
      text-gray-400
      text-sm
      mb-5
      ">
        Get travel updates, offers and exciting destinations.
      </p>


      <div className="
      flex
      bg-white
      rounded-full
      overflow-hidden
      p-1
      ">

        <input
          type="email"
          placeholder="Enter your email"
          className="
          flex-1
          px-4
          py-3
          text-sm
          text-gray-700
          outline-none
          "
        />


        <button
          className="
          px-5
          rounded-full
          bg-cyan-500
          text-white
          font-medium
          hover:bg-cyan-600
          transition
          "
        >
          Subscribe
        </button>


      </div>

    </div>
  );
};

export default NewsletterFooter;