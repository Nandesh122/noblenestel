import React, { useState, useEffect } from 'react';
import ProductCard from './ProductCard';
import { Product } from '../types';
import { getProducts } from '../services/productService';

const ProductsSection: React.FC = () => {
  const [allProducts, setAllProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState('All Journals');

  const categories = ["All Journals", "Vintage", "Travel", "Modern", "Seasonal", "Creative", "Minimalist"];

  useEffect(() => {
    const loadProducts = async () => {
      try {
        setLoading(true);
        const products = await getProducts();
        setAllProducts(products);
      } catch (error) {
        console.error('Error loading products:', error);
      } finally {
        setLoading(false);
      }
    };
    loadProducts();
  }, []);

  const filteredProducts = allProducts.filter(product => {
    if (activeCategory === 'All Journals') {
      return true;
    }
    return product.tags?.some(tag => tag.toLowerCase() === activeCategory.toLowerCase());
  }).slice(0, 6);

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-boho-bg/50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-flex items-center border border-boho-accent rounded-full px-4 py-2 text-sm text-boho-accent mb-6">
            <span className="mr-2">✨</span>
            Digital Collection
          </div>
          
          <h2 className="text-4xl lg:text-5xl font-bold mb-6 font-serif">
            Beautiful <span className="text-boho-primary">Junk Journals</span>
          </h2>
          
          <p className="text-boho-text text-lg max-w-2xl mx-auto mb-8">
            Instant download printable journals perfect for crafting, scrapbooking, and creative expression. Each design is lovingly crafted with attention to detail.
          </p>
          
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${
                  activeCategory === category
                    ? "bg-boho-primary text-white"
                    : "bg-white text-boho-text hover:bg-boho-primary/10 hover:text-boho-primary"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
        
        {loading ? (
          <div className="flex justify-center items-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-boho-primary"></div>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map((product) => (
              <ProductCard 
                key={product.id}
                id={product.id}
                title={product.title}
                price={product.price}
                image={product.image_url}
                description={product.description}
                category={product.tags?.[0] || 'Digital'}
                rating={product.rating}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default ProductsSection;
