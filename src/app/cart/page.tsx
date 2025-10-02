'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

const products = [
  { id: '1', name: 'KRL T-Shirt (Limited Edition)', price: 25, image: '/store/tshirt.jpg' },
  { id: '2', name: 'Digital Album Download', price: 10, image: '/store/album.jpg' },
  { id: '3', name: 'VIP Concert Ticket', price: 50, image: '/store/ticket.jpg' },
  { id: '4', name: 'Exclusive Merch Bundle', price: 40, image: '/store/bundle.jpg' },
];

const Cart: React.FC = () => {
  const [cart, setCart] = useState<{ id: string; quantity: number }[]>([]);
  const [formData, setFormData] = useState({ email: '', phone: '', address: '', city: '', state: '', zip: '', country: 'Nigeria' });
  const [showSuccess, setShowSuccess] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const saved = localStorage.getItem('krl-cart');
    if (saved) {
      const parsed = JSON.parse(saved);
      setCart(Object.entries(parsed).map(([id, quantity]) => ({ id, quantity: quantity as number })));
    }
  }, []);

  const updateQuantity = (id: string, quantity: number) => {
    const newCart = cart.map(item => item.id === id ? { ...item, quantity } : item);
    setCart(newCart.filter(item => item.quantity > 0));
    localStorage.setItem('krl-cart', JSON.stringify(newCart.reduce((acc, item) => ({ ...acc, [item.id]: item.quantity }), {})));
  };

  const removeItem = (id: string) => {
    const newCart = cart.filter(item => item.id !== id);
    setCart(newCart);
    localStorage.setItem('krl-cart', JSON.stringify(newCart.reduce((acc, item) => ({ ...acc, [item.id]: item.quantity }), {})));
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleQuantityChange = (id: string, delta: number) => {
    const item = cart.find(i => i.id === id);
    if (item) {
      updateQuantity(id, item.quantity + delta);
    }
  };

  const total = cart.reduce((sum, item) => {
    const product = products.find(p => p.id === item.id);
    return sum + (product ? product.price * item.quantity : 0);
  }, 0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Order submitted:', { cart, ...formData, total });
    localStorage.removeItem('krl-cart');
    setCart([]);
    setShowSuccess(true);
    // In production, send to API/payment
  };

  if (showSuccess) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <div className="glass rounded-2xl p-8 text-center max-w-md">
          <h2 className="text-3xl font-bold text-yellow mb-4">Order Confirmed!</h2>
          <p className="text-gray-300 mb-8">Thank you for your purchase. We'll contact you at {formData.email} for delivery.</p>
          <button
            onClick={() => router.push('/')}
            className="glass-yellow rounded-full px-8 py-3 font-bold"
          >
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <div className="glass rounded-2xl p-8 text-center max-w-md">
          <h2 className="text-3xl font-bold text-foreground mb-4">Your Cart is Empty</h2>
          <p className="text-gray-300 mb-8">Start shopping!</p>
          <button
            onClick={() => router.push('/#store')}
            className="glass-yellow rounded-full px-8 py-3 font-bold"
          >
            Go to Store
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pt-16 p-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-8">Shopping Cart</h1>
        <div className="grid md:grid-cols-2 gap-8 mb-8">
          {/* Cart Summary */}
          <div className="glass rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">Order Summary</h2>
            {cart.map(item => {
              const product = products.find(p => p.id === item.id);
              if (!product) return null;
              return (
                <div key={item.id} className="flex justify-between items-center mb-4 border-b border-white/10 pb-4 last:border-b-0">
                  <div className="flex items-center">
                    <img src={product.image} alt={product.name} className="w-12 h-12 object-cover rounded mr-4" />
                    <div>
                      <p className="text-foreground font-semibold">{product.name}</p>
                      <p className="text-sm text-gray-300">Qty: {item.quantity}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-bold">${(product.price * item.quantity).toFixed(2)}</p>
                    <div className="flex space-x-1">
                      <button onClick={() => handleQuantityChange(item.id, -1)} className="text-gray-300 hover:text-yellow">-</button>
                      <span className="mx-2">{item.quantity}</span>
                      <button onClick={() => handleQuantityChange(item.id, 1)} className="text-gray-300 hover:text-yellow">+</button>
                    </div>
                    <button onClick={() => removeItem(item.id)} className="text-red-400 text-sm mt-1">Remove</button>
                  </div>
                </div>
              );
            })}
            <div className="border-t border-white/10 pt-4">
              <p className="text-lg font-bold">Total: ${total.toFixed(2)}</p>
            </div>
          </div>

          {/* Checkout Form */}
          <div className="glass rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">Delivery Details</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                type="email"
                name="email"
                placeholder="Email"
                value={formData.email}
                onChange={handleInputChange}
                className="w-full p-3 rounded-lg bg-white/10 text-foreground border border-white/20 focus:border-yellow/50 focus:outline-none"
                required
              />
              <input
                type="tel"
                name="phone"
                placeholder="Phone Number"
                value={formData.phone}
                onChange={handleInputChange}
                className="w-full p-3 rounded-lg bg-white/10 text-foreground border border-white/20 focus:border-yellow/50 focus:outline-none"
                required
              />
              <input
                type="text"
                name="address"
                placeholder="Street Address"
                value={formData.address}
                onChange={handleInputChange}
                className="w-full p-3 rounded-lg bg-white/10 text-foreground border border-white/20 focus:border-yellow/50 focus:outline-none"
                required
              />
              <div className="grid md:grid-cols-2 gap-4">
                <input
                  type="text"
                  name="city"
                  placeholder="City"
                  value={formData.city}
                  onChange={handleInputChange}
                  className="p-3 rounded-lg bg-white/10 text-foreground border border-white/20 focus:border-yellow/50 focus:outline-none"
                  required
                />
                <input
                  type="text"
                  name="state"
                  placeholder="State"
                  value={formData.state}
                  onChange={handleInputChange}
                  className="p-3 rounded-lg bg-white/10 text-foreground border border-white/20 focus:border-yellow/50 focus:outline-none"
                  required
                />
              </div>
              <input
                type="text"
                name="zip"
                placeholder="ZIP Code"
                value={formData.zip}
                onChange={handleInputChange}
                className="w-full p-3 rounded-lg bg-white/10 text-foreground border border-white/20 focus:border-yellow/50 focus:outline-none"
                required
              />
              <select
                name="country"
                value={formData.country}
                onChange={handleInputChange}
                className="w-full p-3 rounded-lg bg-white/10 text-foreground border border-white/20 focus:border-yellow/50 focus:outline-none"
                required
              >
                <option value="Nigeria">Nigeria</option>
                <option value="USA">USA</option>
                <option value="UK">UK</option>
                <option value="Other">Other</option>
              </select>
              <button type="submit" className="glass-yellow w-full py-3 rounded-lg font-bold text-lg hover:scale-105 transition-transform">
                Place Order - ${total.toFixed(2)}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
