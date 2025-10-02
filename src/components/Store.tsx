'use client';

import React, { useState, useEffect } from 'react';
import products from '../data/products.json'; /* Note: No products.json, so hardcoded assumed */

interface Product {
  id: string;
  name: string;
  type: 'merch' | 'digital' | 'ticket';
  price: number;
  image: string;
  isPreorder: boolean;
  waitlist: boolean;
}

const productsArray: Product[] = (products as Product[]) || [];

const Store: React.FC = () => {
  const [cart, setCart] = useState<{ [key: string]: number }>({});
  const [activeTab, setActiveTab] = useState<'all' | 'merch' | 'digital' | 'ticket'>('all');
  const [showMore, setShowMore] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('krl-cart');
    if (saved) {
      setCart(JSON.parse(saved));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('krl-cart', JSON.stringify(cart));
  }, [cart]);

  const addToCart = (id: string) => {
    setCart((prev) => ({ ...prev, [id]: (prev[id] || 0) + 1 }));
  };

  const joinWaitlist = (id: string) => {
    alert(`Joined waitlist for ${productsArray.find(p => p.id === id)?.name}`);
  };

  const cartCount = Object.values(cart).reduce((a, b) => a + b, 0);

  const filteredProducts = activeTab === 'all' ? productsArray : productsArray.filter(p => p.type === activeTab);

  const visibleProducts = showMore ? filteredProducts : filteredProducts.slice(0, 4);

  return (
    <section id="store" className="py-20 px-4 md:px-8 lg:px-16 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground tracking-tight">
            Official Store
          </h2>
          <div className="relative">
            <a href="/cart" className="glass rounded-full p-3 hover:bg-white/10 transition-colors">
              <span className="text-2xl">🛒</span>
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-yellow text-black rounded-full h-6 w-6 flex items-center justify-center text-xs font-bold">
                  {cartCount}
                </span>
              )}
            </a>
          </div>
        </div>

        {/* Category Tabs */}
        <div className="flex space-x-4 mb-8 overflow-x-auto pb-2">
          {['all', 'merch', 'digital', 'ticket'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab as any)}
              className={`px-6 py-2 rounded-full transition-all ${activeTab === tab ? 'glass-yellow font-bold' : 'glass hover:bg-white/10'}`}
              style={{ minWidth: '100px' }}
            >
              {tab === 'all' ? 'All' : tab === 'digital' ? 'Digital Media' : tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>

        <div className="md:hidden">
          <div className="flex overflow-x-auto space-x-4 pb-4 snap-x snap-mandatory">
            {filteredProducts.map((product) => (
              <div
                key={product.id}
                className="group glass rounded-2xl overflow-hidden hover-pop flex-shrink-0 w-80"
              >
                <div className="relative h-48 bg-gray-800 group-hover:bg-yellow-light/20 transition-colors">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors"></div>
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-bold text-foreground mb-2 truncate">
                    {product.name}
                  </h3>
                  <p className="text-sm text-gray-400 mb-4">${product.price}</p>
                  <p className="text-xs text-yellow bg-black/20 py-1 px-2 rounded mb-4">
                    {product.type.toUpperCase()}
                  </p>
                  {product.isPreorder ? (
                    <button
                      onClick={() => addToCart(product.id)}
                      className="glass-yellow rounded-full px-6 py-3 text-sm font-semibold text-foreground w-full block hover:scale-110 transition-transform duration-200"
                    >
                      Preorder Now
                    </button>
                  ) : product.waitlist ? (
                    <button
                      onClick={() => joinWaitlist(product.id)}
                      className="glass rounded-full px-6 py-3 text-sm font-semibold text-foreground w-full block bg-yellow-dark/20 hover:bg-yellow-dark/30 transition-colors duration-200"
                    >
                      Join Waitlist
                    </button>
                  ) : (
                    <button
                      onClick={() => addToCart(product.id)}
                      className="glass-yellow rounded-full px-6 py-3 text-sm font-semibold text-foreground w-full block hover:scale-110 transition-transform duration-200"
                    >
                      Add to Cart
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {visibleProducts.map((product) => (
            <div
              key={product.id}
              className="group glass rounded-2xl overflow-hidden hover-pop"
            >
              <div className="relative h-48 bg-gray-800 group-hover:bg-yellow-light/20 transition-colors">
                <img
                  src={product.image}
                  alt={product.name}
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors"></div>
              </div>
              <div className="p-6">
                <h3 className="text-lg font-bold text-foreground mb-2 truncate">
                  {product.name}
                </h3>
                <p className="text-sm text-gray-400 mb-4">${product.price}</p>
                <p className="text-xs text-yellow bg-black/20 py-1 px-2 rounded mb-4">
                  {product.type.toUpperCase()}
                </p>
                {product.isPreorder ? (
                  <button
                    onClick={() => addToCart(product.id)}
                    className="glass-yellow rounded-full px-6 py-3 text-sm font-semibold text-foreground w-full block hover:scale-110 transition-transform duration-200"
                  >
                    Preorder Now
                  </button>
                ) : product.waitlist ? (
                  <button
                    onClick={() => joinWaitlist(product.id)}
                    className="glass rounded-full px-6 py-3 text-sm font-semibold text-foreground w-full block bg-yellow-dark/20 hover:bg-yellow-dark/30 transition-colors duration-200"
                  >
                    Join Waitlist
                  </button>
                ) : (
                  <button
                    onClick={() => addToCart(product.id)}
                    className="glass-yellow rounded-full px-6 py-3 text-sm font-semibold text-foreground w-full block hover:scale-110 transition-transform duration-200"
                  >
                    Add to Cart
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
        <div className="hidden md:flex justify-center mt-6">
          {filteredProducts.length > 4 && (
            <button
              onClick={() => setShowMore(!showMore)}
              className="glass-yellow rounded-full px-8 py-3 text-lg font-bold text-foreground hover:scale-105 transition-transform"
            >
              {showMore ? 'Show Less' : 'Show More'}
            </button>
          )}
        </div>
      </div>
    </section>
  );
};

export default Store;
