import React from 'react';
import bg2 from '../Images/bg2.jpg';
import logo from '../Images/logo.png';

import { Star } from 'lucide-react';

const Testimonials = () => {
  // Testimonial data array
  const testimonials = [
    {
      id: 1,
      quote: "We take pride in delivering exceptional results tailored to our clients' needs. Don't just take our word for it—see what our valued clients have to say about their experience working with us.",
      name: "Surender Bista",
      role: "Customer",
      rating: 5
    },
    {
      id: 2,
      quote: "Our stay at this hotel was absolutely wonderful. The service was impeccable and the attention to detail made our vacation truly special. We can't wait to come back!",
      name: "Saroj koirala",
      role: "Guest",
      rating: 5
    },
    // Add more testimonials as needed
  ];

  return (
    <div 
      className="relative w-full min-h-screen bg-cover bg-center bg-no-repeat lg:py-24 py-12"
      style={{ backgroundImage: `url(${bg2})` }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/60"></div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4">
        {/* Logo Divider Section */}
        <div className="flex items-center justify-center ">
          <div className="flex-1 h-px bg-gray-400 max-w-32"></div>
          <div className="mx-8">
            <img 
              src={logo} 
              alt="Hotel Logo" 
              className="w-16 h-16 object-cover rounded-full bg-[#c19a6b]" 
            />
          </div>
          <div className="flex-1 h-px bg-gray-400 max-w-32"></div>
        </div>

        {/* Title and Description */}
        <div className="text-center mt-4">
          <h2 className="text-4xl md:text-4xl font-semibold uppercase text-white">Customer's Testimonials</h2>
          <p className="mt-4 text-gray-300 max-w-xl mx-auto">
            "Excellent hotel! Good service, cozy rooms, and delicious food. The staffs are friendly, creating a welcoming atmosphere. A good place to stay with great value for money."
          </p>
        </div>

        {/* Testimonial Cards */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-8">
          {testimonials.map((testimonial) => (
            <div key={testimonial.id} className="relative">
              <div className="absolute -top-4 -left-4 w-full h-full bg-[#c3a16e] z-10"></div>
              <div className="relative bg-white p-6 z-20 ml-4 mb-4 h-full">
                <div className="flex flex-col h-full justify-between">
                  <div>
                    <div className="flex justify-center space-x-1 mb-4 text-[#c19d68]">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} size={20} fill="currentColor" strokeWidth={1} />
                      ))}
                    </div>
                    <p className="text-gray-600 leading-relaxed">
                      "{testimonial.quote}"
                    </p>
                  </div>
                  
                  <div>
                    <div className="w-12 h-px bg-black rotate-90 mb-18 mt-8"></div>
                    <div className="flex items-center gap-4">
                      {/* Dynamic Avatar */}
                      <div
                        className="w-16 h-16 rounded-full flex items-center justify-center bg-[#c19a6b] text-white text-2xl font-bold"
                        style={{ color: '#ffffff', backgroundColor: '#c19a6b' }}
                      >
                        {testimonial.name[0]}
                      </div>
                      <div>
                        <h2 className="font-semibold text-lg"  style={{fontFamily:"coromant garamond, sans-serif"}}>{testimonial.name}</h2>
                        <p className="text-gray-500">{testimonial.role}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Testimonials;