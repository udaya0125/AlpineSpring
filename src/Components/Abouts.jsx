import React from 'react';
import about from '../Images/about.jpg';
import bg from '../Images/bg.png';
import { Link } from 'react-router-dom';

const Abouts = () => {
  return (
    <>
    <div className="lg:hidden flex py-12 ">
      <section className="max-w-7xl pt-8 mx-auto px-4 sm:px-6">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 items-stretch">

        {/* Left Side - Image with Gold Background Strip */}
       
        

          {/* Image Container */}
            <div className="w-full max-w-xs sm:max-w-md lg:max-w-none mx-auto lg:mx-0">
              <img
                src={about}
                alt="About Hotel"
                className="w-full h-[320px] sm:h-[400px] lg:h-[800px] object-cover "
              />

              {/* Overlay Decoration */}
              
            </div>
       
       

        {/* Right Side - Content with Light Background */}
        <div className="bg-white sm:p-8 flex items-center">
          <div className=" sm:space-y-6 w-full">
            <div className="text-sm sm:text-md uppercase tracking-wider text-[#c3a16e]">
              Luxury Hotel & Resort
            </div>

            <h2 className="text-2xl mt-8 sm:text-3xl lg:text-5xl text-gray-800 font-bold leading-tight">
              LUXURY BEST HOTEL IN POKHARA CITY, NEPAL
            </h2>

            <p className="text-gray-600 text-sm sm:text-md leading-relaxed mt-6">
              Rapidiously myocardinate cross-platform intellectual capital after marketing model. Appropriately create interactive infrastructures after maintainable. Holisticly facilitate stand-alone infrastructures through economically.
            </p>

            <div className="flex  sm:flex-row gap-6 sm:gap-12 pt-4 max-w-7xl mx-auto">
              <div>
                <p className="text-[#c3a16e] text-4xl sm:text-5xl font-light mb-2">6+</p>
                <p className="text-gray-500 text-xs sm:text-sm uppercase tracking-wide">Luxury Rooms</p>
              </div>
              <div>
                <p className="text-[#c3a16e] text-4xl sm:text-5xl font-light mb-2">4.9</p>
                <p className="text-gray-500 text-xs sm:text-sm uppercase tracking-wide">Customer Rating</p>
              </div>
            </div>

            <button className="mt-4 sm:mt-8 px-6 sm:px-8 py-2 sm:py-3 bg-[#c3a16e] text-white uppercase tracking-wider hover:bg-[#b8956a] transition duration-300 text-sm sm:text-base ">
              About More
            </button>
          </div>
        </div>
      </div>
    </section>
    </div>
    <section className="max-w-7xl py-24 mx-auto px-4  lg:flex hidden">
      <div className="grid grid-cols-1 lg:grid-cols-2 py-12 gap-12 items-stretch">

        {/* Left Side - Image with Gold Background Strip */}
        <div className="relative">
        <div className="l">
          <div className="absolute left-2 top-0 w-80 h-[600px] bg-[#c3a16e] z-0"></div>
             <div className="absolute right-2 top-0 w-80 h-[600px] bg-gray-100 z-0"></div>
             </div>
           <div className="absolute ml-6 bottom-[-60px] p-12">
            <div className="">
              <img
                src={about}
                alt="About Hotel"
                className="w-full h-[650px] object-cover relative"
              />
              
              {/* Overlay Decoration */}
              <img
                src={bg}
                alt="Background Decoration"
                className="absolute top-16 right-16 w-12 h-12 object-contain z-10 "
              />
            </div>
          </div>
        
        </div>

        {/* Right Side - Content with Light Background */}
        <div className="bg-white flex items-center justify-start p-8 lg:p-8">
          <div className="space-y-6 ">
            <div className="text-md uppercase tracking-wider text-[#c3a16e] mb-4">
             Alpine Springs Pokhara
            </div>
            
            <h2 className="text-3xl lg:text-5xl  text-gray-800 leading-tight font-bold">
              LUXURY BEST HOTEL IN POKHARA CITY, NEPAL
            </h2>
            
            <p className="text-gray-600 text-md leading-relaxed">
              Rapidiously myocardinate cross-platform intellectual capital after marketing model. Appropriately create interactive infrastructures after maintainable. Holisticly facilitate stand-alone infrastructures through economically.
            </p>

            <div className="flex gap-12 pt-6">
              <div>
                <p className="text-[#c3a16e] text-5xl font-light mb-1">6+</p>
                <p className="text-gray-500 text-md uppercase tracking-wide">Luxury Rooms</p>
              </div>
              <div>
                <p className="text-[#c3a16e] text-5xl font-light mb-1">4.9</p>
                <p className="text-gray-500 text-md uppercase tracking-wide">Customer Rating</p>
              </div>
            </div>

            <Link to="/about" 
            onClick={() => window.scrollTo(0, 0)}
            
            className="mt-12 px-6 py-2 cursor-pointer bg-[#c3a16e] text-white uppercase tracking-wider hover:bg-[#b8956a] transition duration-300">
              About Us
            </Link>
          </div>
        </div>
      </div>
    </section>
    </>
  );
};

export default Abouts;