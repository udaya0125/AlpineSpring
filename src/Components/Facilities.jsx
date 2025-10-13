import React from 'react'
import bg from '../Images/bg.png'
import logo from '../Images/logo.png'
import { BedDouble, MonitorCheckIcon, UtensilsCrossed, WavesLadder, WifiHigh } from 'lucide-react'
import room1 from '../Images/room1.jpg';
import wifiservice from '../Images/wifiservice.png';
import dinningservice from '../Images/dinningservice.webp';
import pool from '../Images/pool.jpg';
import tech from '../Images/tech.jpg';
import room5 from '../Images/room5.jpg';

const Facilities = () => {
  return (
  <>
   <div 
        className="min-h-screen w-full bg-cover bg-center bg-no-repeat relative py-24 overflow-hidden">

        {/* Background overlay */}
      <div className=" absolute inset-0 bg-black/60">
             <img  className="absolute left-[33%] top-18 lg:w-[500px] lg:h-[500px] object-cover fliter brightness-0 opacity-20 " src={bg} alt="background image" />
           </div>
         
           {/* Background overlay */}
          <div className="absolute inset-0 bg-black/50"></div>
        {/* Content */}
        <div className="relative z-10 px-4 max-w-7xl mx-auto">
          {/* Header Section with Logo and Lines */}
          <div className="text-center mb-6 mt-20">
            {/* Logo with decorative lines */}
            <div className="flex items-center justify-center">
              <div className="flex-1 h-px bg-gray-400 max-w-32"></div>
              <div className="mx-8">
                <img 
                  className="w-16 h-16 object-cover rounded-full border-2 border-gray-300 bg-[#c19a6b] hidden sm:block" 
                  src={logo} 
                  alt="hotel logo" 
                />
              </div>
              <div className="flex-1 h-px bg-gray-400 max-w-32"></div>
            </div>
          </div>

          <div className="l">
            <h2 className="text-4xl uppercase font-bold text-white text-center">Hotel's facilities</h2>
            <p className='text-gray-300 text-md text-center pt-12'>Our hotel offers a range of modern facilities including comfortable accommodations, <br /> dining options, and recreational amenities to ensure a pleasant stay.</p>
            
            <div className="grid grid-cols-2 lg:grid-cols-6 gap-4">
              
              {/* Facility Item 1 */}
              <div className="mt-12 flex justify-center group">
                <div className="relative">
                  <div className="border-2 border-gray-600 lg:w-[200px] lg:h-[200px] px-11 py-12 flex flex-col items-center justify-center z-[10]">
                    <BedDouble size={50} strokeWidth={1} color='#c19a6b' className='mb-4' />
                    <p className='text-gray-300 text-md text-center'>Room Services</p>
                  </div>
                  {/* Hidden image that shows on hover */}
                  <div className="absolute top-0   w-[200px] lg:h-[200px] opacity-0 group-hover:translate-x-[212px]  group-hover:opacity-100 transition-all duration-500 pointer-events-none z-[5]">
                    <img src={room1} alt="Room Service" className="w-full h-full object-cover border-2 border-gray-600" />
                  </div>
                </div>
              </div>

              {/* Facility Item 2 */}
              <div className="mt-12 flex justify-center group">
                <div className="relative">
                  <div className="border-2 border-gray-600 lg:w-[200px] lg:h-[200px] p-12  flex flex-col items-center justify-center z-[10]">
                    <WifiHigh size={50} strokeWidth={1} color='#c19a6b' className='mb-4' />
                    <p className='text-gray-300 text-md text-center'>WiFi Service</p>
                  </div>
                  <div className="absolute top-0   lg:w-[200px] lg:h-[200px] opacity-0 group-hover:translate-x-[212px]  group-hover:opacity-100 transition-all duration-500 pointer-events-none z-[5]">
                    <img src={wifiservice} alt="WiFi Service" className="w-full h-full object-cover border-2 border-gray-600" />
                  </div>
                </div>
              </div>

              {/* Facility Item 3 */}
              <div className="mt-12 flex justify-center group">
                <div className="relative">
                  <div className="border-2 border-gray-600 lg:w-[200px] lg:h-[200px] p-12  flex flex-col items-center justify-center z-[10]">
                    <UtensilsCrossed size={50} strokeWidth={1} color='#c19a6b' className='mb-4' />
                    <p className='text-gray-300 text-md text-center'>Dining Service</p>
                  </div>
                  <div className="absolute top-0   lg:w-[200px] lg:h-[200px] opacity-0 group-hover:translate-x-[212px]  group-hover:opacity-100 transition-all duration-500 pointer-events-none z-[5]">
                    <img src={dinningservice} alt="Dining Service" className="w-full h-full object-cover border-2 border-gray-600" />
                  </div>
                </div>
              </div>

              {/* Facility Item 4 */}
              <div className="mt-12 flex justify-center group">
                <div className="relative">
                  <div className="border-2 border-gray-600 lg:w-[200px] lg:h-[200px] p-12  flex flex-col items-center justify-center z-[10]">
                    <WavesLadder size={50} strokeWidth={1} color='#c19a6b' className='mb-4' />
                    <p className='text-gray-300 text-md text-center'>Pool Service</p>
                  </div>
                  <div className="absolute top-0   lg:w-[200px] lg:h-[200px] opacity-0 group-hover:translate-x-[212px]  group-hover:opacity-100 transition-all duration-500 pointer-events-none z-[5]">
                    <img src={pool} alt="Pool Service" className="w-full h-full object-cover border-2 border-gray-600" />
                  </div>
                </div>
              </div>

              {/* Facility Item 5 */}
              <div className="mt-12 flex justify-center group">
                <div className="relative">
                  <div className="border-2 border-gray-600 lg:w-[200px] lg:h-[200px]  p-12  flex flex-col items-center justify-center z-[10]">
                    <MonitorCheckIcon size={50} strokeWidth={1} color='#c19a6b' className='mb-4' />
                    <p className='text-gray-300 text-md text-center'>Tech Service</p>
                  </div>
                  <div className="absolute top-0   lg:w-[200px] lg:h-[200px] opacity-0 group-hover:translate-x-[212px]  group-hover:opacity-100 transition-all duration-500 pointer-events-none z-[5]">
                    <img src={tech} alt="Tech Service" className="w-full h-full object-cover border-2 border-gray-600" />
                  </div>
                </div>
              </div>

              {/* Facility Item 6 */}
              <div className="mt-12 flex justify-center group">
                <div className="relative">
                  <div className="border-2 border-gray-600 lg:w-[200px] lg:h-[200px] p-12   flex flex-col items-center justify-center z-[10]">
                    <BedDouble size={50} strokeWidth={1} color='#c19a6b' className='mb-4' />
                    <p className='text-gray-300 text-md text-center'>Luxury Suites</p>
                  </div>
                  <div className="absolute top-0   lg:w-[200px] lg:h-[200px] opacity-0 group-hover:translate-x-[212px]  group-hover:opacity-100 transition-all duration-500 pointer-events-none z-[5]">
                    <img src={room5} alt="Luxury Suites" className="w-full h-full object-cover border-2 border-gray-600" />
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>
    </div>
  </>
  )
}

export default Facilities