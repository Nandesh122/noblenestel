import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Shop from './pages/Shop';
import Blog from './pages/Blog';
import AboutUs from './pages/AboutUs';
import BlogPost from './pages/BlogPost';
import ProductDetail from './pages/ProductDetail';
import ContactUs from './pages/ContactUs';
import FAQ from './pages/FAQ';
import PrintingGuide from './pages/PrintingGuide';
import Tutorials from './pages/Tutorials';
import FreeResources from './pages/FreeResources';

function App() {
  return (
    <Router>
      <Toaster position="bottom-right" toastOptions={{
        className: 'font-sans',
        style: {
          background: '#5D544D',
          color: '#FBF9F4',
        },
      }} />
      <div className="min-h-screen bg-boho-bg font-sans text-boho-text">
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/shop/:id" element={<ProductDetail />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:id" element={<BlogPost />} />
          <Route path="/about" element={<AboutUs />} />
          <Route path="/contact" element={<ContactUs />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/printing-guide" element={<PrintingGuide />} />
          <Route path="/tutorials" element={<Tutorials />} />
          <Route path="/free-resources" element={<FreeResources />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
