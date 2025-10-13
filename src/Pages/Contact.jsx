import React from 'react';
import { Helmet } from 'react-helmet'; // For SEO
import bg2 from '../Images/bg2.jpg';
import { MailIcon, MapPin, PhoneCall, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';

const Contact = () => {
 
  return (
    <>
      {/* SEO Meta Tags */}
    <Helmet>
  {/* ---- Basic Meta Tags ---- */}
  <title>Contact Us | Alpine Springs - Luxury Hotel in Pokhara, Nepal</title>
  <meta
    name="description"
    content="Get in touch with Alpine Springs, a premier luxury hotel in Pokhara. Reach us via phone, email, or visit our Lakeside location. We're available 24/7."
  />
  <meta
    name="keywords"
    content="contact Alpine Springs, hotel in Pokhara, luxury hotel Nepal, info@alpinespringspkr.com, +977 9841739700, book hotel Pokhara"
  />
  <meta name="author" content="Alpine Springs" />
  <meta name="robots" content="index, follow" />

  {/* ---- Open Graph (Social Media) ---- */}
  <meta property="og:type" content="website" />
  <meta property="og:url" content="https://alpinespringspkr.com/contact" />
  <meta property="og:title" content="Contact Us | Alpine Springs" />
  <meta
    property="og:description"
    content="Have questions? Contact Alpine Springs, a top-rated luxury hotel in Pokhara. Call, email, or visit us in Lakeside. We're here for you 24/7."
  />
  <meta property="og:image" content="https://alpinespringspkr.com/Images/bg2.jpg" />
  <meta property="og:image:alt" content="Contact Alpine Springs Luxury Hotel in Pokhara" />
  <meta property="og:site_name" content="Alpine Springs" />
  <meta property="og:locale" content="en_US" />

  {/* ---- Twitter Card ---- */}
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:site" content="@AlpineSpringsPKR" />
  <meta name="twitter:title" content="Contact Us | Alpine Springs" />
  <meta
    name="twitter:description"
    content="Reach out to us for bookings, inquiries, or feedback. We respond quickly and warmly."
  />
  <meta name="twitter:image" content="https://alpinespringspkr.com/Images/bg2.jpg" />
  <meta name="twitter:image:alt" content="Contact Alpine Springs Luxury Hotel in Pokhara" />

  {/* ---- Canonical URL ---- */}
  <link rel="canonical" href="https://alpinespringspkr.com/contact" />

  {/* ---- Structured Data: Hotel (Local Business) ---- */}
  <script type="application/ld+json">
    {JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'Hotel',
      'name': 'Alpine Springs',
      'description':
        'A luxury hotel located in the heart of Lakeside, Pokhara, offering world-class hospitality, serene views, and premium amenities.',
      'url': 'https://alpinespringspkr.com',
      'logo': 'https://alpinespringspkr.com/image.png',
      'image': 'https://alpinespringspkr.com/Images/bg2.jpg',
      'priceRange': '$$$',
      'address': {
        '@type': 'PostalAddress',
        'streetAddress': 'Lakeside, Street 15',
        'addressLocality': 'Pokhara',
        'postalCode': '33700',
        'addressCountry': 'NP',
      },
      'telephone': '+977-9841739700',
      'email': 'info@alpinespringspkr.com',
      'openingHours': 'Mo,Tu,We,Th,Fr,Sa,Su 00:00-23:59',
      'contactPoint': {
        '@type': 'ContactPoint',
        'contactType': 'Customer Service',
        'telephone': '+977-9841739700',
        'email': 'info@alpinespringspkr.com',
      },
      'sameAs': [
        'https://facebook.com/alpinespringspkr',
        'https://instagram.com/alpinespringspkr',
        'https://twitter.com/alpinespringspkr',
        'https://tripadvisor.com/AlpineSpringsPKR',
      ],
      'geo': {
        '@type': 'GeoCoordinates',
        'latitude': 28.2109107,
        'longitude': 83.9557515,
      },
      'hasMap': 'https://www.google.com/maps/place/Pokhara+Alpine+%26+Springs',
    })}
  </script>
</Helmet>
      {/* Hero Section with Parallax Effect */}
      <div
        className="relative bg-cover bg-center bg-no-repeat w-full h-[50vh] md:h-[70vh] flex items-center justify-center bg-fixed"
        style={{ backgroundImage: `url(${bg2})` }}
      >
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-gray-900/80 to-gray-900/50"></div>

        {/* Text with Animation */}
        <div className="relative z-10 text-center px-4 animate-fadeIn">
          <h2 className="uppercase text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-wider mb-4">
            Contact Us
          </h2>
          <div className="w-20 h-1 bg-[#c19a6b] mx-auto mb-6"></div>
          <p className="text-[#c19a6b] mt-4 text-md uppercase">
            <Link to="/" className="uppercase text-white">
              Home
            </Link>{' '}
            / Contact
          </p>
        </div>
      </div>

      {/* Contact Content Section */}
      <div className="max-w-7xl mx-auto bg-[#f8f6f3] py-12 md:px-16 px-4 md:py-24 grid grid-cols-1 md:grid-cols-2 gap-12 relative">
        {/* Left Column - Contact Info */}
        <div className="space-y-8">
          <div>
            <span className="text-[#c19a6b] uppercase mb-8 text-sm tracking-wider font-medium">Contact Us</span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl uppercase font-bold text-gray-800 tracking-tight mt-4">
              Get in Touch
            </h2>
            <div className="w-16 h-px bg-[#c19a6b] mt-4"></div>
          </div>

          <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
            Have a question, collaboration idea, or just want to say hello? We'd love to hear from you!
            Whether you're looking to get in touch for business inquiries, partnership opportunities,
            or general feedback, feel free to reach out using the contact details below.
          </p>

          {/* Contact Items */}
          <div className="space-y-6">
            <div className="flex items-start gap-4 group">
              <div className="bg-white p-3 group-hover:bg-[#c19a6b] transition duration-300">
                <PhoneCall size={24} className="text-[#cda068] group-hover:text-white" />
              </div>
              <div>
                <p className="text-gray-500 text-xs sm:text-sm uppercase tracking-wider">Call Us Now</p>
                <h3 className="text-lg sm:text-xl text-gray-800 font-medium hover:text-[#c19a6b] transition duration-300">
                  <a href="tel:+9779841739700">+977 9841739700</a>
                </h3>
              </div>
            </div>

            <div className="flex items-start gap-4 group">
              <div className="bg-white p-3 group-hover:bg-[#c19a6b] transition duration-300">
                <MailIcon size={24} className="text-[#cda068] group-hover:text-white" />
              </div>
              <div>
                <p className="text-gray-500 text-xs sm:text-sm uppercase tracking-wider">Email Us</p>
                <h3 className="text-lg sm:text-xl text-gray-800 font-medium hover:text-[#c19a6b] transition duration-300">
                  <a href="mailto:info@alpinespringspkr.com">info@alpinespringspkr.com</a>
                </h3>
              </div>
            </div>

            <div className="flex items-start gap-4 group">
              <div className="bg-white p-3 group-hover:bg-[#c19a6b] transition duration-300">
                <MapPin size={24} className="text-[#cda068] group-hover:text-white" />
              </div>
              <div>
                <p className="text-gray-500 text-xs sm:text-sm uppercase tracking-wider">Our Location</p>
                <h3 className="text-lg sm:text-xl text-gray-800 font-medium">Street 15, Pokhara 33700</h3>
              </div>
            </div>

            <div className="flex items-start gap-4 group">
              <div className="bg-white p-3 group-hover:bg-[#c19a6b] transition duration-300">
                <Clock size={24} className="text-[#cda068] group-hover:text-white" />
              </div>
              <div>
                <p className="text-gray-500 text-xs sm:text-sm uppercase tracking-wider">Opening Hours</p>
                <h3 className="text-lg sm:text-xl text-gray-800 font-medium">24/7 All Week</h3>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column - Contact Form */}
        <div className="bg-white p-8 shadow-lg">
          <h2 className="text-2xl font-bold text-gray-800 mb-6 relative pb-4">
            Send Us a Message
            <span className="absolute bottom-0 left-0 w-16 h-px bg-[#c19a6b]"></span>
          </h2>
          <form className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                  Your Name
                </label>
                <input
                  type="text"
                  id="name"
                  placeholder="John Doe"
                  className="w-full px-4 py-3 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#c19a6b] focus:border-transparent transition duration-300"
                  required
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  placeholder="your@email.com"
                  className="w-full px-4 py-3 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#c19a6b] focus:border-transparent transition duration-300"
                  required
                />
              </div>
            </div>

            <div>
              <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-1">
                Subject
              </label>
              <input
                type="text"
                id="subject"
                placeholder="Subject"
                className="w-full px-4 py-3 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#c19a6b] focus:border-transparent transition duration-300"
                required
              />
            </div>

            <div>
              <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">
                Your Message
              </label>
              <textarea
                id="message"
                rows="5"
                placeholder="Write your message here..."
                className="w-full px-4 py-3 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#c19a6b] focus:border-transparent transition duration-300"
                required
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full cursor-pointer bg-[#c19a6b] hover:bg-[#b0895d] text-white font-semibold py-3 px-4 uppercase tracking-wider transition duration-300 transform hover:scale-105"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>

      {/* Google Map Section with Overlay */}
      <div className="relative w-full h-[500px] overflow-hidden">
        <div className="absolute inset-0 bg-[#c19a6b]/10 z-10 pointer-events-none"></div>
        <iframe
          title="Hotel Location"
          width="100%"
          height="100%"
          frameBorder="0"
          style={{ border: 0 }}
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d5642.703358260065!2d83.95317664297474!3d28.210910665614715!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x399595ef0b304c35%3A0xe0a83120517201fa!2sPokhara%20Alpine%20%26%20Springs!5e0!3m2!1sen!2snp!4v1751959798651!5m2!1sen!2snp"
          aria-label="Map showing hotel location"
          loading="lazy"
          className="filter grayscale-[20%] contrast-[1.1]"
        ></iframe>

        {/* Optional: Map Action Button */}
        {/* 
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20">
          <a
            href="https://www.google.com/maps/place/Pokhara+Alpine+%26+Springs"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#c19a6b] hover:bg-[#b0895d] text-white px-6 py-3 font-medium uppercase tracking-wider text-sm transition duration-300 inline-flex items-center"
          >
            Open in Google Maps
          </a>
        </div>
        */}
      </div>
    </>
  );
};

export default Contact;