import React from 'react';
import { Helmet } from 'react-helmet'; // For SEO
import room3 from '../Images/room3.jpg';
import roomData from '../data/roomData.json';
import Amenitities from '../Components/Amenitities';
import { Link } from 'react-router-dom';

const Room = () => {
 

  return (
    <>
      {/* SEO Meta Tags */}
     <Helmet>
  {/* Basic Meta Tags */}
  <title>Our Rooms | Alpine Springs - Luxury Stays in Pokhara, Nepal</title>
  <meta
    name="description"
    content="Explore our handcrafted luxury rooms and suites at Alpine Springs, offering mountain views, premium amenities, and unmatched comfort in the heart of Pokhara."
  />
  <meta
    name="keywords"
    content="luxury rooms Pokhara, Alpine Springs rooms, hotel in Nepal, mountain view suite, book hotel online, Lakeside resort"
  />
  <meta name="author" content="Alpine Springs" />
  <meta name="robots" content="index, follow" />

  {/* Open Graph / Social Media */}
  <meta property="og:type" content="website" />
  <meta property="og:url" content="https://alpinespringspkr.com/rooms" />
  <meta property="og:title" content="Our Rooms | Alpine Springs Luxury Hotel & Resort" />
  <meta
    property="og:description"
    content="Discover our elegant collection of luxury rooms and suites with breathtaking mountain views, modern comforts, and world-class hospitality in Pokhara."
  />
  <meta property="og:image" content="https://alpinespringspkr.com/Images/room3.jpg" />
  <meta property="og:image:alt" content="Luxury Rooms at Alpine Springs, Pokhara" />
  <meta property="og:site_name" content="Alpine Springs" />
  <meta property="og:locale" content="en_US" />

  {/* Twitter Card */}
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:site" content="@AlpineSpringsPKR" />
  <meta name="twitter:title" content="Our Rooms | Alpine Springs Luxury Hotel & Resort" />
  <meta
    name="twitter:description"
    content="Experience comfort and elegance in our premium rooms and suites overlooking the majestic mountains of Pokhara."
  />
  <meta name="twitter:image" content="https://alpinespringspkr.com/Images/room3.jpg" />
  <meta name="twitter:image:alt" content="Alpine Springs Luxury Accommodations" />

  {/* Canonical URL */}
  <link rel="canonical" href="https://alpinespringspkr.com/rooms" />

  {/* Structured Data (JSON-LD) - AboutPage Style as in Example */}
  <script type="application/ld+json">
    {JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      'name': 'Our Rooms | Alpine Springs',
      'description':
        'Explore handcrafted luxury rooms and suites at Alpine Springs, located in the scenic city of Pokhara, Nepal.',
      'url': 'https://alpinespringspkr.com/rooms',
      'image': 'https://alpinespringspkr.com/Images/room3.jpg',
      'mainEntity': {
        '@type': 'Hotel',
        'name': 'Alpine Springs',
        'description':
          'A luxury hotel located in Lakeside, Pokhara, offering premium rooms, serene views, and world-class amenities.',
        'address': {
          '@type': 'PostalAddress',
          'streetAddress': 'Lakeside, Street 15',
          'addressLocality': 'Pokhara',
          'postalCode': '33700',
          'addressCountry': 'NP',
        },
        'telephone': '+977-9841739700',
        'email': 'info@alpinespringspkr.com',
        'url': 'https://alpinespringspkr.com',
        'logo': 'https://alpinespringspkr.com/image.png',
        'priceRange': '$$$',
        'sameAs': [
          'https://facebook.com/alpinespringspkr',
          'https://instagram.com/alpinespringspkr',
          'https://tripadvisor.com/AlpineSpringsPKR',
        ],
        'amenityFeature': [
          {
            '@type': 'LocationFeatureSpecification',
            'name': 'Free WiFi',
            'value': true,
          },
          {
            '@type': 'LocationFeatureSpecification',
            'name': 'Breakfast Included',
            'value': true,
          },
          {
            '@type': 'LocationFeatureSpecification',
            'name': 'Mountain View',
            'value': true,
          },
          {
            '@type': 'LocationFeatureSpecification',
            'name': '24/7 Reception',
            'value': true,
          },
          {
            '@type': 'LocationFeatureSpecification',
            'name': 'Swimming Pool',
            'value': true,
          },
          {
            '@type': 'LocationFeatureSpecification',
            'name': 'Spa & Wellness',
            'value': true,
          },
        ],
        'containsAccommodation': roomData.map((room) => ({
          '@type': 'HotelRoom',
          'name': room.title,
          'description': room.description,
          'occupancy': {
            '@type': 'QuantitativeValue',
            'minValue': 1,
            'maxValue': room.maxGuests || 2,
          },
          'floorSize': {
            '@type': 'QuantitativeValue',
            'value': 250,
            'unitCode': 'FOT',
          },
          'image': `https://alpinespringspkr.com${room.image}`,
          'offers': room.price
            ? {
                '@type': 'Offer',
                'url': `https://alpinespringspkr.com/room/${room.slug}`,
                'price': room.price,
                'priceCurrency': 'USD',
                'availability': 'https://schema.org/InStock',
                'priceValidUntil': '2025-12-31',
              }
            : undefined,
        })),
      },
    })}
  </script>
</Helmet>

      {/* Hero Section */}
      <div
        className="relative bg-cover bg-center bg-no-repeat w-full h-[50vh] md:h-[70vh] flex items-center justify-center"
        style={{ backgroundImage: `url(${room3})` }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-gray-900/60"></div>

        {/* Text */}
        <div className="relative z-10 text-center">
          <h2 className="uppercase text-4xl md:text-5xl font-semibold text-white">Our Rooms</h2>
          <p className="text-[#c19a6b] mt-4 text-md uppercase">
            <Link to="/" className="uppercase text-white">
              Home
            </Link>{' '}
            / Room
          </p>
        </div>
      </div>

      {/* Room List Section */}
      <section className="px-4 pt-24 max-w-7xl mx-auto">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {roomData.map((room) => (
              <div
                key={room.id}
                className="bg-white overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 group"
              >
                <div className="relative overflow-hidden h-72">
                  <img
                    src={room.image}
                    alt={room.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>

                <div className="p-6">
                  <div className="flex justify-between items-start mb-3">
                    <h3 className="text-xl font-serif font-semibold text-gray-800">{room.title}</h3>
                    {room.price && (
                      <span className="bg-[#f8f3ec] text-[#c19a6b] px-3 py-1 rounded-full text-sm font-medium">
                        ${room.price}/night
                      </span>
                    )}
                  </div>

                  <p className="text-gray-600 mb-5 line-clamp-2">{room.description}</p>

                  <div className="flex justify-between items-center">
                    <div className="flex space-x-2">
                      {room.features?.slice(0, 3).map((feature, i) => (
                        <span
                          key={i}
                          className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded"
                        >
                          {feature}
                        </span>
                      ))}
                    </div>

                    <a
                      href={`/room/${room.slug}`}
                      onClick={() => window.scrollTo(0, 0)}
                      className="inline-flex items-center px-4 py-2 bg-[#c19a6b] text-white hover:bg-[#a0845e] transition-colors duration-300 group-hover:shadow-md"
                    >
                      View Details
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-4 w-4 ml-1"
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
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Amenitities />
    </>
  );
};

export default Room;