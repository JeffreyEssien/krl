'use client';

import React, { useState } from 'react';

const Community: React.FC = () => {
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Placeholder: integrate with service like Mailchimp later
    console.log('Newsletter signup:', email);
    setIsSubmitted(true);
    setEmail('');
  };

  return (
    <section id="community" className="py-20 px-4 md:px-8 lg:px-16 bg-background">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6 tracking-tight">
          Join the KRL Family
        </h2>
        <p className="text-lg text-gray-300 mb-12 max-w-3xl mx-auto leading-relaxed">
          Be part of the urban Afrobeat movement. Connect with fans worldwide in our exclusive WhatsApp community and stay updated with fresh drops and exclusive content.
        </p>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center justify-items-center">
          {/* WhatsApp Community */}
          <div className="glass rounded-2xl p-8 max-w-md">
            <h3 className="text-2xl font-bold text-yellow mb-4">WhatsApp Fan Group</h3>
            <p className="text-gray-300 mb-6 leading-relaxed">
              Chat, share vibes, and get behind-the-scenes access.
            </p>
            <a
              href="https://chat.whatsapp.com/placeholder-link"
              target="_blank"
              rel="noopener noreferrer"
              className="glass-yellow rounded-full px-8 py-4 text-lg font-bold text-foreground w-full block hover:scale-105 transition-transform duration-300"
            >
              Join Now
            </a>
          </div>
          
          {/* Newsletter Signup */}
          <div className="glass rounded-2xl p-8 max-w-md">
            <h3 className="text-2xl font-bold text-yellow mb-4">Newsletter</h3>
            <p className="text-gray-300 mb-6 leading-relaxed">
              Get weekly updates on releases, events, and community spotlights.
            </p>
            <form onSubmit={handleNewsletterSubmit} className="space-y-4">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                required
                className="w-full px-4 py-3 rounded-xl bg-white/10 text-foreground placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow/50"
              />
              <button
                type="submit"
                className="glass-yellow rounded-full px-6 py-3 text-lg font-bold text-foreground w-full hover:scale-105 transition-transform duration-300"
              >
                {isSubmitted ? 'Joined!' : 'Sign Up'}
              </button>
              {isSubmitted && (
                <p className="text-sm text-yellow text-center">Thanks for joining!</p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Community;
