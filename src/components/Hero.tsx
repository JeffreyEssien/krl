'use client';

import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-background">
      {/* Video hero background */}
      <video
        autoPlay
        muted
        loop
        controls={false}
        className="absolute inset-0 w-full h-full object-cover opacity-90 z-0 pointer-events-none"
      >
        <source src="/v14044g50000d2u2tgnog65pp1s5enng.MP4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>
      
      {/* Dark overlay for text visibility */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/20 to-black/40 dark:from-black/50 dark:to-black/80 z-1"></div>
      
      {/* Parallax effect wrapper (for scroll) */}
      <div className="parallax absolute inset-0"></div>
      
      {/* Content overlay */}
      <div className="relative z-10 text-center px-4 md:px-8 max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-foreground mb-6 tracking-tight animate-fade-in">
          Kilogbede Records Ltd.
        </h1>
        <p className="text-xl md:text-2xl dark:text-white text-gray-600 mb-8 max-w-2xl mx-auto leading-relaxed">
          Join the Burti Movement
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#latest"
            className="glass-yellow rounded-full px-8 py-4 text-lg font-bold text-foreground hover:scale-105 transition-transform duration-300 border-0"
          >
            Listen Now
          </a>
          <a
            href="#community"
            className="glass rounded-full px-8 py-4 text-lg font-semibold text-foreground/80 hover:text-foreground hover:bg-white/20 transition-all duration-300 border-0"
          >
            Join Community
          </a>
        </div>
      </div>
      
      {/* Animation styles */}
      <style jsx>{`
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fade-in 1s ease-out;
        }
        
        .parallax {
          background-attachment: fixed;
          background: linear-gradient(45deg, hsl(var(--yellow-dark)), hsl(var(--background)));
          background-size: cover;
          background-position: center;
          z-index: -1;
        }
      `}</style>
    </section>
  );
};

export default Hero;
