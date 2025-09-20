import React, { useState } from 'react';
import { Mail, Phone, MapPin } from 'lucide-react';
import { submitContactForm } from '../services/formService';
import toast from 'react-hot-toast';

const ContactUs: React.FC = () => {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await submitContactForm(formData);
      toast.success('Message sent! We will get back to you soon.');
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch (error) {
      toast.error('Failed to send message. Please try again.');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-boho-bg">
      <section className="py-20 px-4 sm:px-6 lg:px-8 text-center bg-stone-100">
        <h1 className="text-4xl lg:text-5xl font-bold mb-4 font-serif">Get in <span className="text-boho-primary">Touch</span></h1>
        <p className="text-boho-text text-lg max-w-2xl mx-auto">We'd love to hear from you! Whether you have a question, feedback, or just want to say hello, feel free to reach out.</p>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12">
          <div className="bg-white p-8 rounded-2xl shadow-lg">
            <h2 className="text-3xl font-bold font-serif text-boho-text mb-6">Send Us a Message</h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-boho-text mb-2">Full Name</label>
                <input type="text" id="name" value={formData.name} onChange={handleChange} required className="w-full px-4 py-3 rounded-lg border border-stone-200 focus:border-boho-primary focus:outline-none focus:ring-2 focus:ring-boho-primary/20" />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-boho-text mb-2">Email Address</label>
                <input type="email" id="email" value={formData.email} onChange={handleChange} required className="w-full px-4 py-3 rounded-lg border border-stone-200 focus:border-boho-primary focus:outline-none focus:ring-2 focus:ring-boho-primary/20" />
              </div>
              <div>
                <label htmlFor="subject" className="block text-sm font-medium text-boho-text mb-2">Subject</label>
                <input type="text" id="subject" value={formData.subject} onChange={handleChange} required className="w-full px-4 py-3 rounded-lg border border-stone-200 focus:border-boho-primary focus:outline-none focus:ring-2 focus:ring-boho-primary/20" />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-boho-text mb-2">Message</label>
                <textarea id="message" rows={5} value={formData.message} onChange={handleChange} required className="w-full px-4 py-3 rounded-lg border border-stone-200 focus:border-boho-primary focus:outline-none focus:ring-2 focus:ring-boho-primary/20"></textarea>
              </div>
              <button type="submit" disabled={loading} className="w-full bg-boho-primary text-white py-3 rounded-lg font-semibold hover:bg-boho-secondary transition-all duration-300 disabled:bg-stone-400">
                {loading ? 'Sending...' : 'Send Message'}
              </button>
            </form>
          </div>
          <div className="space-y-8">
            <h2 className="text-3xl font-bold font-serif text-boho-text">Contact Information</h2>
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-boho-secondary/10 rounded-xl flex items-center justify-center">
                  <Mail className="w-6 h-6 text-boho-secondary" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-boho-text">Email Us</h3>
                  <p className="text-boho-text/90">hello@creativejournals.com</p>
                  <p className="text-sm text-stone-500">We'll get back to you within 24 hours.</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-boho-primary/10 rounded-xl flex items-center justify-center">
                  <Phone className="w-6 h-6 text-boho-primary" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-boho-text">Call Us</h3>
                  <p className="text-boho-text/90">1-800-CREATIVE</p>
                  <p className="text-sm text-stone-500">Mon-Fri, 9am - 5pm EST</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-boho-accent/10 rounded-xl flex items-center justify-center">
                  <MapPin className="w-6 h-6 text-boho-accent" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-boho-text">Our Studio</h3>
                  <p className="text-boho-text/90">123 Craft Lane, Creativity City, USA</p>
                  <p className="text-sm text-stone-500">We're a digital-first company.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactUs;
