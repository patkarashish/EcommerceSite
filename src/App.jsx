import { useEffect, useState } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import About from './pages/About'
import Contact from './pages/Contact'
import Products from './pages/Products'
import Cart from './pages/Cart'
import Navbar from './components/Navbar'
import axios from "axios"
import Footer from './components/Footer'
import SingleProduct from './pages/SingleProduct'
import CategoryProduct from './pages/CategoryProduct'
import { useCart } from './context/CartContext'
import ProtectedRoute from './components/ProtectedRoute'

const App = () => {

  const { cartItem, setCartItem } = useCart();

  const [location, setLocation] = useState();
  const [openDropDown, setOpenDropDown] = useState(false);
  const [error, setError] = useState();

  const getLoaction = async () => {
    navigator.geolocation.getCurrentPosition(async pos => {
      const { latitude, longitude } = pos.coords

      const url = `https://nominatim.openstreetmap.org/reverse?lat=${latitude}&lon=${longitude}&format=json`
      try {
        const location = await axios.get(url);
        const exactLoaction = location.data.address
        setLocation(exactLoaction)
      }
      catch (error) {
        setError(error.message)
      }
    });
  };

  useEffect(() => {
    getLoaction();
  }, []);

  //Load Cart from local storage on initial render
  useEffect(() => {
    const storedCart = localStorage.getItem('cartItem');

    if (storedCart) {
      setCartItem(JSON.parse(storedCart));
    }
  }, []);

  //save cart to local storage whenever it changes
  useEffect(() => {
    console.log(cartItem);
    localStorage.setItem('cartItem', JSON.stringify(cartItem));
  }, [cartItem]);


  return (
    <>
      <Router>
        <Navbar location={location} getLoaction={getLoaction} openDropDown={openDropDown} setOpenDropDown={setOpenDropDown} />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route path="/products/:id" element={<SingleProduct />} />
          <Route path="/category/:category" element={<CategoryProduct />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/cart" element={<ProtectedRoute><Cart location={location} getLocation={getLoaction} /></ProtectedRoute>} />
        </Routes>
        <Footer />
      </Router>

    </>
  )
}

export default App