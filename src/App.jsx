import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from './Components/Navbar/Navbar.jsx';
import Hero from './Components/Hero/Hero.jsx';
import Categories from './Components/Hero/Categories/Categories.jsx';
import Products from './Components/Hero/Products/Products.jsx';
import WhyChoose from './Components/WhyChoose/WhyChoose.jsx';

import SankItem from './Components/Hero/Products/SankItem.jsx';
import SankNutrition from './Components/Hero/Products/SankNutrition.jsx';
import SankGreens from './Components/Hero/Products/SankGreens.jsx';
import SankTestimonials from './Components/Hero/Products/SankTestimonials.jsx';

import Footer from './Components/Footer/Footer.jsx';

/* 🔥 ADD THIS LINE */
import './index.css';

function App() {
  return (
    <BrowserRouter>

      {/* 🔥 ADD STYLE HERE */}
      <div style={{ fontFamily: 'Poppins, sans-serif' }}>

        <Navbar />

        <Routes>

          {/* HOME */}
          <Route path="/" element={
            <>
              <Hero />
              <Categories />
              <Products />
              <WhyChoose />
              <Footer />
            </>
          } />

          {/* 🔥 CLICK HERE PAGE */}
          <Route path="/product-details" element={
            <>
              <SankItem />
              <SankNutrition />
              <SankGreens />
              <SankTestimonials />
              <Footer />
            </>
          } />

        </Routes>

      </div>

    </BrowserRouter>
  );
}

export default App;