import React, { useEffect } from "react";
import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";
import { useLocation } from "react-router-dom";

// Banner Component
const Banner = () => {
    return (
        <div
            className="relative h-[70vh] bg-cover bg-center grid place-items-center"
            style={{ backgroundImage: `url('Images/balcony.jpg')` }}
        >
            {/* Dark overlay */}
            <div className="absolute inset-0 bg-black/50"></div>

            {/* Centered content container */}
            <div className="relative z-10 text-center text-white space-y-2">
                <h1 className="text-4xl md:text-6xl font-medium">Booking Page</h1>
            </div>
        </div>
    );
};

// Booking Engine Script Component
const BookingEngineScript = () => {
   




   useEffect(() => {
        // Inject the booking engine script dynamically
        const scriptContent = `
            !function(e,n){
                var t="bookingengine",o="integration",i=e[t]=e[t]||{},a=i[o]=i[o]||{},r="__cq",c="__loader",d="getElementsByTagName";
                if(n=n||[],a[r]=a[r]?a[r].concat(n):n,!a[c]){a[c]=!0;var l=e.document,g=l[d]("head")[0]||l[d]("body")[0];
                !function n(i){if(0!==i.length){var a=l.createElement("script");a.type="text/javascript",a.async=!0,a.src="https://"+i[0]+"/integration/loader.js",
                a.onerror=a.onload=function(n,i){return function(){e[t]&&e[t][o]&&e[t][o].loaded||(g.removeChild(n),i())}}(a,(function(){n(i.slice(1,i.length))})),g.appendChild(a)}}(
                ["np-ibe.hopenapi.com","ibe.hopenapi.com","ibe.behopenapi.com"])}
           }(window, [
                    ['setContext', 'BE-INT-alpinespringspkr_2024-02-07', 'en'],
                    ['embed', 'booking-form', { container: 'be-booking-form' }],
                    ['embed', 'search-form', { container: 'be-search-form' }],
                ]);
        `;

        const script = document.createElement("script");
        script.type = "text/javascript";
        script.async = true;
        script.textContent = scriptContent.trim();
        document.body.appendChild(script);

        return () => {
            if (script && script.parentNode) {
                script.parentNode.removeChild(script);
            }
        };
    }, []);





    return (
        <div id="be-booking-form" className="w-full max-w-[1296px] mx-auto my-16">
            {/* This div will be used as the container for the booking form */}
        </div>
    );
};

// Main Booking Page
const Booking = () => {
    useEffect(() => {
        document.title = "Booking | Alpine Springs";
    }, []);





    const location = useLocation();

    return (
        <>
            <Navbar />
            <Banner />
            <BookingEngineScript key={location.pathname} />
            
        </>
    );
};

export default Booking;