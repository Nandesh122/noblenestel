import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Product } from '../types';
import { getProductById, getProducts } from '../services/productService';
import { ShoppingCart, Star, Share2, ArrowLeft } from 'lucide-react';
import ProductCard from '../components/ProductCard';

const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [product, setProduct] = useState<Product | null>(null);
  const [relatedProducts, setRelatedProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [mainImage, setMainImage] = useState<string>('');

  useEffect(() => {
    window.scrollTo(0, 0);
    const loadProductData = async () => {
      setLoading(true);
      if (id) {
        const numericId = parseInt(id, 10);
        const fetchedProduct = await getProductById(numericId);
        setProduct(fetchedProduct);

        if (fetchedProduct) {
          setMainImage(fetchedProduct.image_url);
          // Fetch related products
          const allProducts = await getProducts();
          const related = allProducts
            .filter(p => p.id !== numericId && p.tags?.some(tag => fetchedProduct.tags?.includes(tag)))
            .slice(0, 3);
          setRelatedProducts(related.length > 0 ? related : allProducts.filter(p => p.id !== numericId).slice(0, 3));
        }
      }
      setLoading(false);
    };

    loadProductData();
  }, [id]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen bg-boho-bg">
        <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-boho-primary"></div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="text-center py-40 px-4 bg-boho-bg">
        <h1 className="text-4xl font-bold mb-4 font-serif text-boho-text">Product Not Found</h1>
        <p className="text-boho-text/80 mb-8">Sorry, we couldn't find the product you were looking for.</p>
        <Link to="/shop" className="inline-flex items-center bg-boho-primary text-white px-6 py-3 rounded-lg font-semibold hover:bg-boho-secondary transition-all duration-300">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Shop
        </Link>
      </div>
    );
  }

  const formattedPrice = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(product.price);
  const images = [product.image_url]; // Simplified for now

  return (
    <div className="bg-boho-bg py-12 sm:py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <Link to="/shop" className="inline-flex items-center text-boho-text hover:text-boho-primary transition-colors font-medium">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Shop
          </Link>
        </div>

        <div className="grid md:grid-cols-2 gap-12 lg:gap-16">
          {/* Image Gallery */}
          <div>
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden mb-4">
              <img src={mainImage} alt={product.title} className="w-full h-auto object-cover aspect-square" />
            </div>
            {images.length > 1 && (
              <div className="grid grid-cols-4 gap-4">
                {images.map((img, index) => (
                  <div 
                    key={index}
                    onClick={() => setMainImage(img)}
                    className={`rounded-lg overflow-hidden cursor-pointer border-2 ${mainImage === img ? 'border-boho-primary' : 'border-transparent'}`}
                  >
                    <img src={img} alt={`${product.title} thumbnail ${index + 1}`} className="w-full h-auto object-cover aspect-square" />
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Product Details */}
          <div className="space-y-6">
            <div>
              <span className="bg-boho-secondary/20 text-boho-secondary px-3 py-1 rounded-full text-xs font-semibold uppercase">
                {product.tags?.[0] || 'Digital'}
              </span>
              <h1 className="text-4xl lg:text-5xl font-bold text-boho-text font-serif mt-4 mb-2">{product.title}</h1>
              <div className="flex items-center space-x-4">
                <span className="text-4xl font-bold text-boho-primary">{formattedPrice}</span>
                <div className="flex items-center space-x-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className={`w-5 h-5 ${i < Math.round(product.rating) ? 'text-yellow-400 fill-current' : 'text-stone-300'}`} />
                  ))}
                  <span className="text-sm text-stone-600 ml-1">({product.rating})</span>
                </div>
              </div>
            </div>

            <p className="text-boho-text/90 leading-relaxed text-lg">{product.description}</p>

            <div className="bg-stone-100 rounded-lg p-4 space-y-3">
              <div className="flex items-center text-sm text-boho-text"><span className="font-semibold w-32">Type:</span> Digital Download</div>
              <div className="flex items-center text-sm text-boho-text"><span className="font-semibold w-32">Format:</span> High-Quality PDF</div>
              <div className="flex items-center text-sm text-boho-text"><span className="font-semibold w-32">Pages:</span> 30+</div>
              <div className="flex items-center text-sm text-boho-text"><span className="font-semibold w-32">Availability:</span> Instant Access</div>
            </div>

            <div className="pt-4">
              <a
                href={product.etsy_url}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-boho-primary text-white px-8 py-4 rounded-lg font-semibold hover:bg-boho-secondary transition-all duration-300 flex items-center justify-center space-x-2 text-lg"
              >
                <ShoppingCart className="w-5 h-5" />
                <span>Buy on Etsy</span>
              </a>
            </div>

            <div className="flex items-center space-x-4 pt-4 border-t border-stone-200">
              <span className="text-sm font-semibold text-boho-text">Share:</span>
              <div className="flex space-x-3">
                <a href="#" className="w-8 h-8 flex items-center justify-center bg-stone-200 text-stone-600 rounded-full hover:bg-boho-primary hover:text-white transition-colors"><Share2 className="w-4 h-4" /></a>
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="mt-20 border-t border-stone-200 pt-16">
            <h2 className="text-3xl font-bold text-boho-text mb-8 font-serif text-center">You Might Also Like</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {relatedProducts.map((relatedProduct) => (
                <ProductCard
                  key={relatedProduct.id}
                  id={relatedProduct.id}
                  title={relatedProduct.title}
                  price={relatedProduct.price}
                  image={relatedProduct.image_url}
                  description={relatedProduct.description}
                  category={relatedProduct.tags?.[0] || 'Digital'}
                  rating={relatedProduct.rating}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductDetail;
