import React from 'react';
import { Gallery, Item } from 'react-photoswipe-gallery';
import 'photoswipe/dist/photoswipe.css';
import balcony from '../Images/balcony.jpg';
import dinning from '../Images/dinning.jpg';
import room from '../Images/room.jpg';
import room1 from '../Images/room1.jpg';
import room2 from '../Images/room2.jpg';
import room3 from '../Images/room3.jpg';
import about from '../Images/about.jpg';
import apartment from '../Images/apartment.jpg';
import room4 from '../Images/room4.jpg';
import room5 from '../Images/room5.jpg';
import room6 from '../Images/room6.jpg';
import bg2 from '../Images/bg2.jpg';
const Photo = () => {
  const images = [
    { thumb: room5, full: room4 },
    { thumb: room, full: balcony },
    { thumb: dinning, full: room1 },
    { thumb: room2, full: room3},
    { thumb: about, full: apartment },
    { thumb: room6, full: bg2 },
    { thumb: room4, full: room3},
    { thumb: balcony, full: apartment },
    { thumb: room1, full: bg2 },
  ];

  return (
    <div className="container mx-auto px-4 py-12 max-w-7xl">
      <Gallery>
        <div className="flex flex-wrap -mx-2">
          {images.map((img, index) => (
            <div key={index} className="w-full sm:w-1/2 md:w-1/3 p-2">
              <Item
                original={img.full}
                thumbnail={img.thumb}
                width="1200"
                height="768"
              >
                {({ ref, open }) => (
                  <img
                    ref={ref}
                    onClick={open}
                    src={img.thumb}
                    alt={`Gallery item ${index + 1}`}
                    className="w-full h-auto  cursor-pointer"
                  />
                )}
              </Item>
            </div>
          ))}
        </div>
      </Gallery>
    </div>
  );
};

export default Photo;