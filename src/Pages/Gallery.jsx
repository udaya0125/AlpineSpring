import React from 'react';
import { Helmet } from 'react-helmet'; // For SEO
import room from '../Images/room.jpg';
import { Link } from 'react-router-dom';
import Photo from '../Components/Photo';

const Gallery = () => {
  
  return (
    <>
      {/* ==================== SEO & Meta Tags ==================== */}
      <Helmet>
  {/* ---- Basic Meta Tags ---- */}
  <title>Photo Gallery | Alpine Springs - Luxury Hotel in Pokhara, Nepal</title>
  <meta
    name="description"
    content="Step into the world of Alpine Springs through our photo gallery. Explore luxurious rooms, serene mountain views, dining experiences, and guest moments in the heart of Pokhara."
  />
  <meta
    name="keywords"
    content="Alpine Springs gallery, luxury hotel Pokhara, photo gallery Nepal, hotel rooms with mountain view, Lakeside resort images"
  />
  <meta name="author" content="Alpine Springs" />
  <meta name="robots" content="index, follow" />

  {/* ---- Open Graph (Social Media) ---- */}
  <meta property="og:type" content="website" />
  <meta property="og:url" content="https://alpinespringspkr.com/gallery" />
  <meta property="og:title" content="Photo Gallery | Alpine Springs" />
  <meta
    property="og:description"
    content="A visual journey through Alpine Springs – discover luxury rooms, breathtaking views, and unforgettable guest experiences in Pokhara."
  />
  <meta property="og:image" content="https://alpinespringspkr.com/Images/room.jpg" />
  <meta property="og:image:alt" content="Alpine Springs Hotel Photo Gallery - Pokhara, Nepal" />
  <meta property="og:site_name" content="Alpine Springs" />
  <meta property="og:locale" content="en_US" />

  {/* ---- Twitter Card ---- */}
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:site" content="@AlpineSpringsPKR" />
  <meta name="twitter:title" content="Photo Gallery | Alpine Springs" />
  <meta
    name="twitter:description"
    content="Explore the elegance of Alpine Springs through our curated gallery of rooms, views, and hospitality in the lap of the Himalayas."
  />
  <meta name="twitter:image" content="https://alpinespringspkr.com/Images/room.jpg" />
  <meta name="twitter:image:alt" content="Alpine Springs Luxury Hotel Gallery" />

  {/* ---- Canonical URL ---- */}
  <link rel="canonical" href="https://alpinespringspkr.com/gallery" />

  {/* ---- Structured Data: CollectionPage (Gallery) ---- */}
  <script type="application/ld+json">
    {JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      'name': 'Photo Gallery | Alpine Springs',
      'description':
        'A visual journey through Alpine Springs, showcasing luxurious rooms, mountain views, dining, and guest experiences in Pokhara, Nepal.',
      'url': 'https://alpinespringspkr.com/gallery',
      'image': 'https://alpinespringspkr.com/Images/room.jpg',
      'thumbnailUrl': 'https://alpinespringspkr.com/Images/room.jpg',
      'inLanguage': 'en-US',
      'publisher': {
        '@type': 'Hotel',
        'name': 'Alpine Springs',
        'logo': 'https://alpinespringspkr.com/image.png',
        'url': 'https://alpinespringspkr.com',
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
          'https://tripadvisor.com/AlpineSpringsPKR',
        ],
      },
      'mainEntity': {
        '@type': 'CreativeWork',
        'about':
          'Luxury accommodation, world-class amenities, and scenic Himalayan views at Alpine Springs Hotel in Pokhara, Nepal.',
      },
    })}
  </script>
</Helmet>

      {/* ==================== Hero Section ==================== */}
      <div
        className="relative bg-cover bg-center bg-no-repeat w-full h-[50vh] md:h-[70vh] flex items-center justify-center"
        style={{ backgroundImage: `url(${room})` }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-gray-900/60"></div>

        {/* Text */}
        <div className="relative z-10 text-center">
          <h2 className="uppercase text-4xl md:text-5xl font-semibold text-white">Gallery</h2>
          <p className="text-[#c19a6b] mt-4 text-md uppercase">
            <Link to="/" className="uppercase text-white">
              Home
            </Link>{' '}
            / Gallery
          </p>
        </div>
      </div>

      {/* ==================== Gallery Content ==================== */}
      <Photo />
    </>
  );
};

export default Gallery;