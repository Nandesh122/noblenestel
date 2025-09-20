import React from 'react';
import { Download, Palette, Printer, Heart } from 'lucide-react';

const AboutSection: React.FC = () => {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6 font-serif">
            What are <span className="text-boho-secondary">Junk Journals?</span>
          </h2>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          <div className="space-y-6">
            <div className="bg-stone-100 rounded-2xl p-8">
              <h3 className="text-2xl font-bold text-boho-text mb-4 font-serif">Creative Journal Art</h3>
              <p className="text-boho-text/90 leading-relaxed mb-4">
                Junk journals are handmade books created from repurposed and found materials. They're a delightful mix of art journal, scrapbook, and mixed media creation. Each page tells a story through layers, textures, and creative elements.
              </p>
              <p className="text-boho-text/90 leading-relaxed">
                Our digital junk journals give you beautiful pages to print at home, making it easy to start your creative journey. Perfect for art journaling, planning, memory keeping, and creative expression.
              </p>
            </div>
          </div>
          
          <div className="border-2 border-dashed border-boho-accent/50 rounded-2xl p-8">
            <div className="space-y-4">
              <div className="bg-white rounded-lg p-4">
                <div className="text-lg font-semibold text-boho-text mb-2 font-serif">"Today was magical! ✨"</div>
                <div className="h-2 bg-gradient-to-r from-boho-accent/50 to-boho-primary/50 rounded mb-2"></div>
                <div className="space-y-1">
                  <div className="h-1 bg-gray-200 rounded w-full"></div>
                  <div className="h-1 bg-gray-200 rounded w-3/4"></div>
                  <div className="h-1 bg-gray-200 rounded w-1/2"></div>
                </div>
              </div>
              <div className="flex space-x-2">
                <div className="w-8 h-8 bg-boho-primary/50 rounded-full"></div>
                <div className="w-8 h-8 bg-boho-secondary/50 rounded-full"></div>
                <div className="w-8 h-8 bg-boho-accent/50 rounded-full"></div>
                <div className="w-8 h-8 bg-amber-500/50 rounded-full"></div>
              </div>
            </div>
          </div>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="text-center">
            <div className="w-16 h-16 bg-boho-secondary/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Download className="w-8 h-8 text-boho-secondary" />
            </div>
            <h3 className="text-xl font-bold text-boho-text mb-2">Instant Download</h3>
            <p className="text-boho-text/90 text-sm">Get your journals immediately after purchase. No waiting, start creating right away!</p>
          </div>
          
          <div className="text-center">
            <div className="w-16 h-16 bg-boho-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Palette className="w-8 h-8 text-boho-primary" />
            </div>
            <h3 className="text-xl font-bold text-boho-text mb-2">Hand-Crafted Designs</h3>
            <p className="text-boho-text/90 text-sm">Each journal is lovingly designed with attention to detail and artistic flair.</p>
          </div>
          
          <div className="text-center">
            <div className="w-16 h-16 bg-boho-accent/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Printer className="w-8 h-8 text-boho-accent" />
            </div>
            <h3 className="text-xl font-bold text-boho-text mb-2">Print & Create</h3>
            <p className="text-boho-text/90 text-sm">High-quality PDFs ready to print at home or your local print shop.</p>
          </div>
          
          <div className="text-center">
            <div className="w-16 h-16 bg-amber-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Heart className="w-8 h-8 text-amber-600" />
            </div>
            <h3 className="text-xl font-bold text-boho-text mb-2">Perfect for Gifting</h3>
            <p className="text-boho-text/90 text-sm">Create beautiful handmade gifts for friends and family who love crafting.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
