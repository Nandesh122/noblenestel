import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getBlogPostById, getBlogPosts } from '../services/blogService';
import { BlogPost } from '../types';
import { Calendar, User, Tag, ArrowLeft, ChevronRight } from 'lucide-react';

const BlogPostPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [post, setPost] = useState<BlogPost | null>(null);
  const [relatedPosts, setRelatedPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    window.scrollTo(0, 0);
    const loadData = async () => {
      if (id) {
        setLoading(true);
        const numericId = parseInt(id, 10);
        const foundPost = await getBlogPostById(numericId);
        setPost(foundPost);
        
        if (foundPost) {
          const allPosts = await getBlogPosts();
          const related = allPosts.filter(p => p.category === foundPost.category && p.id !== foundPost.id).slice(0, 2);
          setRelatedPosts(related);
        }
        setLoading(false);
      }
    };
    loadData();
  }, [id]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-boho-primary"></div>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="text-center py-40 px-4">
        <h1 className="text-4xl font-bold mb-4 font-serif text-boho-text">Post Not Found</h1>
        <p className="text-boho-text/80 mb-8">Sorry, we couldn't find the article you were looking for.</p>
        <Link to="/blog" className="inline-flex items-center bg-boho-primary text-white px-6 py-3 rounded-lg font-semibold hover:bg-boho-secondary transition-all duration-300">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Blog
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-boho-bg py-12 sm:py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <Link to="/blog" className="inline-flex items-center text-boho-text hover:text-boho-primary transition-colors font-medium">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to all articles
          </Link>
        </div>

        <article>
          <header className="mb-8">
            <div className="flex items-center space-x-4 text-sm text-stone-500 mb-4">
              <div className="flex items-center space-x-1">
                <Tag className="w-4 h-4" />
                <span className="bg-boho-secondary/20 text-boho-secondary px-2 py-1 rounded-full text-xs font-semibold">
                  {post.category}
                </span>
              </div>
              <span>•</span>
              <span>{post.read_time}</span>
            </div>
            
            <h1 className="text-4xl md:text-5xl font-bold text-boho-text font-serif mb-4 leading-tight">
              {post.title}
            </h1>
            
            <div className="flex items-center space-x-6 text-sm text-stone-500">
              <div className="flex items-center space-x-2">
                <User className="w-4 h-4" />
                <span>By {post.author}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Calendar className="w-4 h-4" />
                <span>{new Date(post.created_at).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
              </div>
            </div>
          </header>

          <div 
            className="w-full h-64 md:h-96 rounded-2xl bg-stone-200 bg-cover bg-center mb-12"
            style={{ backgroundImage: `url(${post.image_url})` }}
          ></div>

          <div 
            className="prose lg:prose-xl max-w-none text-boho-text/90 leading-relaxed"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />
        </article>

        {relatedPosts.length > 0 && (
          <div className="mt-20 border-t border-stone-200 pt-12">
            <h2 className="text-3xl font-bold text-boho-text mb-8 font-serif">Related Articles</h2>
            <div className="grid md:grid-cols-2 gap-8">
              {relatedPosts.map(relatedPost => (
                <Link to={`/blog/${relatedPost.id}`} key={relatedPost.id} className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden block group">
                  <div className="h-48 bg-stone-200 bg-cover bg-center" style={{ backgroundImage: `url(${relatedPost.image_url})` }}></div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-boho-text leading-tight font-serif mb-2">
                      {relatedPost.title}
                    </h3>
                    <p className="text-boho-text/90 text-sm leading-relaxed mb-4">
                      {relatedPost.excerpt}
                    </p>
                    <span className="inline-flex items-center text-boho-primary font-semibold text-sm group-hover:text-boho-secondary">
                      Read More <ChevronRight className="w-4 h-4 ml-1" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default BlogPostPage;
