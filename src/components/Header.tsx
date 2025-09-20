import React from 'react';
import { Search, Menu } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

const Header: React.FC = () => {
  const location = useLocation();

  const isActive = (path: string) => {
    return location.pathname === path;
  };

  return (
    <header className="bg-boho-bg/80 backdrop-blur-sm sticky top-0 z-50 border-b border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-boho-primary rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">CJ</span>
            </div>
            <span className="font-bold text-boho-text font-serif text-lg">Creative Journals</span>
          </Link>
          
          <nav className="hidden md:flex items-center space-x-8">
            <Link 
              to="/" 
              className={`font-medium transition-colors ${
                isActive('/') 
                  ? 'text-boho-primary' 
                  : 'text-boho-text hover:text-boho-primary'
              }`}
            >
              Home
            </Link>
            <Link 
              to="/shop" 
              className={`font-medium transition-colors ${
                isActive('/shop') 
                  ? 'text-boho-primary' 
                  : 'text-boho-text hover:text-boho-primary'
              }`}
            >
              Shop
            </Link>
            <Link 
              to="/blog" 
              className={`font-medium transition-colors ${
                isActive('/blog') 
                  ? 'text-boho-primary' 
                  : 'text-boho-text hover:text-boho-primary'
              }`}
            >
              Blog
            </Link>
            <Link 
              to="/about" 
              className={`font-medium transition-colors ${
                isActive('/about') 
                  ? 'text-boho-primary' 
                  : 'text-boho-text hover:text-boho-primary'
              }`}
            >
              About Us
            </Link>
          </nav>
          
          <div className="flex items-center space-x-4">
            <Search className="w-5 h-5 text-boho-text cursor-pointer hover:text-boho-primary" />
            <Menu className="w-5 h-5 text-boho-text cursor-pointer md:hidden" />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
