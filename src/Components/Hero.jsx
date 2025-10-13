import React, { useState, useEffect } from 'react'
import hero1 from '../Images/hero1.jpg'
import hero2 from '../Images/hero2.jpg'
import { Star } from 'lucide-react'
import { Link } from 'react-router-dom'

const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [vh, setVh] = useState(window.innerHeight)

  // Array of hero images
  const heroImages = [hero1, hero2]

  // Update height on resize
  useEffect(() => {
    const handleResize = () => setVh(window.innerHeight)
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  // Auto-slide functionality
  useEffect(() => {
    const slideInterval = setInterval(() => {
      setCurrentSlide(prev => (prev + 1) % heroImages.length)
    }, 5000)

    return () => clearInterval(slideInterval)
  }, [heroImages.length])

  // Navigation functions
  const prevSlide = () => {
    setCurrentSlide(prev => (prev === 0 ? heroImages.length - 1 : prev - 1))
  }

  const nextSlide = () => {
    setCurrentSlide(prev => (prev + 1) % heroImages.length)
  }

  const goToSlide = (index) => {
    setCurrentSlide(index)
  }

  return (
    <div className="relative w-full overflow-hidden">
      {/* Hero Slider */}
      <div
        className="relative w-full"
        style={{ height: `${vh}px` }}
      >
        {/* Slider Container */}
        <div
          className="flex transition-transform duration-700 ease-in-out h-full"
          style={{ transform: `translateX(-${currentSlide * 100}%)` }}
        >
          {heroImages.map((image, index) => (
            <div
              key={index}
              className="min-w-full h-full bg-cover bg-center bg-no-repeat relative"
              style={{ backgroundImage: `url(${image})` }}
            >
              {/* Overlay */}
              <div className="absolute inset-0 bg-black/50"></div>

              {/* Content */}
              <div className="absolute inset-0 flex items-center justify-center text-center px-4 md:px-6 text-white z-10">
                <div className="max-w-4xl w-full">
                  <div className="flex justify-center space-x-1 mb-4 text-[#c19d68]">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={20} fill="currentColor" strokeWidth={1} />
                    ))}
                  </div>
                  <h1 className="text-xl md:text-2xl mb-4 md:mb-6">
                    Alpine Springs Pokhara
                  </h1>
                  <p className="text-4xl sm:text-5xl md:text-7xl mb-6 md:mb-8 opacity-90 uppercase leading-tight">
                    Best Luxury hotel in Pokhara
                  </p>
                  <Link to="/about" onClick={() => window.scrollTo(0, 0)} className="bg-[#c19d68] cursor-pointer hover:bg-white hover:text-[#c19d68] text-white px-6 py-3 text-lg sm:text-xl font-semibold  transition-all duration-300 transform hover:scale-105 shadow-lg">
                    Explore Now
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Left Arrow */}
        <button
          onClick={prevSlide}
          className="absolute cursor-pointer lg:block hidden left-4 bottom-1/2 transform translate-y-1/2 bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white p-3 transition-all duration-300 hover:scale-110 focus:outline-none focus:ring-2 focus:ring-white/50 z-20 rounded-full"
          aria-label="Previous slide"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
          </svg>
        </button>

        {/* Right Arrow */}
        <button
          onClick={nextSlide}
          className="absolute lg:block hidden cursor-pointer right-4 bottom-1/2 transform translate-y-1/2 bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white p-3 transition-all duration-300 hover:scale-110 focus:outline-none focus:ring-2 focus:ring-white/50 z-20 rounded-full"
          aria-label="Next slide"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
          </svg>
        </button>

        {/* Dots Indicator */}
        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2 z-20">
          {heroImages.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                currentSlide === index ? 'bg-white scale-125' : 'bg-white/50 hover:bg-white/75'
              }`}
              aria-label={`Go to slide ${index + 1}`}
            ></button>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Hero