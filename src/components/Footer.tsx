import React from 'react';
import { Instagram, Facebook, Twitter } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  return (
    <footer className="bg-boho-secondary text-boho-bg py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-boho-bg rounded-lg flex items-center justify-center">
                <span className="text-boho-secondary font-bold text-sm">CJ</span>
              </div>
              <span className="font-bold text-xl font-serif">Creative Journals</span>
            </div>
            <p className="text-boho-bg/80 leading-relaxed">
              Bringing creativity to life through beautiful, printable junk journals. Made with love for crafters and artists worldwide.
            </p>
            <div className="pt-4">
              <p className="text-sm text-boho-bg/90 mb-2">📧 hello@creativejournals.com</p>
              <p className="text-sm text-boho-bg/90">📞 1-800-CREATIVE</p>
            </div>
          </div>
          
          <div>
            <h3 className="font-bold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2 text-boho-bg/80">
              <li><Link to="/shop" className="hover:text-white transition-colors">All Journals</Link></li>
              <li><Link to="/shop" className="hover:text-white transition-colors">New Arrivals</Link></li>
              <li><Link to="/shop" className="hover:text-white transition-colors">Best Sellers</Link></li>
              <li><Link to="/free-resources" className="hover:text-white transition-colors">Free Resources</Link></li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-bold text-lg mb-4">Support</h3>
            <ul className="space-y-2 text-boho-bg/80">
              <li><Link to="/contact" className="hover:text-white transition-colors">Contact Us</Link></li>
              <li><Link to="/faq" className="hover:text-white transition-colors">FAQ</Link></li>
              <li><Link to="/printing-guide" className="hover:text-white transition-colors">Printing Guide</Link></li>
              <li><Link to="/tutorials" className="hover:text-white transition-colors">Tutorials</Link></li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-bold text-lg mb-4">Stay Creative</h3>
            <p className="text-boho-bg/80 mb-4">Follow us for daily inspiration and new releases!</p>
            
            <div className="flex space-x-4">
              <Instagram className="w-6 h-6 text-boho-bg/80 hover:text-white cursor-pointer transition-colors" />
              <Facebook className="w-6 h-6 text-boho-bg/80 hover:text-white cursor-pointer transition-colors" />
              <Twitter className="w-6 h-6 text-boho-bg/80 hover:text-white cursor-pointer transition-colors" />
            </div>
          </div>
        </div>
        
        <div className="border-t border-boho-bg/20 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-boho-bg/90 text-sm">
            © 2025 Creative Journals. Made with ❤️ All rights reserved.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="text-boho-bg/90 hover:text-white text-sm transition-colors">Privacy Policy</a>
            <a href="#" className="text-boho-bg/90 hover:text-white text-sm transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
