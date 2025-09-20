import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, User, Tag, ChevronRight } from 'lucide-react';
import { getBlogPosts } from '../services/blogService';
import { BlogPost } from '../types';

const Blog: React.FC = () => {
  const [blogPosts, setBlogPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadPosts = async () => {
      setLoading(true);
      const posts = await getBlogPosts();
      setBlogPosts(posts);
      setLoading(false);
    };
    loadPosts();
  }, []);

  const categories = ["All Posts", "Tutorials", "History", "Beginners", "Seasonal", "Tips", "Community"];

  const featuredPost = blogPosts[0];
  const otherPosts = blogPosts.slice(1);

  return (
    <div className="min-h-screen bg-stone-50">
      <section className="bg-stone-100 py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl lg:text-5xl font-bold mb-6 font-serif">
            Creative <span className="text-boho-primary">Blog</span>
          </h1>
          <p className="text-boho-text text-lg max-w-2xl mx-auto">
            Discover inspiration, tutorials, and tips for your junk journaling journey. 
            Join our creative community and explore the art of beautiful storytelling.
          </p>
        </div>
      </section>

      <section className="py-8 px-4 sm:px-6 lg:px-8 bg-white border-b">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <button
                key={category}
                className="px-6 py-2 rounded-full font-medium transition-all duration-300 bg-stone-200 text-stone-700 hover:bg-boho-primary/10 hover:text-boho-primary"
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {loading ? (
        <div className="flex justify-center items-center py-20">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-boho-primary"></div>
        </div>
      ) : (
        <>
          {featuredPost && (
            <section className="py-12 px-4 sm:px-6 lg:px-8">
              <div className="max-w-7xl mx-auto">
                <div className="bg-white rounded-2xl shadow-xl overflow-hidden mb-12">
                  <div className="grid lg:grid-cols-2 gap-0">
                    <div 
                      className="bg-stone-200 h-64 lg:h-auto bg-cover bg-center"
                      style={{ backgroundImage: `url(${featuredPost.image_url})` }}
                    ></div>
                    <div className="p-8 lg:p-12 flex flex-col justify-center">
                      <div className="inline-flex items-center border border-boho-accent text-boho-accent px-3 py-1 rounded-full text-sm font-semibold mb-4 w-fit">
                        Featured Post
                      </div>
                      <h2 className="text-3xl font-bold text-boho-text mb-4 font-serif">
                        {featuredPost.title}
                      </h2>
                      <p className="text-boho-text/90 mb-6 leading-relaxed">
                        {featuredPost.excerpt}
                      </p>
                      <div className="flex items-center space-x-6 text-sm text-stone-500 mb-6">
                        <div className="flex items-center space-x-2">
                          <Calendar className="w-4 h-4" />
                          <span>{new Date(featuredPost.created_at).toLocaleDateString()}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <User className="w-4 h-4" />
                          <span>{featuredPost.author}</span>
                        </div>
                        <span>{featuredPost.read_time}</span>
                      </div>
                      <Link to={`/blog/${featuredPost.id}`} className="inline-flex items-center space-x-2 bg-boho-primary text-white px-6 py-3 rounded-lg font-semibold hover:bg-boho-secondary transition-all duration-300 w-fit">
                        <span>Read Article</span>
                        <ChevronRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          )}

          <section className="pb-20 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
              <h2 className="text-3xl font-bold text-boho-text mb-8 font-serif">Latest Articles</h2>
              
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {otherPosts.map((post) => (
                  <Link to={`/blog/${post.id}`} key={post.id} className="block group">
                    <article className="bg-white rounded-xl shadow-lg group-hover:shadow-xl transition-all duration-300 group-hover:scale-105 overflow-hidden h-full flex flex-col">
                      <div 
                        className="h-48 bg-stone-200 bg-cover bg-center"
                        style={{ backgroundImage: `url(${post.image_url})` }}
                      ></div>
                      
                      <div className="p-6 space-y-4 flex-grow flex flex-col">
                        <div className="flex items-center space-x-4 text-sm text-stone-500">
                          <div className="flex items-center space-x-1">
                            <Tag className="w-4 h-4" />
                            <span className="bg-boho-secondary/20 text-boho-secondary px-2 py-1 rounded-full text-xs font-semibold">
                              {post.category}
                            </span>
                          </div>
                          <span>{post.read_time}</span>
                        </div>
                        
                        <h3 className="text-xl font-bold text-boho-text leading-tight font-serif flex-grow">
                          {post.title}
                        </h3>
                        
                        <p className="text-boho-text/90 text-sm leading-relaxed">
                          {post.excerpt}
                        </p>
                        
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
            </div>
          </section>
        </>
      )}
    </div>
  );
};

export default Blog;
