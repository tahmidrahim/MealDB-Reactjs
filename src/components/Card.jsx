import React from "react";

const Card = ({ meal }) => {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden">
      <img src={meal?.strCategoryThumb} alt="meal images" />
      <div className="p-4">
        <h2 className="font-bold">{meal.strCategory}</h2>
      </div>
      <div>
        <p className="text-gray-500">
          {meal.strCategoryDescription.slice(0, 75)}...
        </p>
        <a href="#" className="block mt-4 text-blue-500 hover:underline">
          See more
        </a>
      </div>
    </div>
  );
};

export default Card;
