import React, { useState } from 'react';
import { Mail, Gift, Palette, Lightbulb } from 'lucide-react';
import { subscribeToNewsletter } from '../services/formService';
import toast from 'react-hot-toast';

const Newsletter: React.FC = () => {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await subscribeToNewsletter({ email, source: 'Homepage Newsletter' });
      toast.success('Successfully subscribed! Check your inbox.');
      setEmail('');
    } catch (error) {
      toast.error('Something went wrong. Please try again.');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-stone-100">
      <div className="max-w-4xl mx-auto text-center">
        <div className="inline-flex items-center border border-boho-accent rounded-full px-4 py-2 text-sm text-boho-accent mb-8">
          <span className="mr-2">💌</span>
          Join Our Creative Community
        </div>
        
        <h2 className="text-4xl lg:text-5xl font-bold mb-6 font-serif">
          Get <span className="text-boho-primary">Free Resources</span>
          <br />
          & Creative Inspiration
        </h2>
        
        <p className="text-boho-text text-lg mb-12 max-w-2xl mx-auto">
          Subscribe to our newsletter and receive exclusive printables, early access to new collections, and weekly creative inspiration delivered to your inbox.
        </p>
        
        <form onSubmit={handleSubmit} className="bg-boho-bg rounded-2xl p-8 mb-12 max-w-md mx-auto">
          <div className="space-y-4">
            <input
              type="email"
              placeholder="Enter your email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full px-4 py-3 rounded-lg border border-stone-200 focus:border-boho-primary focus:outline-none focus:ring-2 focus:ring-boho-primary/20"
            />
            <button 
              type="submit"
              disabled={loading}
              className="w-full bg-boho-primary text-white py-3 rounded-lg font-semibold hover:bg-boho-secondary transition-all duration-300 disabled:bg-stone-400"
            >
              {loading ? 'Subscribing...' : 'Subscribe Free'}
            </button>
          </div>
          
          <div className="flex items-center justify-center mt-4 text-sm text-stone-500">
            <span>✨ No spam, unsubscribe anytime</span>
          </div>
        </form>
        
        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-boho-bg rounded-xl p-6">
            <Gift className="w-12 h-12 text-boho-secondary mx-auto mb-4" />
            <h3 className="font-bold text-lg mb-2">Exclusive Freebies</h3>
            <p className="text-boho-text/90 text-sm">Get exclusive free printables and downloads available only to subscribers.</p>
          </div>
          
          <div className="bg-boho-bg rounded-xl p-6">
            <Palette className="w-12 h-12 text-boho-secondary mx-auto mb-4" />
            <h3 className="font-bold text-lg mb-2">Early Access</h3>
            <p className="text-boho-text/90 text-sm">Be the first to access new collections and get special member-only discounts.</p>
          </div>
          
          <div className="bg-boho-bg rounded-xl p-6">
            <Lightbulb className="w-12 h-12 text-boho-secondary mx-auto mb-4" />
            <h3 className="font-bold text-lg mb-2">Creative Tips</h3>
            <p className="text-boho-text/90 text-sm">Weekly creative inspiration and tips to enhance your junk journaling journey.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Newsletter;
