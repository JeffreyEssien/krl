'use client';

import React, { useState, useEffect } from 'react';
import { useTheme } from 'next-themes';
import Link from 'next/link';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const { theme, setTheme } = useTheme();

  useEffect(() => {
    setMounted(true);
  }, []);

  const toggleTheme = () => {
    if (theme === 'dark') {
      setTheme('light');
    } else {
      setTheme('dark');
    }
  };

  if (!mounted) {
    return (
      <nav className="fixed top-0 left-0 right-0 z-50 glass rounded-b-xl backdrop-blur-md border-b border-yellow/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-16">
          <div className="flex justify-between items-center py-4">
            <div className="text-2xl font-bold text-yellow">
              KRL
            </div>
            <div className="md:hidden">
              <button className="text-foreground">
                <span className="sr-only">Menu</span>
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </nav>
    );
  }

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass rounded-b-xl backdrop-blur-md border-b border-yellow/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-16">
        <div className="flex justify-between items-center py-4">
          <Link href="/" className="text-2xl font-bold text-yellow">
            KRL
          </Link>
          <div className="hidden md:flex space-x-8">
            <Link href="/" className="hover:text-yellow transition-colors">
              Home
            </Link>
            <Link href="#roster" className="hover:text-yellow transition-colors">
              Artists
            </Link>
            <Link href="#latest" className="hover:text-yellow transition-colors">
              Music
            </Link>
            <Link href="#store" className="hover:text-yellow transition-colors">
              Store
            </Link>
            <Link href="#news" className="hover:text-yellow transition-colors">
              News
            </Link>
            <Link href="#community" className="hover:text-yellow transition-colors">
              Community
            </Link>
            <label className="toggle-switch cursor-pointer" aria-label="Toggle theme">
              <input
                type="checkbox"
                checked={theme === 'dark'}
                onChange={toggleTheme}
              />
              <span className="toggle-slider"></span>
            </label>
          </div>
          <div className="md:hidden flex items-center space-x-4">
            <label className="toggle-switch cursor-pointer" aria-label="Toggle theme">
              <input
                type="checkbox"
                checked={theme === 'dark'}
                onChange={toggleTheme}
              />
              <span className="toggle-slider"></span>
            </label>
            <button onClick={toggleMenu} className="text-foreground">
              <span className="sr-only">Menu</span>
              <svg className={`w-6 h-6 ${isOpen ? 'hidden' : 'block'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
              <svg className={`w-6 h-6 ${isOpen ? 'block' : 'hidden'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>
        {isOpen && (
          <div className="md:hidden pb-4 space-y-2">
            <Link href="/" className="block hover:text-yellow transition-colors py-2">Home</Link>
            <Link href="#roster" className="block hover:text-yellow transition-colors py-2">Artists</Link>
            <Link href="#latest" className="block hover:text-yellow transition-colors py-2">Music</Link>
            <Link href="#store" className="block hover:text-yellow transition-colors py-2">Store</Link>
            <Link href="#news" className="block hover:text-yellow transition-colors py-2">News</Link>
            <Link href="#community" className="block hover:text-yellow transition-colors py-2">Community</Link>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
