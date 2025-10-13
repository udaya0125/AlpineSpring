import {useState} from 'react'

import Hero from '../Components/Hero'
import Rooms from '../Components/Rooms'
import Facilities from '../Components/Facilities'
import Amenitities from '../Components/Amenitities'
import Testimonials from '../Components/Testimonials'
import Nearby from '../Components/Nearby'
import Abouts from '../Components/Abouts'


function Home() {
	const [count, setCount] = useState(0)

	return (
		<>
			
			
				<Hero/>
				<Abouts/>
				<Rooms/>
				<Facilities/>
				<Amenitities/>
				<Testimonials/>
				<Nearby/>
				
        

		</>
	)
}

export default Home
