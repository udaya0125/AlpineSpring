import React from 'react';
import { Helmet } from 'react-helmet'; // Import Helmet
import room from '../Images/room.jpg';
import Facilities from '../Components/Facilities';
import about from '../Images/about.jpg';
import bg from '../Images/bg.png';
import { Link } from 'react-router-dom';

const About = () => {
 

  return (
    <>
      {/* SEO & Social Media Meta Tags */}
     <Helmet>
  {/* ---- Basic Meta Tags ---- */}
  <title>About Us | Alpine Springs - Luxury Hotel in Pokhara, Nepal</title>
  <meta
    name="description"
    content="Learn about Alpine Springs, a premier luxury hotel in Pokhara. Discover our story, commitment to hospitality, and world-class amenities in the heart of Nepal."
  />
  <meta
    name="keywords"
    content="about Alpine Springs, luxury hotel Pokhara, Nepal resort, hotel story, hospitality in Pokhara, best hotel Nepal"
  />
  <meta name="author" content="Alpine Springs" />
  <meta name="robots" content="index, follow" />

  {/* ---- Open Graph (Social Media) ---- */}
  <meta property="og:type" content="website" />
  <meta property="og:url" content="https://alpinespringspkr.com/about" />
  <meta property="og:title" content="About Us | Alpine Springs" />
  <meta
    property="og:description"
    content="Discover the story behind Alpine Springs — one of the finest luxury hotels in Pokhara, Nepal. Excellence in comfort, service, and mountain views."
  />
  <meta property="og:image" content="https://alpinespringspkr.com/Images/about.jpg" />
  <meta property="og:image:alt" content="Alpine Springs Luxury Hotel in Pokhara, Nepal" />
  <meta property="og:site_name" content="Alpine Springs" />
  <meta property="og:locale" content="en_US" />

  {/* ---- Twitter Card ---- */}
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:site" content="@AlpineSpringsPKR" />
  <meta name="twitter:title" content="About Us | Alpine Springs" />
  <meta
    name="twitter:description"
    content="Learn about our journey and dedication to providing a premium stay in the heart of Pokhara, surrounded by nature and luxury."
  />
  <meta name="twitter:image" content="https://alpinespringspkr.com/Images/about.jpg" />
  <meta name="twitter:image:alt" content="About Alpine Springs Luxury Hotel in Pokhara" />

  {/* ---- Canonical URL ---- */}
  <link rel="canonical" href="https://alpinespringspkr.com/about" />

  {/* ---- Structured Data: Hotel (Organization) ---- */}
  <script type="application/ld+json">
    {JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'Hotel',
      'name': 'Alpine Springs',
      'description':
        'A luxury hotel located in the heart of Lakeside, Pokhara, offering premium rooms, serene views, and world-class amenities.',
      'url': 'https://alpinespringspkr.com',
      'logo': 'https://alpinespringspkr.com/image.png',
      'image': 'https://alpinespringspkr.com/Images/about.jpg',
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
      'sameAs': [
        'https://facebook.com/alpinespringspkr',
        'https://instagram.com/alpinespringspkr',
        'https://twitter.com/alpinespringspkr',
        'https://tripadvisor.com/AlpineSpringsPKR',
      ],
    })}
  </script>
</Helmet>
      {/* Hero Section */}
      <div
        className="relative bg-cover bg-center bg-no-repeat w-full h-[50vh] md:h-[70vh] flex items-center justify-center"
        style={{ backgroundImage: `url(${room})` }}
      >
        <div className="absolute inset-0 bg-gray-900/60"></div>
        <div className="relative z-10 text-center">
          <h2 className="uppercase text-4xl md:text-5xl font-semibold text-white">About Us</h2>
          <p className="text-[#c19a6b] mt-4 text-md uppercase">
            <Link to="/" className="uppercase text-white">
              Home
            </Link>{' '}
            / About Us
          </p>
        </div>
      </div>

      {/* Mobile View */}
      <div className="lg:hidden flex">
        <section className="max-w-7xl pt-8 mx-auto px-4 sm:px-6 py-24">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 items-stretch">
            <div className="w-full max-w-xs sm:max-w-md lg:max-w-none mx-auto lg:mx-0 pt-12">
              <img
                src={about}
                alt="About Hotel"
                className="w-full h-[320px] sm:h-[400px] lg:h-[800px] object-cover"
              />
            </div>

            <div className="bg-white sm:p-8 flex items-center">
              <div className="sm:space-y-6 w-full">
                <div className="text-sm sm:text-md uppercase tracking-wider text-[#c3a16e]">
                  Luxury Hotel & Resort
                </div>

                <h2 className="text-2xl mt-8 sm:text-3xl lg:text-5xl text-gray-800 font-bold leading-tight">
                  LUXURY BEST HOTEL IN POKHARA CITY, NEPAL
                </h2>

                <p className="text-gray-600 text-sm sm:text-md leading-relaxed mt-6">
                  Rapidiously myocardinate cross-platform intellectual capital after marketing model.
                  Appropriately create interactive infrastructures after maintainable. Holisticly facilitate
                  stand-alone infrastructures through economically.
                </p>

                <div className="flex sm:flex-row gap-6 sm:gap-12 pt-4 max-w-7xl mx-auto">
                  <div>
                    <p className="text-[#c3a16e] text-4xl sm:text-5xl font-light mb-2">6+</p>
                    <p className="text-gray-500 text-xs sm:text-sm uppercase tracking-wide">
                      Luxury Rooms
                    </p>
                  </div>
                  <div>
                    <p className="text-[#c3a16e] text-4xl sm:text-5xl font-light mb-2">4.9</p>
                    <p className="text-gray-500 text-xs sm:text-sm uppercase tracking-wide">
                      Customer Rating
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Desktop View */}
      <section className="max-w-7xl py-24 mx-auto px-4 lg:flex hidden mt-12">
        <div className="grid grid-cols-1 py-12 lg:grid-cols-2 gap-12 items-stretch">
          <div className="relative">
            <div className="l">
              <div className="absolute left-2 top-0 w-80 h-[600px] bg-[#c3a16e] z-0"></div>
              <div className="absolute right-2 top-0 w-80 h-[600px] bg-gray-100 z-0"></div>
            </div>
            <div className="absolute ml-6 bottom-[-60px] p-8">
              <div className="">
                <img
                  src={about}
                  alt="About Hotel"
                  className="w-full h-[650px] object-cover relative"
                />
                <img
                  src={bg}
                  alt="Background Decoration"
                  className="absolute top-16 right-16 w-12 h-12 object-contain z-10"
                />
              </div>
            </div>
          </div>

          <div className="bg-white flex items-center justify-start p-8 lg:p-8">
            <div className="space-y-6">
              <div className="text-md uppercase tracking-wider text-[#c3a16e] mb-4">
                Luxury Hotel & Resort
              </div>

              <h2 className="text-3xl lg:text-5xl text-gray-800 leading-tight font-bold">
                LUXURY BEST HOTEL IN POKHARA CITY, NEPAL
              </h2>

              <p className="text-gray-600 text-md leading-relaxed">
                Rapidiously myocardinate cross-platform intellectual capital after marketing model.
                Appropriately create interactive infrastructures after maintainable. Holisticly facilitate
                stand-alone infrastructures through economically.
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
            </div>
          </div>
        </div>
      </section>

      <Facilities />
    </>
  );
};

export default About;