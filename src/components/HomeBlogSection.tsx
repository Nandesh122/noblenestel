import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getBlogPosts } from '../services/blogService';
import { BlogPost } from '../types';
import { ChevronRight, Calendar } from 'lucide-react';

const HomeBlogSection: React.FC = () => {
  const [recentPosts, setRecentPosts] = useState<BlogPost[]>([]);

  useEffect(() => {
    const fetchPosts = async () => {
      const allPosts = await getBlogPosts();
      setRecentPosts(allPosts.slice(0, 3));
    };
    fetchPosts();
  }, []);

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-stone-100">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6 font-serif">
            From Our <span className="text-boho-primary">Blog</span>
          </h2>
          <p className="text-boho-text text-lg max-w-2xl mx-auto">
            Get inspired with our latest articles, tutorials, and creative ideas from the world of junk journaling.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {recentPosts.map((post) => (
            <Link to={`/blog/${post.id}`} key={post.id} className="block group">
              <article className="bg-white rounded-xl shadow-lg group-hover:shadow-xl transition-all duration-300 group-hover:scale-105 overflow-hidden h-full flex flex-col">
                <div 
                  className="h-48 bg-stone-200 bg-cover bg-center"
                  style={{ backgroundImage: `url(${post.image_url})` }}
                ></div>
                <div className="p-6 space-y-4 flex-grow flex flex-col">
                  <span className="bg-boho-secondary/20 text-boho-secondary px-2 py-1 rounded-full text-xs font-semibold w-fit">
                    {post.category}
                  </span>
                  <h3 className="text-xl font-bold text-boho-text leading-tight font-serif flex-grow">
                    {post.title}
                  </h3>
                  <div className="flex items-center justify-between pt-4 border-t mt-auto">
                    <div className="flex items-center space-x-2 text-sm text-stone-500">
                      <Calendar className="w-4 h-4" />
                      <span>{new Date(post.created_at).toLocaleDateString()}</span>
                    </div>
                    <span className="text-boho-primary group-hover:text-boho-secondary font-semibold text-sm inline-flex items-center">
                      Read More <ChevronRight className="w-4 h-4 ml-1" />
                    </span>
                  </div>
                </div>
              </article>
            </Link>
          ))}
        </div>

        <div className="text-center mt-16">
          <Link to="/blog" className="bg-boho-primary text-white px-8 py-3 rounded-full font-semibold hover:bg-boho-secondary transition-all duration-300 inline-flex items-center">
            View All Posts
            <ChevronRight className="w-4 h-4 ml-2" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default HomeBlogSection;
