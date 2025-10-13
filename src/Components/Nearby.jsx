import React, { useState, useEffect } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';

// Images
import bg from '../Images/bg.png';
import logo from '../Images/logo.png';
import a1 from '../images/a1.jpg';
import a2 from '../images/a2.jpg';
import a3 from '../images/a3.jpg';
import a4 from '../images/a4.jpg';
import a5 from '../images/a5.jpg';
import a6 from '../images/a6.jpg';

const DestinationSlider = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [slidesToShow, setSlidesToShow] = useState(3); // default for desktop

  // Sample data for destinations
  const destinations = [
    {
      id: 1,
      title: "Sarangkot",
      description: "Sarangkot is a scenic hilltop destination near Pokhara, Nepal, offering breathtaking views of the Annapurna mountain range and the city below.",
      image: a3,
    },
    {
      id: 2,
      title: "Phewa Lake",
      description: "Phewa Lake is a popular hill station known for its stunning sunrise views over the Himalayas and traditional Nepalese village atmosphere.",
      image: a1,
    },
    {
      id: 3,
      title: "Pumdikot",
      description: "Pumdikot is a preserved medieval town offering spectacular mountain views and rich cultural heritage with traditional Newari architecture.",
      image: a2,
    },
    {
      id: 4,
      title: "Bungee Jump",
      description: "Bungee Jump is a historic town with the famous Gorkha Durbar and serves as the ancestral home of Nepal's royal family.",
      image: a4,
    },
    {
      id: 5,
      title: "Bengas Lake",
      description: "Bungee Jump is a historic town with the famous Gorkha Durbar and serves as the ancestral home of Nepal's royal family.",
      image: a5,
    },
    {
      id: 5,
      title: "Davis fall",
      description: "Davis fall is a historic town with the famous Gorkha Durbar and serves as the ancestral home of Nepal's royal family.",
      image: a6,
    }
  ];

  // Handle responsive slides
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 640) {
        setSlidesToShow(1); // Mobile
      } else if (window.innerWidth < 1024) {
        setSlidesToShow(2); // Tablet
      } else {
        setSlidesToShow(4); // Desktop
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const maxIndex = Math.max(0, destinations.length - slidesToShow);

  const nextSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex >= maxIndex ? 0 : prevIndex + 1));
  };

  const prevSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex <= 0 ? maxIndex : prevIndex - 1));
  };

  // Auto-play functionality
  useEffect(() => {
    const interval = setInterval(() => {
      nextSlide();
    }, 5000);

    return () => clearInterval(interval);
  }, [currentIndex, maxIndex]);

  return (
    <div className="relative  w-full bg-cover bg-center bg-no-repeat ">
      {/* Background Image */}
      <div className="absolute inset-0 bg-[#c19a6b]/20">
        <img
          src={bg}
          alt="Background"
          className="absolute left-[33%] top-12 lg:w-[500px] lg:h-[500px] object-cover opacity-20 brightness-50 lg:flex hidden"
        />
      </div>

      {/* Overlay */}
      <div className="absolute inset-0 bg-white/80"></div>

      {/* Content */}
      <div className="relative z-10 px-4 lg:py-24 py-12 max-w-7xl mx-auto">
        {/* Logo Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center mb-4">
            <div className="flex-1 h-px bg-gray-400 max-w-32"></div>
            <div className="mx-8">
              <img
                src={logo}
                alt="Hotel Logo"
                className="w-16 h-16 object-cover rounded-full border-2 border-gray-300 bg-[#c19a6b]"
              />
            </div>
            <div className="flex-1 h-px bg-gray-400 max-w-32"></div>
          </div>
        </div>

        {/* Title & Description */}
        <div className="max-w-5xl mx-auto text-center mb-16">
          <h2 className="text-black uppercase font-medium text-3xl mb-4"  style={{fontFamily:"coromant garamond, sans-serif"}}>Nearby Attraction</h2>
          <p className="text-gray-500">
            Nearby attractions provide diverse experiences, from parks and nature reserves for relaxation, to historic sites and museums offering cultural insights.
          </p>
        </div>

        {/* Slider Wrapper */}
        <div className="relative overflow-hidden ">
          {/* Slider Container */}
          <div
            className="flex transition-transform duration-500 ease-in-out"
            style={{ transform: `translateX(-${(100 / slidesToShow) * currentIndex}%)` }}
          >
            {destinations.map((destination) => (
              <div
                key={destination.id}
                className="flex-shrink-0 px-3"
                style={{ width: `${100 / slidesToShow}%` }}
              >
                <div className="overflow-hidden  ">
                  {/* Image */}
                  <div className="relative  overflow-hidden md:h-84">
                    <img
                      src={destination.image}
                      alt={destination.title}
                      className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                    />
                  </div>

                  {/* Content */}
                  <div className="p-5">
                    <h2 className="text-xl font-bold text-[#976e3c] mb-2 capitalize">
                      {destination.title}
                    </h2>
                    {/* <p className="text-gray-600 text-sm line-clamp-3 ">
                      {destination.description}
                    </p> */}
                    {/* Button */}
                    {/* <button className="group flex items-center gap-2 border border-gray-200 hover:border-[#976e3c] px-4 py-2.5 rounded-lg hover:bg-gray-50 transition-all duration-200">
                      <span className="text-sm font-semibold text-gray-800 group-hover:text-[#976e3c] transition-colors duration-200">
                        EXPLORE MORE
                      </span>
                      <ArrowRight size={16} className="text-gray-600 group-hover:text-[#976e3c] group-hover:translate-x-1 transition-all duration-200" />
                    </button> */}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Navigation Arrows */}
          <button
            onClick={prevSlide}
            className="lg:block hidden cursor-pointer absolute top-1/2 left-4 transform -translate-y-1/2 bg-white p-2 rounded-full shadow-md hover:bg-gray-100 z-20"
          >
            <ChevronLeft size={24} />
          </button>
          <button
            onClick={nextSlide}
            className="lg:block hidden cursor-pointer absolute top-1/2 right-4 transform -translate-y-1/2 bg-white p-2 rounded-full shadow-md hover:bg-gray-100 z-20"
          >
            <ChevronRight size={24} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default DestinationSlider;