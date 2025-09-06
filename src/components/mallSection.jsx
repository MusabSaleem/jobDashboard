import React from 'react';
import mallImage from '../assets/images/videoGrove.png';
import map from '../assets/images/map.png';
import littleKrazy from '../assets/images/little-Krazy.png';
import hawanim from '../assets/images/hawanCity.png';
import picnicMarket from '../assets/images/picnicMarket.png';
import lucawa from '../assets/images/lawcaw.png';
import resturent from '../assets/images/resturent.png';
import experience from '../assets/images/experience.png';
import events from '../assets/images/events.png';
import { motion } from 'framer-motion';
import RestaurantsSection from './RestaurantsSection';
import { FaArrowRight } from 'react-icons/fa';

const MallSection = () => {
  return (
    <div>
      {/* 🏬 Mall Section */}
      <section className="bg-[#2a350f] text-white py-16 px-4 text-center">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold mb-4">Mall Of: Endless Possibilities</h2>
          <p className="text-sm md:text-base mb-10">
            Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the 
            industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type 
            and scrambled it to make a type specimen book.
          </p>

          <div className="relative max-w-3xl mx-auto">
            <img
              src={mallImage}
              alt="Mall Video Preview"
              className="w-full rounded-md"
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="bg-white p-4 rounded-full shadow-lg">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-8 w-8 text-black"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M8 5v14l11-7z" />
                </svg>
              </div>
            </div>
          </div>
        </div>

              {/* Ticket Section */}
        <div className="max-w-4xl mx-auto mt-5">
           <div className="bg-[#2c3e02] hover:bg-[#415c02] rounded-2xl p-6 mb-10 flex justify-between items-center">
            <div>
              <p className="text-xl tracking-widest mb-2">25 SR/GUEST</p>
              <h3 className="text-2xl font-semibold">Get your General Access Ticket</h3>
              <p className="text-xl mt-2 text-gray-300">
                Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum 
                has been the industry&apos;s standard dummy text e
              </p>
            </div>
            <div>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6 text-white"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </div>
          </div>
          <div className="flex flex-col justify-center items-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Book General Access ticket and enjoy the attractions for free
          </h2>
          {/* <button className="bg-gradient-to-r from-[#d7b97f] to-[#caa86c] text-black font-semibold px-6 py-3 rounded-2xl shadow-md">
            Book General Access Ticket →
          </button> */}

          <button className="flex justify-center items-center gap-2 bg-[#d7b97f] hover:bg-yellow-500  text-black font-bold px-6 py-3 rounded-full transition">
            Book General Access Ticket <FaArrowRight />
          </button>
        </div>
        </div>

        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-10"></h2>

          <div className="flex space-x-6 overflow-x-auto snap-x snap-mandatory scrollbar-hide">
            {[
              { img: littleKrazy, title: "Little Krazy" },
              { img: hawanim, title: "Hawanim Groves City" },
              { img: picnicMarket, title: "Picnic Market" },
              { img: lucawa, title: "Lucawa" }
            ].map((item, index) => (
              <motion.div
                key={index}
                className="min-w-[250px] max-w-[300px] flex-shrink-0 snap-center"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: "spring", stiffness: 200, damping: 15 }}
              >
                <div className="bg-[#2a350f] rounded-2xl shadow-lg overflow-hidden">
                  <img src={item.img} alt={item.title} className="w-full h-64 object-cover" />
                  <div className="p-4 text-center">
                    <h3 className="text-lg font-semibold">{item.title}</h3>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>


        <div>
          <RestaurantsSection />
        </div>

<div className="max-w-[1200px] mx-auto flex flex-col md:flex-row justify-between items-center mt-5">
          <div className="flex flex-col justify-center items-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Curate your experience as you like
          </h2>
          <button className="flex justify-center items-center gap-2 bg-[#d7b97f] hover:bg-yellow-500  text-black font-bold px-6 py-3 rounded-full transition">
            Book Ticket <FaArrowRight />
          </button>
          </div>
<div className="ml-3 mr-3 w-full md:w-4/5 flex md:flex-row flex-col items-center justify-center mt-[10px] md:mt-0 space-y-3 md:space-y-0 md:space-x-6 snap-mandatory scrollbar-hide">
     {[
              { img: resturent, title: "Resturent" },
              { img: experience, title: "Experience" },
              { img: events, title: "Events" },
            ].map((item, index) => (
              <motion.div
                key={index}
                className="min-w-[250px] max-w-[300px] flex-shrink-0 snap-center"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: "spring", stiffness: 200, damping: 15 }}
              >
                <div className="bg-[#2a350f] rounded-2xl shadow-lg overflow-hidden">
                  <img src={item.img} alt={item.title} className="w-full h-64 object-cover" />
                  <div className="p-4 text-center">
                    <h3 className="text-lg font-semibold">{item.title}</h3>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>



        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center mt-5">

     <div className="ml-3 mr-3 w-full  flex space-x-6 overflow-x-auto snap-x snap-mandatory scrollbar-hide">
               <div className="relative max-w-3xl mx-auto">
            <img
              src={map}
              alt="Mall Video Preview"
              className="w-full rounded-md"
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="bg-white p-4 rounded-full shadow-lg">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-8 w-8 text-black"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M8 5v14l11-7z" />
                </svg>
              </div>
            </div>
          </div>
          </div>
          <div className="flex flex-col justify-center items-center">
            <p className=""> 
              Experience the Groves
            </p>
          <h2 className="text-1xl md:text-4xl font-bold mb-6">
            Book General Access ticket and enjoy the attractions for free
          </h2>

            <p className="mt-3 mb-3"> 
             Our Intractive map will show you the way to the shops and restrurent that you want to see.
            </p>

          <button className="flex justify-center items-center gap-2 bg-[#d7b97f] hover:bg-yellow-500  text-black font-bold px-6 py-3 rounded-full transition">
            Open the map <FaArrowRight />
          </button>
        </div>
    
        </div>
        

      </section>
    </div>
  );
};

export default MallSection;
