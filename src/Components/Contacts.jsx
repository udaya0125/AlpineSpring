import React from 'react';

import { MailIcon, MapPin, PhoneCall } from 'lucide-react';

const Contacts = () => {
  return (
    <>
      {/* Hero Section */}
     
      {/* Contact Content Section */}
      <div className="max-w-7xl mx-auto bg-[#f8f6f3] py-12 px-4 md:py-24 grid grid-cols-1 md:grid-cols-2 gap-12 relative">
        
        {/* Left Column - Contact Info */}
        <div className="space-y-8">
          <div>
            <h2 className="text-[#110a00] uppercase mb-2 text-lg"  style={{fontFamily:"coromant garamond, sans-serif"}}>Contact Us</h2>
            <h2 className="text-2xl sm:text-3xl uppercase font-bold">Get in Touch</h2>
          </div>

          <p className="text-gray-500 text-sm sm:text-base">
            Have a question, collaboration idea, or just want to say hello? I’d love to hear from you! Whether you're looking to get in touch for business inquiries, partnership opportunities, or general feedback, feel free to reach out using the contact details below.
          </p>

          {/* Contact Items */}
          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <div className="bg-white p-3 ">
                <PhoneCall size={24} className="text-[#cda068]" />
              </div>
              <div>
                <p className="text-gray-500 text-xs sm:text-sm">Call Us Now</p>
                <h3 className="text-lg sm:text-xl">+977 9841739700</h3>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="bg-white p-3 ">
                <MailIcon size={24} className="text-[#cda068]" />
              </div>
              <div>
                <p className="text-gray-500 text-xs sm:text-sm">Email Us</p>
                <h3 className="text-lg sm:text-xl">info@alpinespringspkr.com</h3>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="bg-white p-3 ">
                <MapPin size={24} className="text-[#cda068]" />
              </div>
              <div>
                <p className="text-gray-500 text-xs sm:text-sm">Our Location</p>
                <h3 className="text-lg sm:text-xl">Street 15, Pokhara 33700</h3>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column - Contact Form */}
        <div className="bg-white p-6 ">
          <h2 className="text-xl sm:text-2xl font-semibold mb-4">Send Us a Message</h2>
          <form className="space-y-4">
            <div>
              <input
                type="text"
                placeholder="Your Name"
                className="w-full px-4 py-3 border border-gray-300  focus:outline-none focus:ring-2 focus:ring-[#c19a6b]"
                required
              />
            </div>
            <div>
              <input
                type="email"
                placeholder="Enter Email"
                className="w-full px-4 py-3 border border-gray-300  focus:outline-none focus:ring-2 focus:ring-[#c19a6b]"
                required
              />
            </div>
            <div>
              <input
                type="text"
                placeholder="Subject"
                className="w-full px-4 py-3 border border-gray-300  focus:outline-none focus:ring-2 focus:ring-[#c19a6b]"
                required
              />
            </div>
            <div>
              <textarea
                rows="5"
                placeholder="Write your message..."
                className="w-full px-4 py-3 border border-gray-300  focus:outline-none focus:ring-2 focus:ring-[#c19a6b]"
                required
              ></textarea>
            </div>
            <button
              type="submit"
              className="w-full bg-[#c19a6b] hover:bg-[#b0895d] text-white font-semibold py-3 px-4 cursor-pointer  transition duration-200"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>

      {/* Google Map Section */}
      <div className="mt-12 w-full h-[400px] overflow-hidden">
        <iframe
          title="Hotel Location"
          width="100%"
          height="100%"
         
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d5642.703358260065!2d83.95317664297474!3d28.210910665614715!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x399595ef0b304c35%3A0xe0a83120517201fa!2sPokhara%20Alpine%20%26%20Springs!5e0!3m2!1sen!2snp!4v1751959798651!5m2!1sen!2snp"
          aria-label="Map showing hotel location"
        ></iframe>
      </div>
    </>
  );
};

export default Contacts;