import React from 'react';
import balcony from '../Images/balcony.jpg';
import { ArrowRightIcon } from 'lucide-react';
import dinning from '../Images/dinning.jpg';
import room from '../Images/room.jpg';

const Amenitities = () => {
  const amenities = [
    {
      id: 1,
      title: 'Private Balcony Retreat',
      description:
        'Step outside onto your private balcony and unwind in the fresh mountain breeze. Perfectly designed for relaxation, it offers stunning views of the valley or cityscape, comfortable seating, and a peaceful escape to enjoy sunrise or sunset in style.',
      image: balcony,
      category: 'Balcony',
    },
    {
      id: 2,
      title: 'Elegant Dining Experience',
      description:
        'Indulge in a culinary journey at our hotel’s elegant dining area, where gourmet dishes meet refined ambiance. Featuring both local delicacies and international cuisine, our restaurant offers a sophisticated setting for breakfast, lunch, or a romantic dinner, complemented by attentive service and scenic views.',
      image: dinning,
      category: 'Dinning',
    },
    {
      id: 3,
      title: 'Spacious & Serene Rooms',
      description:
        'Unwind in comfort and style in our beautifully appointed hotel rooms, designed for relaxation and modern convenience. Each room features plush bedding, elegant décor, and thoughtful amenities, offering a peaceful retreat after a day of exploration or business.',
      image: room,
      category: 'Rooms',
    },
  ];

  return (
<>
	<div className="lg:flex hidden">
    <div className="max-w-7xl mx-auto py-24 px-4 sm:px-6">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start gap-6 border-b pb-12 border-gray-300">
        <div>
          <h2 className="text-[#c19a6b] uppercase text-sm sm:text-base" style={{fontFamily:"coromant garamond, sans-serif"}}>Facilities</h2>
          <h2 className="text-2xl sm:text-3xl uppercase font-semibold mt-4">
            Enjoy Complete & Best  Quality Facilities
          </h2>
        </div>

        {/* <div className="text-right mt-4 sm:mt-0">
          <button className="uppercase text-gray-700 border border-black px-6 py-2 text-sm transition hover:bg-[#c19a6b] hover:text-white">
            View More items
          </button>
          <div className="w-12 h-px bg-black mx-auto sm:mx-0 mt-2"></div>
        </div> */}
      </div>

      {/* Render mapped amenities */}
      {amenities.map((item, index) => (
        <div
          key={item.id}
          className={`flex flex-col ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} justify-center items-center gap-8 md:gap-12 mt-12`}
        >
          <img
            className="w-full md:w-[600px] h-auto object-cover "
            src={item.image}
            alt={item.category}
          />

          <div className="flex items-start gap-6 mt-6">
            <h2 className="text-5xl font-bold text-[#c19a6b] hidden md:block">{String(item.id).padStart(2, '0')}</h2>

            <div>
              <h2 className="text-[#c19a6b] uppercase mb-2 text-sm"  style={{fontFamily:"coromant garamond, sans-serif"}}>{item.category}</h2>
              <h2 className="text-2xl sm:text-3xl font-semibold mb-4">{item.title}</h2>

              <div className="w-12 h-px bg-gray-300 rotate-90 my-8"></div>

              <p className="text-gray-500 text-sm sm:text-base">{item.description}</p>

            
            </div>

            <h2 className="text-5xl font-bold text-[#c19a6b] md:hidden text-center w-full mt-4">
              {String(item.id).padStart(2, '0')}
            </h2>
          </div>
        </div>
      ))}
    </div>
	</div>

	<div className="lg:hidden flex">
		 <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start gap-6 border-b pb-12 border-gray-300">
        <div>
          <h2 className="text-[#c19a6b] uppercase text-sm sm:text-base"  style={{fontFamily:"coromant garamond, sans-serif"}}>Facilities</h2>
          <h2 className="text-2xl sm:text-3xl uppercase font-semibold mt-2">
            Enjoy Complete & Best <br /> Quality Facilities
          </h2>
        </div>

        {/* <div className="text-right mt-4 sm:mt-0">
          <button className="uppercase text-gray-700 border border-black px-6 py-2 text-sm transition hover:bg-[#c19a6b] hover:text-white">
            View More items
          </button>
          <div className="w-12 h-px bg-black mx-auto sm:mx-0 mt-2"></div>
        </div> */}
      </div>

      {/* Render mapped amenities */}
      {amenities.map((item, index) => (
        <div
          key={item.id}
          className={`flex flex-col ${
            index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
          } lg:flex-row justify-center items-start gap-6 sm:gap-8 md:gap-12 mt-12`}
        >
          {/* Image */}
          <div className="w-full md:w-auto md:flex-1">
            <img
              className="w-full h-auto max-h-[500px] object-cover "
              src={item.image}
              alt={item.category}
            />
          </div>

          {/* Content */}
          <div className="flex flex-col md:flex-row items-start gap-6 mt-6 w-full md:flex-1">
            {/* Number Badge - Desktop/Tablet */}
            <h2 className="text-5xl  md:block font-bold text-[#c19a6b] hidden sm:block">
              {String(item.id).padStart(2, '0')}
            </h2>

            <div className="flex-1">
              <h2 className="text-[#c19a6b] uppercase mb-2 text-xs sm:text-sm"  style={{fontFamily:"coromant garamond, sans-serif"}}>{item.category}</h2>
              <h2 className="text-xl sm:text-2xl lg:text-3xl font-semibold mb-4">{item.title}</h2>

              <div className="w-12 h-px bg-gray-300 rotate-90 my-6"></div>

              <p className="text-gray-500 text-sm sm:text-base">{item.description}</p>

            </div>

          
          </div>
        </div>
      ))}
    </div>
	</div>
	</>
  );
};

export default Amenitities;