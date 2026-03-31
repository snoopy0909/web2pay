import { Mail, Phone, MapPin, Send } from 'lucide-react';
import React, { useState } from 'react';
import SEO from '../components/SEO';
import { settings } from '../data';

export default function Contact() {
  const [status, setStatus] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('Message sent successfully! We will get back to you soon.');
    // Here you would typically send the form data to an API endpoint
  };

  return (
    <div className="pt-24 pb-32">
      <SEO 
        title="Contact Us | Dzine2Web"
        description="Get in touch with Dzine2Web for your website design needs. We're here to help you grow your business online."
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <h1 className="text-4xl md:text-6xl font-display font-bold text-white mb-6">Get in Touch</h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Have a question about our services or pricing? We're here to help.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Contact Info */}
          <div className="space-y-12">
            <div>
              <h2 className="text-3xl font-display font-bold text-white mb-6">Contact Information</h2>
              <p className="text-gray-400 mb-8 text-lg">
                Fill out the form and our team will get back to you within 24 hours.
              </p>
            </div>

            <div className="space-y-8">
              <div className="flex items-start">
                <div className="flex-shrink-0 w-12 h-12 glass-panel rounded-xl flex items-center justify-center mr-6">
                  <Mail className="text-blue-500 w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-white font-semibold text-lg mb-1">Email Us</h4>
                  <p className="text-gray-400">{settings.contact_email || 'hello@dzine2web.com'}</p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="flex-shrink-0 w-12 h-12 glass-panel rounded-xl flex items-center justify-center mr-6">
                  <Phone className="text-green-500 w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-white font-semibold text-lg mb-1">Call Us</h4>
                  <p className="text-gray-400">{settings.contact_phone || '+1 (555) 123-4567'}</p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="flex-shrink-0 w-12 h-12 glass-panel rounded-xl flex items-center justify-center mr-6">
                  <MapPin className="text-purple-500 w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-white font-semibold text-lg mb-1">Visit Us</h4>
                  <p className="text-gray-400 whitespace-pre-line">{settings.contact_address || '123 Web Design St, Tech City, CA 90210'}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="glass-panel p-8 md:p-12 rounded-3xl border border-white/10">
            <h3 className="text-2xl font-bold text-white mb-8">Send us a message</h3>
            
            {status && (
              <div className="bg-green-500/20 border border-green-500/50 text-green-400 px-4 py-3 rounded-xl mb-6">
                {status}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">First Name</label>
                  <input 
                    type="text" 
                    required
                    className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                    placeholder="John"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Last Name</label>
                  <input 
                    type="text" 
                    required
                    className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                    placeholder="Doe"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Email Address</label>
                <input 
                  type="email" 
                  required
                  className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                  placeholder="john@example.com"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Message</label>
                <textarea 
                  required
                  rows={4}
                  className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all resize-none"
                  placeholder="How can we help you?"
                ></textarea>
              </div>

              <button 
                type="submit" 
                className="w-full bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-xl font-bold text-lg transition-all flex items-center justify-center"
              >
                Send Message <Send className="ml-2 w-5 h-5" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
