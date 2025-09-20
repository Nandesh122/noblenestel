import React, { useState } from 'react';
import { Gift, Download, Mail, CheckCircle } from 'lucide-react';
import { subscribeToNewsletter } from '../services/formService';
import toast from 'react-hot-toast';

const FreeResources: React.FC = () => {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await subscribeToNewsletter({ email, source: 'Free Resources Opt-in' });
      toast.success('Success! Your free kit is on its way.');
      setIsSubmitted(true);
    } catch (error) {
      toast.error('Something went wrong. Please try again.');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-boho-bg">
      <section className="py-20 px-4 sm:px-6 lg:px-8 text-center bg-stone-100">
        <h1 className="text-4xl lg:text-5xl font-bold mb-4 font-serif">
          Your Free <span className="text-boho-primary">Creative Kit</span>
        </h1>
        <p className="text-boho-text text-lg max-w-2xl mx-auto">
          Get a beautiful, exclusive mini junk journal kit delivered straight to your inbox, for free!
        </p>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow-xl overflow-hidden grid lg:grid-cols-2">
          <div className="p-8 md:p-12 flex flex-col justify-center order-2 lg:order-1">
            {isSubmitted ? (
              <div className="text-center">
                <CheckCircle className="w-16 h-16 text-boho-secondary mx-auto mb-6" />
                <h2 className="text-3xl font-bold font-serif text-boho-text mb-4">Thank You!</h2>
                <p className="text-boho-text/90 leading-relaxed">
                  Your free journal kit is on its way to your inbox. Happy crafting!
                </p>
              </div>
            ) : (
              <>
                <h2 className="text-3xl font-bold font-serif text-boho-text mb-4">Unlock Your Free Mini Journal</h2>
                <p className="text-boho-text/90 mb-8 leading-relaxed">
                  Enter your email below to receive instant access to our exclusive 'Enchanted Garden' mini journal kit.
                </p>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <input
                      type="email"
                      placeholder="Your best email address"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      className="w-full pl-10 pr-4 py-3 rounded-lg border border-stone-200 focus:border-boho-primary focus:outline-none focus:ring-2 focus:ring-boho-primary/20"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-boho-primary text-white py-3 rounded-lg font-semibold hover:bg-boho-secondary transition-all duration-300 flex items-center justify-center space-x-2 disabled:bg-stone-400"
                  >
                    <Download className="w-5 h-5" />
                    <span>{loading ? 'Sending...' : 'Download Now'}</span>
                  </button>
                </form>
                <p className="text-xs text-stone-500 mt-4 text-center">
                  We respect your privacy. No spam, ever.
                </p>
              </>
            )}
          </div>
          <div className="order-1 lg:order-2 bg-stone-100 p-8 flex flex-col justify-center">
            <div className="relative">
              <img
                src="https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://placehold.co/600x400/e7e5e4/5D544D?text=Free+Journal+Kit"
                alt="Free Journal Kit"
                className="rounded-lg shadow-lg"
              />
              <div className="absolute -top-4 -left-4 w-20 h-20 bg-boho-accent rounded-full flex items-center justify-center text-white transform -rotate-12">
                <div className="text-center leading-tight">
                  <Gift className="w-6 h-6 mx-auto" />
                  <span className="font-bold text-sm">FREE</span>
                </div>
              </div>
            </div>
            <div className="mt-8">
              <h3 className="text-xl font-bold font-serif text-boho-text mb-4">What's Inside:</h3>
              <ul className="space-y-2 text-boho-text/90">
                <li className="flex items-center"><CheckCircle className="w-4 h-4 text-boho-secondary mr-2 flex-shrink-0" /> 5 Beautifully Designed Journal Pages</li>
                <li className="flex items-center"><CheckCircle className="w-4 h-4 text-boho-secondary mr-2 flex-shrink-0" /> A Sheet of Matching Ephemera</li>
                <li className="flex items-center"><CheckCircle className="w-4 h-4 text-boho-secondary mr-2 flex-shrink-0" /> High-Resolution Printable PDF</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default FreeResources;
