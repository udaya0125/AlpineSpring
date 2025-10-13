import React from 'react';
import room6 from '../Images/room6.jpg';
import { Link, useParams } from 'react-router-dom';
import person from '../Images/person.png';
import breakfast from '../Images/breakfast.png';
import wifi from '../Images/wifi.png';
import swim from '../Images/swim.png';
import gym from '../Images/gym.png';
import bed from '../Images/bed.png';
import roomData from '../data/roomData.json';


const ViewDetails = () => {
  const { slug } = useParams();
  const room = roomData.find(room => room.slug === slug);

  if (!room) {
    return <div className="text-center py-20 text-xl">Room not found</div>;
  }

  return (
    <>


    
      {/* Hero Section */}
      <div 
        className="relative bg-cover bg-center bg-no-repeat w-full h-[40vh] md:h-[70vh] flex items-center justify-center"
        style={{ backgroundImage: `url(${room6})` }}
      >
        <div className="absolute inset-0 bg-gray-900/60"></div>
        <div className="relative z-10 text-center px-4">
          <h2 className='uppercase text-3xl md:text-5xl font-semibold text-white'>Rooms</h2>
         <p className=' text-[#c19a6b] mt-4 text-md uppercase'><Link to="/" className=' uppercase text-white'>Home</Link>/ Our Rooms </p>

        </div>
      </div>

      {/* Room Details Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 py-8 md:py-12">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <img 
              className='w-full h-auto object-cover ' 
              src={room.image} 
              alt={room.title} 
            />
            
           <div className="mt-6 md:mt-8">
  <span className="text-[#c19a6b] uppercase text-sm tracking-wider">Luxury rooms</span>
  <h2 className="text-3xl md:text-5xl font-semibold mt-2 text-gray-800">{room.title}</h2>
  
  <p className="mt-4 text-gray-600 leading-relaxed">{room.description}</p>
  
  {/* Button wrapper with responsive margin */}
  <div className="mt-6 md:mt-8">
    <Link 
      to={`/booking?&be-room=${room.roomType}`}
      onClick={() => window.scrollTo(0, 0)}
      className="border-2 uppercase border-[#c19a6b] bg-[#c19a6b] hover:bg-[#a0845e] hover:border-[#a0845e] text-white px-6 py-2 md:px-8 md:py-3 transition-colors duration-300"
    >
      Book Now
    </Link>
  </div>
</div>
          </div>

          {/* Amenities Sidebar - Moves below on mobile */}
          <div className="lg:col-span-1">
            <div className="bg-white p-6 rounded-lg shadow-md lg:sticky lg:top-24">
              <h2 className='text-2xl md:text-3xl font-semibold text-gray-800'>Amenities</h2>
              
              <div className="space-y-6 mt-6">
                {[
                  { icon: person, text: "2 - 5 Persons" },
                  { icon: bed, text: "250 sq ft" },
                  { icon: wifi, text: "Free Wifi Internet" },
                  { icon: breakfast, text: "Breakfast" },
                  { icon: swim, text: "Swimming Pool" },
                  { icon: gym, text: "Gym facilities" }
                ].map((item, index) => (
                  <div key={index}>
                    <div className="flex items-center gap-4">
                      <img src={item.icon} alt="" className="w-5 h-5 md:w-6 md:h-6" />
                      <p className='text-gray-600'>{item.text}</p>
                    </div>
                    {index < 5 && <div className="border-b border-gray-200 mt-4"></div>}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ViewDetails;