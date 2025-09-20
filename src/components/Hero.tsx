import React from 'react';
import { Heart, Star, Paperclip, Flower2 } from 'lucide-react';
import { motion } from 'framer-motion';

const Hero: React.FC = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: 'spring',
        stiffness: 100,
      },
    },
  };

  return (
    <section className="bg-boho-bg py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="inline-flex items-center border border-boho-accent rounded-full px-4 py-2 text-sm text-boho-accent">
              <span className="mr-2">✨</span>
              Digital Junk Journals
            </div>
            
            <div className="space-y-4">
              <h1 className="text-5xl lg:text-6xl font-bold leading-tight font-serif">
                <span className="text-boho-primary">Creative</span>
                <br />
                <span className="text-boho-text">Junk Journals</span>
              </h1>
              
              <div className="flex items-center space-x-2 text-lg">
                <span className="text-boho-text">Made with</span>
                <Heart className="w-5 h-5 text-red-500 fill-current" />
              </div>
            </div>
            
            <p className="text-boho-text/90 text-lg leading-relaxed max-w-md">
              Discover our beautiful collection of printable junk journals. Perfect for crafting, scrapbooking, and creative expression. Start your journey today!
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="bg-boho-primary text-white px-8 py-3 rounded-full font-semibold hover:bg-boho-secondary transition-all duration-300">
                Shop Now
              </button>
              <button className="border border-boho-primary text-boho-primary px-8 py-3 rounded-full font-semibold hover:bg-boho-primary/10 transition-all duration-300">
                Learn More
              </button>
            </div>
            
            <div className="grid grid-cols-3 gap-8 pt-8">
              <div className="text-center">
                <div className="text-3xl font-bold text-boho-text">30+</div>
                <div className="text-sm text-boho-text/80">Digital Junk Journals</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-boho-text">1000+</div>
                <div className="text-sm text-boho-text/80">Downloads</div>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center space-x-1">
                  <span className="text-3xl font-bold text-boho-text">4.9</span>
                  <Star className="w-5 h-5 text-yellow-400 fill-current" />
                </div>
                <div className="text-sm text-boho-text/80">Average Rating</div>
              </div>
            </div>
          </div>
          
          <motion.div 
            className="relative h-[450px] lg:h-auto flex items-center justify-center"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {/* Back paper layer */}
            <motion.div 
              className="absolute w-72 h-96 bg-stone-100 rounded-2xl shadow-lg transform rotate-6 hidden lg:block"
              variants={itemVariants}
            ></motion.div>
            
            {/* Main journal page */}
            <motion.div 
              className="relative w-80 h-[420px] bg-white rounded-2xl shadow-2xl p-6 overflow-visible border border-stone-200"
              variants={itemVariants}
            >
                {/* Image with washi tape */}
                <div className="relative transform -rotate-3">
                    <img src="https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://placehold.co/300x200/B88B78/FBF9F4?text=Journey" alt="Journal page graphic" className="w-full h-auto object-cover rounded-lg shadow-md" />
                    <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-24 h-6 bg-boho-accent shadow-md flex items-center justify-center text-xs text-boho-bg font-bold tracking-wider">
                        <span>ADVENTURE</span>
                    </div>
                </div>

                {/* Text content */}
                <div className="mt-6">
                    <h3 className="font-serif text-boho-text text-xl">Notes from the Road</h3>
                    <div className="space-y-1.5 mt-2">
                        <div className="h-2 bg-stone-200 rounded-full w-full"></div>
                        <div className="h-2 bg-stone-200 rounded-full w-5/6"></div>
                        <div className="h-2 bg-stone-200 rounded-full w-full"></div>
                    </div>
                </div>
                
                {/* Ephemera */}
                <motion.div variants={itemVariants}>
                  <Paperclip className="absolute top-24 -left-4 w-8 h-8 text-stone-400 transform -rotate-90" />
                </motion.div>
                <motion.div variants={itemVariants}>
                  <Flower2 className="absolute bottom-2 -right-4 w-16 h-16 text-boho-primary/30" />
                </motion.div>

                {/* Stamp */}
                <motion.div 
                  className="absolute bottom-16 right-4 w-16 h-16 border-2 border-dashed border-boho-secondary/50 rounded-full flex items-center justify-center transform rotate-12"
                  variants={itemVariants}
                >
                    <span className="text-boho-secondary/70 text-xs font-bold uppercase">Handmade</span>
                </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
