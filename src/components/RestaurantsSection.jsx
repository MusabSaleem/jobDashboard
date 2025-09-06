import React from "react";
import { motion } from "framer-motion";

// 🖼️ Replace with your images
import Vida from "../assets/images/vida.png";
import Zama from "../assets/images/zama.png";
import Khawaja from "../assets/images/Khawaja.png";
import Yamagala from "../assets/images/Yamagala.png";


const RestaurantsSection = () => {
  const restaurants = [
    {
      img: Vida,
      title: "Vida Vera",
      price: "100 SR PER GUEST",
    },
    {
      img: Zama,
      title: "Zama Zulu",
      price: "100 SR PER GUEST",
    },
        {
      img: Khawaja,
      title: "Khawaja",
      price: "100 SR PER GUEST",
    },
        {
      img: Yamagala,
      title: "Yamagala",
      price: "100 SR PER GUEST",
    },
  ];

  return (
    <div>
                <div className="max-w-4xl mx-auto mt-5 ">
          <h2 className="text-4xl font-bold mb-4">Experience the Finest Cuisine</h2>
          <p className="text-sm md:text-base mb-10">
            Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the 
            industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type 
            and scrambled it to make a type specimen book.
          </p>


        <div className="grid md:grid-cols-2 gap-8">
          {restaurants.map((item, index) => (
            <motion.div
              key={index}
              className="bg-[#2a350f] rounded-2xl overflow-hidden shadow-lg flex flex-col"
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 200, damping: 15 }}
            >
              {/* Image */}
              <img
                src={item.img}
                alt={item.title}
                className="w-full h-64 object-cover"
              />

              {/* Content */}
              <div className="flex justify-between items-center p-4">
                <div>
                  <h3 className="text-lg font-semibold">{item.title}</h3>
                  <span className="mt-2 inline-block text-xs bg-[#caa86c] text-black font-semibold px-3 py-1 rounded-full">
                    {item.price}
                  </span>
                </div>

                {/* Arrow */}
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6 text-white"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default RestaurantsSection;
