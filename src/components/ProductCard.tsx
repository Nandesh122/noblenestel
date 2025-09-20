import React from 'react';
import { Star, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

interface ProductCardProps {
  id: number;
  title: string;
  price: number;
  image: string;
  rating?: number;
  description: string;
  category: string;
  viewMode?: 'grid' | 'list';
}

const ProductCard: React.FC<ProductCardProps> = ({ 
  id,
  title, 
  price, 
  image, 
  rating = 4.9, 
  description,
  category,
  viewMode = 'grid'
}) => {

  const formattedPrice = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(price);

  if (viewMode === 'list') {
    return (
      <Link to={`/shop/${id}`} className="block group">
        <div className="bg-white rounded-2xl shadow-lg group-hover:shadow-xl transition-all duration-300 overflow-hidden">
          <div className="grid md:grid-cols-3 gap-0">
            <div className="relative h-48 md:h-auto bg-stone-100 overflow-hidden">
              <div 
                className="absolute inset-0 bg-cover bg-center transition-transform duration-300 group-hover:scale-110"
                style={{ backgroundImage: `url(${image})`, backgroundColor: '#f5f5f4' }}
              ></div>
              <div className="absolute top-4 left-4">
                <span className="bg-boho-secondary/20 text-boho-secondary px-3 py-1 rounded-full text-xs font-semibold">
                  {category}
                </span>
              </div>
            </div>
            
            <div className="md:col-span-2 p-6 flex flex-col">
              <div className="flex-grow">
                <h3 className="font-bold text-xl text-boho-text font-serif mb-2 group-hover:text-boho-primary transition-colors">{title}</h3>
                <p className="text-boho-text/90 text-sm leading-relaxed mb-4">{description}</p>
                
                <div className="flex items-center space-x-4 text-sm text-stone-500 mb-4">
                  <span>📄 30+ Pages</span>
                  <span>•</span>
                  <span>📱 Digital Download</span>
                  <span>•</span>
                  <div className="flex items-center space-x-1">
                    <Star className="w-4 h-4 text-yellow-400 fill-current" />
                    <span>{rating}</span>
                  </div>
                </div>
              </div>
              
              <div className="flex items-end justify-between mt-auto pt-4 border-t">
                <span className="text-3xl font-bold text-boho-text">{formattedPrice}</span>
                <div className="bg-boho-primary text-white px-6 py-3 rounded-lg font-semibold group-hover:bg-boho-secondary transition-all duration-300 flex items-center justify-center">
                  <span>View Item</span>
                  <ArrowRight className="w-4 h-4 inline ml-2" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </Link>
    );
  }

  // Grid View
  return (
    <Link to={`/shop/${id}`} className="block group">
      <div className="bg-white rounded-2xl shadow-lg group-hover:shadow-xl transition-all duration-300 group-hover:scale-105 overflow-hidden h-full flex flex-col">
        <div className="relative h-56 bg-stone-100 overflow-hidden">
          <div 
            className="absolute inset-0 bg-cover bg-center transition-transform duration-300 group-hover:scale-110"
            style={{ backgroundImage: `url(${image})`, backgroundColor: '#f5f5f4' }}
          ></div>
          <div className="absolute top-4 left-4">
            <span className="bg-boho-secondary/20 text-boho-secondary px-3 py-1 rounded-full text-xs font-semibold">
              {category}
            </span>
          </div>
        </div>
        
        <div className="p-6 space-y-4 flex-grow flex flex-col">
          <div className="flex items-start justify-between">
            <h3 className="font-bold text-lg text-boho-text font-serif flex-grow pr-4">{title}</h3>
            <span className="text-2xl font-bold text-boho-text flex-shrink-0">{formattedPrice}</span>
          </div>
          
          <p className="text-boho-text/90 text-sm leading-relaxed flex-grow">{description.substring(0, 80)}...</p>
          
          <div className="flex items-center justify-between pt-4 border-t mt-auto">
            <div className="flex items-center space-x-1">
              <Star className="w-4 h-4 text-yellow-400 fill-current" />
              <span className="text-sm text-stone-600">{rating}</span>
            </div>
            <span className="text-boho-primary group-hover:text-boho-secondary font-semibold text-sm">
              View Details
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;
