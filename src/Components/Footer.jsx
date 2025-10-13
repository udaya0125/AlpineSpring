import React, {useState} from 'react';
import bg from '../Images/bg.png';
import logo from '../Images/logo.png';
import toilet from '../Images/toilet.jpg';
import dinning from '../Images/dinning.jpg';
import room4 from '../Images/room4.jpg';
import room from '../Images/room.jpg';
import balcony from '../Images/balcony.jpg';
import bg2 from '../Images/bg2.jpg'; // Added missing import
import maketrip from '../Images/makemytrip.png';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import exely from '../Images/exely.png';
import {
	Facebook,
	Instagram,
	MailIcon,
	MapPinIcon,
	PhoneCall
} from 'lucide-react';
import {PhotoProvider, PhotoView} from 'react-photo-view';
import 'react-photo-view/dist/react-photo-view.css';
import {Link} from 'react-router-dom';
import agoda from '../Images/agoda.png';
import trip from '../Images/trip.png';
import expedia from '../Images/expedia.png';
import booking from '../Images/booking.com.png';
import Slider from "react-slick";

// Slider settings - Updated for responsiveness
const settings = {
	dots: false,
	infinite: true,
	speed: 500,
	arrows: false,
	slidesToShow: 5, // Show 5 on large screens
	slidesToScroll: 1,
	autoplay: true,
	autoplaySpeed: 3000,
	responsive: [
		{
			breakpoint: 1280, // Extra large screens
			settings: {
				slidesToShow: 4,
				slidesToScroll: 1
			}
		}, {
			breakpoint: 1024, // Large screens
			settings: {
				slidesToShow: 3,
				slidesToScroll: 1
			}
		}, {
			breakpoint: 768, // Medium screens (tablets)
			settings: {
				slidesToShow: 2,
				slidesToScroll: 1
			}
		}, {
			breakpoint: 480, // Small screens (phones)
			settings: {
				slidesToShow: 3,
				slidesToScroll: 1
			}
		}
	]
};

