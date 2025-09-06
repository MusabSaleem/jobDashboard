import React from "react";
import { FaArrowRight } from "react-icons/fa";
import backgroundImg from '../assets/images/featureBackground.png';

export default function HeroSection() {
  return (
    <section
      className="relative h-screen bg-cover bg-center"
      style={{
        backgroundImage: `url(${backgroundImg})`,
      }}
    >
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black bg-opacity-50 w-full bg-center bg-center" style={{ backgroundImage: `url(${backgroundImg})` }}></div>

      {/* Content */}
      <div className="relative z-10 flex items-center justify-start h-full px-6 md:px-20">
        <div className="max-w-lg text-left">
          <p className="text-sm uppercase tracking-widest text-gray-300 mb-4">
            Khawaja Yanni
          </p>
          <h1 className="text-5xl font-serif font-bold leading-tight text-white mb-6">
            The new era of luxury
          </h1>
          <p className="text-lg text-gray-200 mb-8">
            Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum.
          </p>
          <button className="flex items-center gap-2 bg-yellow-600 hover:bg-yellow-500 text-black font-bold px-6 py-3 rounded-full transition">
            Book reservation now <FaArrowRight />
          </button>
        </div>
      </div>
    </section>
  );
}
