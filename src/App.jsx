import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';
import Navbar from './Components/Navbar';
import Home from './Pages/Home';
import Footer from './Components/Footer';
import About from './Pages/About';
import Contact from './Pages/Contact';
import Room from './Pages/Room';
import ViewDetails from './Pages/ViewDetails';
import Booking from './Pages/Booking';
import ToptoBottom from './Components/ToptoBottom';
import Gallery from './Pages/Gallery';

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <Router>
        <Navbar />
        <ToptoBottom/>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/rooms" element={<Room />} />
          {/* Dynamic route for room details */}
<Route path="/room/:slug" element={<ViewDetails />} />
<Route path="/gallery" element={<Gallery/>} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/booking" element={<Booking/>} />
        </Routes>
        <Footer />
      </Router>
    </>
  );
}

export default App;