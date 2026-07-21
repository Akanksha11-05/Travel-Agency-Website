import React from "react";

const Card = ({
  image,
  Icon,
  iconColor = "text-blue-700",
  title,
  description,
  price,
  buttonText,
}) => {
  return (
    <div className="group bg-white rounded-3xl overflow-hidden shadow-xl hover:-translate-y-4 hover:shadow-[0_20px_60px_rgba(59,130,246,0.25)] transition-all duration-500">

      {/* Image (Destination Card) */}
      {image && (
        <div className="overflow-hidden">
          <img
            src={image}
            alt={title}
            className="w-full h-72 object-cover group-hover:scale-110 transition duration-700"
          />
        </div>
      )}

      <div className="p-8 text-center">

        {/* Icon (Why Choose Us Card) */}
        {Icon && (
          <div className="mb-6">
            <Icon
              size={60}
              className={`mx-auto ${iconColor} group-hover:scale-110 transition duration-300`}
            />
          </div>
        )}

        {/* Title */}
        <h3 className="text-2xl font-bold text-gray-900">
          {title}
        </h3>

        {/* Description */}
        {description && (
          <p className="text-gray-500 mt-4 leading-7">
            {description}
          </p>
        )}

        {/* Price */}
        {price && (
          <div className="mt-5">
            <p className="text-gray-500">Starting From</p>

            <h4 className="text-3xl font-bold text-blue-900 mt-2">
              {price}
            </h4>
          </div>
        )}

        {/* Button */}
        {buttonText && (
          <button className="mt-6 bg-blue-900 text-white px-6 py-3 rounded-full hover:bg-blue-700 transition duration-300">
            {buttonText}
          </button>
        )}
      </div>

    </div>
  );
};

export default Card;