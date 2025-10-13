import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import logo from '../Images/logo.png';

const Navbar = () => {
  const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Handle scroll for navbar background
  useEffect(() => {
    const handleScroll = () => {
      const offset = window.scrollY;
      if (offset > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
    };
  }, [isMobileMenuOpen]);

  // Close mobile menu and scroll to top
  const handleLinkClick = () => {
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleMenu = () => {
    setMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMenu = () => {
    setMobileMenuOpen(false);
  };

  // Optional: Close menu on Escape key
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape' && isMobileMenuOpen) {
        closeMenu();
      }
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isMobileMenuOpen]);

  return (
    <>
      {/* Main Navbar */}
      <nav
        className={`text-white fixed w-full z-50 transition-all duration-300 ${
          scrolled ? 'bg-black/80 backdrop-blur-md' : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6">
          {/* Desktop Layout */}
          <div className="hidden lg:grid grid-cols-3 items-center gap-6 py-3">
            {/* Logo - Left */}
            <div className="flex justify-start">
              <Link to="/" onClick={handleLinkClick}>
                <img
                  src={logo}
                  alt="Hotel Logo"
                  className="h-16 w-auto object-contain hover:scale-105 transition-transform duration-300 cursor-pointer"
                />
              </Link>
            </div>

            {/* Navigation Menu - Center */}
            <div className="flex justify-center">
              <ul className="flex items-center space-x-8 text-lg font-medium">
                <li>
                  <Link
                    to="/"
                    onClick={handleLinkClick}
                    className="hover:text-[#c19d68] transition-colors duration-300"
                  >
                    Home
                  </Link>
                </li>
                <li>
                  <Link
                    to="/about"
                    onClick={handleLinkClick}
                    className="hover:text-[#c19d68] transition-colors duration-300"
                  >
                    About
                  </Link>
                </li>
                <li>
                  <Link
                    to="/rooms"
                    onClick={handleLinkClick}
                    className="hover:text-[#c19d68] transition-colors duration-300"
                  >
                    Rooms
                  </Link>
                </li>
                <li>
                  <Link
                    to="/gallery"
                    onClick={handleLinkClick}
                    className="hover:text-[#c19d68] transition-colors duration-300"
                  >
                    Gallery
                  </Link>
                </li>
                <li>
                  <Link
                    to="/contact"
                    onClick={handleLinkClick}
                    className="hover:text-[#c19d68] transition-colors duration-300"
                  >
                    Contact
                  </Link>
                </li>
              </ul>
            </div>

            {/* Booking Button - Right */}
            <div className="flex justify-end">
              <Link
                to="/booking"
                onClick={handleLinkClick}
                className="border-2 uppercase border-white text-white hover:bg-[#c19d68] hover:border-[#c19d68] px-8 py-2 transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-[#c19d68] focus:ring-opacity-50"
              >
                Book Now
              </Link>
            </div>
          </div>

          {/* Mobile Layout - Only Logo and Hamburger */}
          <div className="lg:hidden flex justify-between items-center py-3">
            {/* Logo */}
            <div>
              <Link to="/" onClick={handleLinkClick}>
                <img
                  src={logo}
                  alt="Hotel Logo"
                  className="h-12 w-auto object-contain cursor-pointer"
                />
              </Link>
            </div>

            {/* Hamburger Menu Button */}
            <button
              onClick={toggleMenu}
              className="text-white focus:outline-none p-2"
              aria-expanded={isMobileMenuOpen}
              aria-label="Toggle mobile menu"
              aria-controls="mobile-menu"
            >
              <svg
                className="w-8 h-8"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                {isMobileMenuOpen ? (
                  // Close Icon
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  // Hamburger Icon
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Offcanvas Menu */}
      <div
        id="mobile-menu"
        role="navigation"
        className={`fixed inset-0 bg-black/95 backdrop-blur-sm z-50 transform transition-transform duration-300 ease-in-out lg:hidden ${
          isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex flex-col justify-center items-center h-full space-y-8">
          {/* Close Button */}
          <button
            onClick={toggleMenu}
            className="absolute top-6 right-6 text-white hover:text-[#c19d68] transition-colors p-2"
            aria-label="Close menu"
          >
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>

          {/* Mobile Menu Items */}
          <div className="text-center space-y-8">
            <ul className="text-white text-2xl space-y-6 font-medium">
              <li>
                <Link
                  to="/"
                  onClick={handleLinkClick}
                  className="block py-3 hover:text-[#c19d68] transition-colors duration-300"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  to="/about"
                  onClick={handleLinkClick}
                  className="block py-3 hover:text-[#c19d68] transition-colors duration-300"
                >
                  About
                </Link>
              </li>
              <li>
                <Link
                  to="/rooms"
                  onClick={handleLinkClick}
                  className="block py-3 hover:text-[#c19d68] transition-colors duration-300"
                >
                  Rooms
                </Link>
              </li>
              <li>
                <Link
                  to="/gallery"
                  onClick={handleLinkClick}
                  className="block py-3 hover:text-[#c19d68] transition-colors duration-300"
                >
                  Gallery
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  onClick={handleLinkClick}
                  className="block py-3 hover:text-[#c19d68] transition-colors duration-300"
                >
                  Contact
                </Link>
              </li>
            </ul>

            {/* Mobile Booking Button */}
            <div className="pt-4">
              <Link
                to="/booking"
                onClick={handleLinkClick}
                className="inline-block bg-[#c19d68] hover:bg-[#a08756] text-white px-10 py-4 font-semibold text-xl transition-all duration-300 transform hover:scale-105 shadow-lg"
              >
                Book Now
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Backdrop - Click outside to close */}
      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 bg-transparent z-40 lg:hidden"
          onClick={closeMenu}
          aria-hidden="true"
        />
      )}
    </>
  );
};

export default Navbar;