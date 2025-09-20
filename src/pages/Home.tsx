import React from 'react';
import Hero from '../components/Hero';
import ProductsSection from '../components/ProductsSection';
import Newsletter from '../components/Newsletter';
import AboutSection from '../components/AboutSection';
import HomeBlogSection from '../components/HomeBlogSection';

const Home: React.FC = () => {
  return (
    <>
      <Hero />
      <ProductsSection />
      <AboutSection />
      <HomeBlogSection />
      <Newsletter />
    </>
  );
};

export default Home;
