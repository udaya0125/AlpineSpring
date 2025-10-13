import React from 'react';
import {
	Bed,
	Box,
	Grid,
	LandPlot,
	Monitor,
	MoveRight,
	Star,
	Wifi
} from 'lucide-react';
import bg from '../Images/bg.png'
import logo from '../Images/logo.png';
import {Link} from 'react-router-dom';

const Rooms = () => {
	const rooms = [
		{
			id: 1,
			image: "/Images/apartment.jpg",
			title: "Apartment Suites",
			link: "/room/apartment-suites",
			roomType: "5021055",
			area: "56 m2",
			wifi: "Free Wifi",
			tv: "TV"

		}, {
			id: 2,
			image:  "/Images/deluxefam.jpg",
			title: "Deluxe Family Rooms",
			link: "/room/super-deluxe-family-rooms",
			roomType: "5027725",
			area: "20 m2",
			wifi: "Free Wifi",
			tv: "TV"
		}, {
			id: 3,
			image: "/Images/room5.jpg",
			title: "Family Suites",
			link: "/room/family-suites",
			roomType: "5021054",
			area: "37 m2",
			wifi: "Free Wifi",
			tv: "TV"

		}
	];

	return (
		<div className=" min-h-screen w-full bg-cover bg-center bg-no-repeat relative ">
			{/* Background image */}
			<div className=" absolute inset-0 bg-[#c19a6b]/20">
				<img className="md:flex hidden absolute left-[33%] top-18  w-[200px] lg:w-[500px] lg:h-[500px]   object-cover fliter brightness-0 opacity-20 "
					src={bg}
					alt=" background image"/>
			</div>

			{/* Background overlay */}
			<div className="absolute inset-0 bg-white/80"></div>

			{/* Content */}
			<div className="relative z-10 px-4 py-24 max-w-7xl mx-auto">
				{/* Header Section with Logo and Lines */}
				<div className="text-center mb-16">
					{/* Logo with decorative lines */}
					<div className="flex items-center justify-center mb-8">
						<div className="flex-1 h-px bg-gray-400 max-w-32"></div>
						<div className="mx-8">
							<img className="w-18 h-18 object-cover rounded-full border-2 border-gray-300 bg-[#c19a6b]"
								src={logo}
								alt="hotel logo"/>
						</div>
						<div className="flex-1 h-px bg-gray-400 max-w-32"></div>
					</div>

					<h2 className="uppercase text-2xl font-bold text-gray-800 mb-4">Alpine spring's Rooms & Suites</h2>
					<p className="text-gray-600 text-lg max-w-2xl mx-auto">
						Proactively morph optimal infomediaries rather than accurate expertise. Intrinsically progressive resources rather than resource-leveling
					</p>
				</div>

				{/* Rooms Grid */}
				<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
					{
					rooms.map((room) => (
						<div key={
								room.id
							}
							className="bg-white shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
							{/* Image Container */}
							<div className="relative group overflow-hidden w-full">
									<Link to={
												room.link
											}
											onClick={
												() => window.scrollTo(0, 0)
										}>
											
										
								<img className="w-full h-80 object-cover"
									src={
										room.image
									}
									alt={
										room.title
									}/>
									</Link>
									 

								{/* View Details Overlay */}
								<div className="absolute inset-x-0 w-full bottom-0 flex translate-y-[150px] group-hover:translate-y-0 transition-all duration-500">
									<div className="bg-gray-900 bg-opacity-20 backdrop-blur-sm border px-4 py-2 border-black flex gap-4 items-center text-white transform translate-y-0 group-hover:translate-y-0 transition-transform duration-300 w-[51%]">

										<Link to={
												room.link
											}
											onClick={
												() => window.scrollTo(0, 0)
										}>
											<div className="flex justify-between items-center gap-2 w-full">
												<span className="text-base font-semibold">View Details</span>
												<MoveRight size={24}/>
											</div>
										</Link>

									</div>
									<Link onClick={
											() => window.scrollTo(0, 0)
										}
										to={
											`/booking?&be-room=${
												room.roomType
											}`
										}
										className="border-2  w-[51%]  text-sm px-3 py-1.5 sm:px-4 sm:py-2 rounded-none bg-[#c19a6b] border-[#c19a6b] text-white transition-colors">
										Book Now
									</Link>
									{/* <button className='bg-[#c19a6b] text-white w-[51%]'>Book Now</button> */} </div>
							</div>

							{/* Room Info */}
							<div className="px-6 py-12">
								<h3 className="uppercase text-[#c19a6b] text-sm font-semibold mb-2">Luxury Room</h3>
								<h2 className="text-xl font-bold text-gray-800 mb-4 border-b-2 border-gray-200 pb-4">
									{
									room.title
								} </h2>

								{/* Icons and Text Inline */}
								<div className="flex justify-between items-center text-gray-500 ">
									{/* Area */}
									<div className="flex items-center gap-2  ">
										<Box className="text-gray-600"
											size={24}/>
										<p  className='border-r sm:pr-6 ml-2 border-gray-400 text-gray-500'>{
											room.area
										}</p>
									</div>

									{/* WiFi */}
									<div className="flex items-center gap-2">
										<Wifi className="text-gray-600"
											size={24}/>
										<p  className='border-r pr-6  ml-2 border-gray-400 text-gray-500'>{
											room.wifi
										}</p>
									</div>

									{/* TV */}
									<div className="flex items-center gap-2">
										<Monitor className="text-gray-600"
											size={24}/>
										<p  className=''>{
											room.tv
										}</p>
									</div>
							
								</div>
								
							</div>	
								<Link  onClick={
									() => window.scrollTo(0, 0)
								}
								to={
									`/booking?&be-room=${
										room.roomType
									}`
								}
								className="border-2 sm:hidden block flex justify-center items-center text-sm px-3  py-2  bg-[#c19a6b] border-[#c19a6b] text-white transition-colors">
								Book Now
							</Link>
						</div>
						
					))
				} </div>
			</div>
			
		</div>
	);
};

export default Rooms;
