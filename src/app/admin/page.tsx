'use client';

import React, { useState } from 'react';
// @ts-ignore
import artistsData from '../../data/artists.json';
// @ts-ignore
import newsData from '../../data/news.json';
import type { NextPage } from 'next';

interface NewsItem {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  image: string;
  slug: string;
}

interface Artist {
  id: string;
  name: string;
  bio: string;
  photo: string;
  images: string[];
  releases: any[];
  announcements: string[];
  social: any;
}

interface Product {
  id: string;
  name: string;
  type: 'merch' | 'digital' | 'ticket';
  price: number;
  image: string;
  isPreorder: boolean;
  waitlist: boolean;
}

const AdminPage: NextPage = () => {
  const [activeTab, setActiveTab] = useState('news');
  const [formData, setFormData] = useState<any>({});

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Admin action:', activeTab, formData);
    // In production, POST to API route to update JSON
    alert('Submitted - Check console for data. API integration next.');
    setFormData({});
  };

  const editItem = (item: any) => {
    setFormData(item);
  };

  const renderNewsSection = () => (
    <div>
      <h2 className="text-2xl font-bold mb-6">Manage News</h2>
      <form onSubmit={handleSubmit} className="space-y-4 mb-8 p-4 glass rounded-xl">
        <input
          name="title"
          placeholder="News Title"
          value={formData.title || ''}
          onChange={handleInputChange}
          className="w-full p-2 rounded bg-white/10 text-foreground"
          required
        />
        <textarea
          name="excerpt"
          placeholder="Excerpt"
          value={formData.excerpt || ''}
          onChange={handleInputChange}
          className="w-full p-2 rounded bg-white/10 text-foreground"
          rows={3}
          required
        />
        <input
          name="date"
          type="date"
          value={formData.date || ''}
          onChange={handleInputChange}
          className="p-2 rounded bg-white/10 text-foreground"
          required
        />
        <input
          name="image"
          placeholder="Image URL"
          value={formData.image || ''}
          onChange={handleInputChange}
          className="w-full p-2 rounded bg-white/10 text-foreground"
          required
        />
        <input
          name="slug"
          placeholder="Slug"
          value={formData.slug || ''}
          onChange={handleInputChange}
          className="w-full p-2 rounded bg-white/10 text-foreground"
          required
        />
        <button type="submit" className="glass-yellow px-6 py-2 rounded-full font-bold">
          {formData.id ? 'Update News' : 'Add News'}
        </button>
      </form>
      <div className="space-y-4">
        {(newsData as NewsItem[]).map((item) => (
          <div key={item.id} className="p-4 glass rounded-xl flex justify-between items-center">
            <div>
              <h3 className="font-bold">{item.title}</h3>
              <p>{item.excerpt}</p>
            </div>
            <button
              onClick={() => editItem(item)}
              className="glass-yellow px-4 py-1 rounded text-sm"
            >
              Edit
            </button>
          </div>
        ))}
      </div>
    </div>
  );

  const renderArtistsSection = () => (
    <div>
      <h2 className="text-2xl font-bold mb-6">Manage Artists</h2>
      <form onSubmit={handleSubmit} className="space-y-4 mb-8 p-4 glass rounded-xl">
        <input
          name="name"
          placeholder="Artist Name"
          value={formData.name || ''}
          onChange={handleInputChange}
          className="w-full p-2 rounded bg-white/10 text-foreground"
          required
        />
        <textarea
          name="bio"
          placeholder="Bio"
          value={formData.bio || ''}
          onChange={handleInputChange}
          className="w-full p-2 rounded bg-white/10 text-foreground"
          rows={4}
          required
        />
        <input
          name="photo"
          placeholder="Main Photo URL"
          value={formData.photo || ''}
          onChange={handleInputChange}
          className="w-full p-2 rounded bg-white/10 text-foreground"
          required
        />
        <input
          name="id"
          placeholder="ID (auto-generate if empty)"
          value={formData.id || ''}
          onChange={handleInputChange}
          className="w-full p-2 rounded bg-white/10 text-foreground"
        />
        <button type="submit" className="glass-yellow px-6 py-2 rounded-full font-bold">
          {formData.id ? 'Update Artist' : 'Add Artist'}
        </button>
      </form>
      <div className="space-y-4">
        {(artistsData as Artist[]).map((artist) => (
          <div key={artist.id} className="p-4 glass rounded-xl flex justify-between items-center">
            <div>
              <h3 className="font-bold">{artist.name}</h3>
              <p className="text-sm text-gray-300">{artist.bio.substring(0, 100)}...</p>
            </div>
            <button
              onClick={() => editItem(artist)}
              className="glass-yellow px-4 py-1 rounded text-sm"
            >
              Edit
            </button>
          </div>
        ))}
      </div>
    </div>
  );

  const renderStoreSection = () => (
    <div>
      <h2 className="text-2xl font-bold mb-6">Manage Store Items</h2>
      <form onSubmit={handleSubmit} className="space-y-4 mb-8 p-4 glass rounded-xl">
        <input
          name="name"
          placeholder="Product Name"
          value={formData.name || ''}
          onChange={handleInputChange}
          className="w-full p-2 rounded bg-white/10 text-foreground"
          required
        />
        <input
          name="type"
          type="text"
          placeholder="Type (merch/digital/ticket)"
          value={formData.type || ''}
          onChange={handleInputChange}
          className="w-full p-2 rounded bg-white/10 text-foreground"
          required
        />
        <input
          name="price"
          type="number"
          placeholder="Price"
          value={formData.price || ''}
          onChange={handleInputChange}
          className="w-full p-2 rounded bg-white/10 text-foreground"
          required
        />
        <input
          name="image"
          placeholder="Image URL"
          value={formData.image || ''}
          onChange={handleInputChange}
          className="w-full p-2 rounded bg-white/10 text-foreground"
          required
        />
        <input
          name="id"
          placeholder="ID (auto-generate if empty)"
          value={formData.id || ''}
          onChange={handleInputChange}
          className="w-full p-2 rounded bg-white/10 text-foreground"
        />
        <label className="block">
          <input
            type="checkbox"
            name="isPreorder"
            checked={formData.isPreorder || false}
            onChange={(e) => setFormData({ ...formData, isPreorder: e.target.checked })}
          />
          Preorder
        </label>
        <label className="block">
          <input
            type="checkbox"
            name="waitlist"
            checked={formData.waitlist || false}
            onChange={(e) => setFormData({ ...formData, waitlist: e.target.checked })}
          />
          Waitlist
        </label>
        <button type="submit" className="glass-yellow px-6 py-2 rounded-full font-bold">
          {formData.id ? 'Update Product' : 'Add Product'}
        </button>
      </form>
      {/* List products - hard-coded for now, update when data ready */}
      <div className="space-y-4">
        {/* Dummy products list */}
        <div className="p-4 glass rounded-xl flex justify-between items-center">
          <div>
            <h3 className="font-bold">KRL T-Shirt</h3>
            <p>$25</p>
          </div>
          <button className="glass-yellow px-4 py-1 rounded text-sm">Edit</button>
        </div>
        {/* Add more as data is added */}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-background text-foreground p-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold mb-8 text-center">KRL Admin Dashboard</h1>
        <div className="flex mb-8 glass rounded-xl p-2">
          <button
            onClick={() => setActiveTab('news')}
            className={`flex-1 py-2 px-4 rounded ${activeTab === 'news' ? 'glass-yellow font-bold' : 'glass'}`}
          >
            News
          </button>
          <button
            onClick={() => setActiveTab('artists')}
            className={`flex-1 py-2 px-4 rounded ${activeTab === 'artists' ? 'glass-yellow font-bold' : 'glass'}`}
          >
            Artists
          </button>
          <button
            onClick={() => setActiveTab('store')}
            className={`flex-1 py-2 px-4 rounded ${activeTab === 'store' ? 'glass-yellow font-bold' : 'glass'}`}
          >
            Store
          </button>
        </div>
        {activeTab === 'news' && renderNewsSection()}
        {activeTab === 'artists' && renderArtistsSection()}
        {activeTab === 'store' && renderStoreSection()}
      </div>
    </div>
  );
};

export default AdminPage;