const Footer = () => {
	const [isOverlayOpen, setIsOverlayOpen] = useState(false);
	const [selectedImage, setSelectedImage] = useState({src: '', alt: ''});

	const images = [
		{
			src: toilet,
			alt: 'Toilet area'
		},
		{
			src: dinning,
			alt: 'Dining area'
		},
		{
			src: room4,
			alt: 'Room view'
		},
		{
			src: room,
			alt: 'Bedroom'
		}, {
			src: balcony,
			alt: 'Balcony view'
		}, {
			src: bg2,
			alt: 'Hotel exterior'
		}
	];

	const handleImageClick = (src, alt) => {
		setSelectedImage({src, alt});
		setIsOverlayOpen(true);
	};

	const handleCloseOverlay = (e) => {
		if (e.target.tagName === 'BUTTON' || e.target === e.currentTarget) {
			setIsOverlayOpen(false);
		}
	};

	const handleLinkClick = () => {
		// Note: isOpen state is used but not defined in this component
		// window.scrollTo({top: 0, behavior: 'smooth'});
	};

	return (
		<>
			<div className="relative">
				{/* Partner Logos Slider Section */}
				<div className="w-full bg-[#c29d68] sm:py-4  ">

					<div className="grid grid-cols-1 md:grid-cols-2">

						<div className="s "></div>
						<div className=" px-4">
							<Slider {...settings}>
								{/* Slide Item 1 - Agoda */}
								<div className="px-2">
									<a className=" hover:text-[#c19a6b] flex justify-center" target="_blank" rel="noopener noreferrer" href="https://www.agoda.com/search?guid=d4059a6d-f4d7-4969-b292-ac017d9986ec&hotel=49684206&selectedproperty=49684206&asq=pf9xRn6pOoSSbgWeJBmzHpufa9Vwpz6XltTHq4n%2B9gNkuejfoHh9TJwc6GxspLuR8MFkhrl%2BtE7qGXm98zkYmUA7CbLE5KyNLURZU4oIfWPFjXbGpftUEOwL8AWTN8GQQipu3V37PJOHxrAmAngrIb4mv7%2FTnXfsmJKlU2YTvJEKkDMnL4g9wiFkiVcKUPLK6iSBUzdafqoX30PWZdH3s1SnbdPyUnEDiMEaTLR3H6%2FUADYcMCOH3CEWyhZrLTJoKB2BbY9j83zXYbyw48S1IrknsgTIyAs%2FC8P6AD9SMQ8%3D&tick=638877531820&locale=en-us&ckuid=d96b5c95-2d45-408c-8a37-dbf31d7ae740&prid=0&gclid=CjwKCAjwyb3DBhBlEiwAqZLe5FSYCujIXS84n90uPYdsoNRqwwwZQsDqqzde5f-N-GVRwnFcbzouEBoCwBwQAvD_BwE&currency=USD&correlationId=7d807a3d-b658-409e-bc2f-28343b066c20&analyticsSessionId=-649578705522919667&pageTypeId=1&realLanguageId=1&languageId=1&origin=NP&stateCode=P3&cid=1922893&tag=e8270226-244d-4884-85d9-8fe4141dae0b&userId=d96b5c95-2d45-408c-8a37-dbf31d7ae740&whitelabelid=1&loginLvl=0&storefrontId=3&currencyId=7&currencyCode=USD&htmlLanguage=en-us&cultureInfoName=en-us&machineName=hk-pc-2f-acm-web-user-6c566478bd-s7nfq&trafficGroupId=5&trafficSubGroupId=122&aid=82361&useFullPageLogin=true&cttp=4&isRealUser=true&mode=production&browserFamily=Chrome&cdnDomain=agoda.net&checkIn=2025-07-19&checkOut=2025-07-20&rooms=1&adults=2&children=0&priceCur=USD&los=1&textToSearch=Pokhara+Alpine+and+Springs&travellerType=1&familyMode=off&city=5733&ds=pWu2ORGKRSA1wrEs&productType=-1">
										<img className="w-16 h-16 md:w-20 md:h-20 object-cover"
											src={agoda}
											alt="Agoda"/>
									</a>
								</div>
								{/* Slide Item 2 - TripAdvisor */}
								<div className="px-2">
									<a className=" hover:text-[#c19a6b] flex justify-center" target="_blank" rel="noopener noreferrer" href="https://www.tripadvisor.com/Hotel_Review-g293891-d27137784-Reviews-Pokhara_Alpine_Springs-Pokhara_Gandaki_Zone_Western_Region.html">
										<img className="w-16 h-16 md:w-20 md:h-20 object-cover"
											src={trip}
											alt="TripAdvisor"/>
									</a>
								</div>
								{/* Slide Item 3 - Booking.com */}
								<div className="px-2">
									<a className=" hover:text-[#c19a6b] flex justify-center" target="_blank" rel="noopener noreferrer" href="https://www.booking.com/hotel/np/pokhara-alpine-and-springs.en-gb.html?aid=2311236&label=en-np-booking-desktop-UqHUjkgFPjd5YD3_ebMb2wS652796017620%3Apl%3Ata%3Ap1%3Ap2%3Aac%3Aap%3Aneg%3Afi%3Atikwd-65526620%3Alp9070019%3Ali%3Adec%3Adm&sid=2453bcf69fd5a370d753114820b727e1&all_sr_blocks=1136259809_408919673_2_1_0_261373&checkin=2025-07-25&checkout=2025-07-26&dest_id=11362598&dest_type=hotel&dist=0&group_adults=2&group_children=0&hapos=1&highlighted_blocks=1136259809_408919673_2_1_0_261373&hpos=1&matching_block_id=1136259809_408919673_2_1_0_261373&no_rooms=1&req_adults=2&req_children=0&room1=A%2CA&sb_price_type=total&sr_order=popularity&sr_pri_blocks=1136259809_408919673_2_1_0_261373_4700&srepoch=1752126325&srpvid=ed21287841f2015a&type=total&ucfs=1&">
										<img className="w-16 h-16 md:w-20 md:h-20  "
											src={booking}
											alt="Booking.com"/>
									</a>
								</div>
								{/* Slide Item 4 - Expedia */}
								<div className="px-2">
									<a className=" hover:text-[#c19a6b] flex justify-center" target="_blank" rel="noopener noreferrer" href="https://www.expedia.com/Hotel-Search?destination=Street%2015%2C%20Pokhara%2033700%2C%20Nepal&flexibility=0_DAY&d1=2025-07-11&startDate=2025-07-11&d2=2025-07-14&endDate=2025-07-14&adults=2&rooms=1&sort=RECOMMENDED&isInvalidatedDate=false&upsellingNumNightsAdded=&theme=&userIntent=&semdtl=&upsellingDiscountTypeAdded=&categorySearch=&useRewards=false">
										<img className="w-16 h-16 md:w-20 md:h-20 object-cover"
											src={expedia}
											alt="Expedia"/>
									</a>
								</div>
								{/* Slide Item 5 - MakeMyTrip */}
								<div className="px-2">
									<a className=" hover:text-[#c19a6b] flex justify-center" target="_blank" rel="noopener noreferrer" href="https://www.makemytrip.global/?cmp=SEM%7CD%7CIF%7CA2A%7CG%7CBrand%7CIF_Brand_Exact-DT%7CBrand_Exact-DT%7CRSA&gad_source=1&gad_campaignid=22331238703&gbraid=0AAAAA-8w7HGGlo_ErW8CqNFfDQAT5VDCb&gclid=CjwKCAjwg7PDBhBxEiwAf1CVuxY5Nb0rmGqgfmZy_xDbG1lC07Q-NPcCSlq9isE_IEL2gW1FjsTEnxoCGcQQAvD_BwE&cc=np">
										<img className="w-16 h-16 md:w-20 md:h-20 object-cover "
											src={maketrip}
											alt="MakeMyTrip"/>
									</a>
								</div>
								<div className="px-2">
									<div className=" hover:text-[#c19a6b] flex justify-center" >
										<Link to={
											`/booking?&be-room=${
												room.roomType
											}`
										}
																					onClick={
																						() => window.scrollTo(0, 0)
																				}>
										<img className="w-16 h-16 md:w-20 md:h-20 object-cover  "
											src={exely}
											alt="MakeMyTrip"/>
											</Link>
									</div>
								</div>
							</Slider>
						</div>
					</div>

				</div>

				{/* Footer Bottom Section */}
				<div className="bg-[#1e1e1e] w-full text-white">
					<div className="relative md:static">
						{/* Contact Info Column */}
						<div className="xl:absolute xl:top-8 md:hidden xl:block left-28 md:left-4 lg:left-26 z-20 w-full md:w-[150px] lg:w-[400px] bg-[#272727] p-4 md:p-8 mx-auto md:mx-0  md:mt-0">
							<img className='w-16 h-16'
								src={logo}
								alt="logo"/>
							<h2 className='text-white text-2xl uppercase mt-6 md:mt-12'>contact info</h2>
							<div className="w-6 h-px bg-[#c19a6b] sm:mx-0"></div>
							<div className="mt-6 md:mt-12">
								<div className="flex items-start gap-2 mt-4 md:mt-8">
									<PhoneCall className='w-5 h-5 md:w-6 md:h-6 text-[#c19a6b] mt-1 flex-shrink-0'/>
									<a className='text-gray-400 text-sm md:text-base' target="_blank" rel="noopener noreferrer" href="tel:+977 9841739700">+977 9841739700</a>
								</div>
								<div className="flex items-start gap-2 mt-4 md:mt-8">
									<MailIcon className='w-5 h-5 md:w-6 md:h-6 text-[#c19a6b] mt-1 flex-shrink-0'/>
									<a className='text-gray-400 text-sm md:text-base' target="_blank" rel="noopener noreferrer" href="mailto:info@alpinespringspkr.com">info@alpinespringspkr.com</a>
								</div>
								<div className="flex items-start gap-2 mt-4 md:mt-8">
									<MapPinIcon className='w-5 h-5 md:w-6 md:h-6 text-[#c19a6b] mt-1 flex-shrink-0'/>
									<a className='text-gray-400 text-sm md:text-base' target='_blank' rel="noopener noreferrer" href=" https://www.google.com/maps/place/Pokhara+Alpine+and+Spring+Resort/ @27.7012079,83.9886002,17z/data=!3m1!4b1!4m5!3m4!1s0x3996f8b0e5e4c3c3:0x7b1b6c9e9c5d2e6!8m2!3d27.7012079!4d83.9907899">
										Street 15, Pokhara 33700
									</a>
								</div>
							</div>
							<div className="mt-8 md:mt-12 mb-6 flex justify-start items-center gap-4 md:gap-6">
								<a href="https://www.facebook.com/alpinespringspkr " target="_blank" rel="noopener noreferrer">
									<Facebook size={20}
										className='md:size-6 w-8 h-8 md:w-10 md:h-10 text-gray-400 px-1.5 py-1.5 md:px-2 md:py-2 border border-gray-400 rounded-full'/>
								</a>
								<a href="https://www.instagram.com/alpinespringspkr/ " target="_blank" rel="noopener noreferrer">
									<Instagram size={20}
										className='md:size-6 w-8 h-8 md:w-10 md:h-10 text-gray-400 px-1.5 py-1.5 md:px-2 md:py-2 border border-gray-400 rounded-full'/>
								</a>
							</div>
						</div>

						{/* Useful Links & Gallery Section */}
						<div className="grid grid-cols-1 md:grid-cols-3 justify-center items-center gap-8 md:gap-10 lg:gap-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 md:pt-12 pb-8 md:pb-12 ">
							{/* Left Section - Contact Info */}
							<div className="col-span-1 hidden xl:block "></div>
							<div className="col-span-1 hidden md:block xl:hidden">
								<div className="bg-[#272727] p-6 md:p-8 h-full">
									<img className="w-14 h-14 md:w-16 md:h-16"
										src={logo}
										alt="Logo"/>
									<h2 className="text-white text-xl md:text-2xl uppercase mt-6">Contact Info</h2>
									<div className="w-6 h-px bg-[#c19a6b] mt-2"></div>

									<div className="mt-6 space-y-4">
										<div className="flex items-start gap-2">
											<PhoneCall className="w-5 h-5 text-[#c19a6b] mt-1 flex-shrink-0"/>
											<a className="text-gray-400 text-sm md:text-base" href="tel:+977 9841739700" target="_blank" rel="noopener noreferrer">
												+977 9841739700
											</a>
										</div>
										<div className="flex items-start gap-2">
											<MailIcon className="w-5 h-5 text-[#c19a6b] mt-1 flex-shrink-0"/>
											<a className="text-gray-400 text-sm md:text-base" href="mailto:info@alpinespringspkr.com" target="_blank" rel="noopener noreferrer">
												info@alpinespringspkr.com
											</a>
										</div>
										<div className="flex items-start gap-2">
											<MapPinIcon className="w-5 h-5 text-[#c19a6b] mt-1 flex-shrink-0"/>
											<a className="text-gray-400 text-sm md:text-base" href="https://www.google.com/maps/place/Pokhara+Alpine+and+Spring+Resort/@27.7012079,83.9886002,17z/data=!3m1!4b1!4m5!3m4!1s0x3996f8b0e5e4c3c3:0x7b1b6c9e9c5d2e6!8m2!3d27.7012079!4d83.9907899" target="_blank" rel="noopener noreferrer">
												Street 15, Pokhara 33700
											</a>
										</div>
									</div>

									<div className="mt-8 flex justify-start items-center gap-4">
										<a href="https://www.facebook.com/alpinespringspkr" target="_blank" rel="noopener noreferrer">
											<Facebook className="w-8 h-8 md:w-10 md:h-10 text-gray-400 px-2 py-2 border border-gray-400 rounded-full"/>
										</a>
										<a href="https://www.instagram.com/alpinespringspkr/" target="_blank" rel="noopener noreferrer">
											<Instagram className="w-8 h-8 md:w-10 md:h-10 text-gray-400 px-2 py-2 border border-gray-400 rounded-full"/>
										</a>
									</div>
								</div>
							</div>

							{/* Right Section - Useful Links & Gallery */}
							<div className="col-span-1 md:col-span-2 md:ml-6">
								<div className="grid grid-cols-1 sm:grid-cols-2 gap-8 md:gap-10 lg:gap-16 px-4 md:px-0">
									{/* Useful Links */}
									<div>
										<ul>
											<li>
												<h2 className="text-xl md:text-2xl font-bold text-white">Useful Links</h2>
												<div className="w-6 h-px bg-[#c19a6b] mt-1"></div>
											</li>
											<li className="text-gray-400 mt-4 hover:text-[#c19a6b] cursor-pointer text-sm md:text-base">
												<Link to="/"
													 onClick={() => window.scrollTo(0, 0)} >Home</Link>
											</li>
											<li className="text-gray-400 mt-4 hover:text-[#c19a6b] cursor-pointer text-sm md:text-base">
												<Link to="/about"
													 onClick={() => window.scrollTo(0, 0)}>About</Link>
											</li>
											<li className="text-gray-400 mt-4 hover:text-[#c19a6b] cursor-pointer text-sm md:text-base">
												<Link to="/rooms"
													 onClick={() => window.scrollTo(0, 0)}>Rooms</Link>
											</li>
											<li className="text-gray-400 mt-4 hover:text-[#c19a6b] cursor-pointer text-sm md:text-base">
												<Link to="/contact"
													 onClick={() => window.scrollTo(0, 0)}>Contact</Link>
											</li>
										</ul>
									</div>

									{/* Gallery */}
									<div className="gallery">
										<h2 className="text-xl md:text-2xl font-bold text-white">Gallery</h2>
										<div className="w-6 h-px bg-[#c19a6b] mt-1"></div>
										<div className="grid grid-cols-3 gap-2 mt-4">
											<PhotoProvider> {
												images.map((image, index) => (
													<PhotoView key={index}
														src={
															image.src
													}>
														<img src={
																image.src
															}
															alt={
																image.alt
															}
															className="w-full h-16 md:h-20 object-cover cursor-pointer rounded"
															onClick={
																() => handleImageClick(image.src, image.alt)
															}/>
													</PhotoView>
												))
											} </PhotoProvider>
										</div>
									</div>
								</div>
							</div>
						</div>
					</div>

					{/* Copyright */}
					<div className=" flex justify-end items-end xl:pr-78 md:pr-32 bg-[#161616]">
						<p className='text-xs sm:text-sm lg:text-center text-right   text-gray-400  py-6 md:py-12 px-4'>
							&copy; {
							new Date().getFullYear()
						}, Alpine Spring. All rights reserved. Crafted By{' '}
							<a target="_blank" className="font-bold hover:text-[#c19a6b]" rel="noopener noreferrer" href="https://sait.com.np/ ">
								SAIT SOLUTION NEPAL
							</a>
						</p>
					</div>
				</div>
			</div>

			{/* Image Overlay Modal */}
			{
			isOverlayOpen && (
				<div className="fixed inset-0 bg-black bg-opacity-90 z-50 flex items-center justify-center p-4"
					onClick={handleCloseOverlay}>
					<div className="relative w-full max-w-4xl">
						<img src={
								selectedImage.src
							}
							alt={
								selectedImage.alt
							}
							className="w-full h-auto max-h-[80vh] object-contain"/>
						<button className="absolute -top-3 -right-3 md:-top-4 md:-right-4 bg-white rounded-full w-8 h-8 md:w-10 md:h-10 flex items-center justify-center text-black text-xl md:text-2xl font-bold"
							onClick={
								() => setIsOverlayOpen(false)
						}>
							&times;
						</button>
					</div>
				</div>
			)
		} </>
	);
};

export default Footer;
