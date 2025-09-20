import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getBlogPosts } from '../services/blogService';
import { BlogPost } from '../types';
import { Video, ChevronRight } from 'lucide-react';

const Tutorials: React.FC = () => {
  const [tutorialPosts, setTutorialPosts] = useState<BlogPost[]>([]);

  useEffect(() => {
    const loadPosts = async () => {
      const allPosts = await getBlogPosts();
      const tutorials = allPosts.filter(post => 
        ['tutorials', 'tips', 'beginners'].includes(post.category.toLowerCase())
      );
      setTutorialPosts(tutorials);
    };
    loadPosts();
  }, []);

  return (
    <div className="bg-boho-bg">
      <section className="py-20 px-4 sm:px-6 lg:px-8 text-center bg-stone-100">
        <h1 className="text-4xl lg:text-5xl font-bold mb-4 font-serif">Creative <span className="text-boho-primary">Tutorials</span></h1>
        <p className="text-boho-text text-lg max-w-2xl mx-auto">Learn new techniques, get inspired, and master the art of junk journaling with our step-by-step guides.</p>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {tutorialPosts.map((post) => (
              <Link to={`/blog/${post.id}`} key={post.id} className="block group">
                <article className="bg-white rounded-xl shadow-lg group-hover:shadow-xl transition-all duration-300 group-hover:scale-105 overflow-hidden h-full flex flex-col">
                  <div 
                    className="h-48 bg-stone-200 bg-cover bg-center relative flex items-center justify-center"
                    style={{ backgroundImage: `url(${post.image_url})` }}
                  >
                    <div className="absolute inset-0 bg-black/20"></div>
                    <Video className="w-16 h-16 text-white/70" />
                  </div>
                  
                  <div className="p-6 space-y-4 flex-grow flex flex-col">
                    <span className="bg-boho-secondary/20 text-boho-secondary px-2 py-1 rounded-full text-xs font-semibold w-fit">
                      {post.category}
                    </span>
                    
                    <h3 className="text-xl font-bold text-boho-text leading-tight font-serif flex-grow">
                      {post.title}
                    </h3>
                    
                    <p className="text-boho-text/90 text-sm leading-relaxed">
                      {post.excerpt}
                    </p>
                    
                    <div className="flex items-center justify-between pt-4 border-t mt-auto">
                      <span className="text-sm text-stone-500">{post.read_time}</span>
                      <span className="text-boho-primary group-hover:text-boho-secondary font-semibold text-sm inline-flex items-center">
                        View Tutorial <ChevronRight className="w-4 h-4 ml-1" />
                      </span>
                    </div>
                  </div>
                </article>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Tutorials;
