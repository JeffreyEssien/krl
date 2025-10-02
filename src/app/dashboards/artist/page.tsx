'use client';

import React, { useState } from 'react';
import type { NextPage } from 'next';

interface ArtistData {
  bio: string;
  announcements: string[];
  // Add more fields as needed
}

const ArtistDashboardPage: NextPage = () => {
  const [editingArtistId, setEditingArtistId] = useState('1'); // Placeholder; in production, from user session
  const [formData, setFormData] = useState<ArtistData>({ bio: '', announcements: [''] });
  const [successMsg, setSuccessMsg] = useState('');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleAnnouncementsChange = (index: number, value: string) => {
    const newAnn = [...formData.announcements];
    newAnn[index] = value;
    setFormData({ ...formData, announcements: newAnn });
  };

  const addAnnouncement = () => {
    setFormData({ ...formData, announcements: [...formData.announcements, ''] });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Artist update:', editingArtistId, formData);
    setSuccessMsg('Profile updated successfully!');
    // In production, POST to API route to update specific artist's JSON entry
  };

  return (
    <div className="min-h-screen bg-background text-foreground p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-8 text-center">Artist Dashboard</h1>
        <input
          type="text"
          placeholder="Your Artist ID (e.g., 1)"
          value={editingArtistId}
          onChange={(e) => setEditingArtistId(e.target.value)}
          className="w-full p-2 mb-8 rounded bg-white/10 text-foreground"
        />
        <form onSubmit={handleSubmit} className="space-y-4 p-4 glass rounded-xl">
          <textarea
            name="bio"
            placeholder="Update your bio"
            value={formData.bio}
            onChange={handleInputChange}
            className="w-full p-2 rounded bg-white/10 text-foreground"
            rows={6}
          />
          <div>
            <h3 className="text-lg font-bold mb-2">Announcements</h3>
            {formData.announcements.map((ann, index) => (
              <input
                key={index}
                type="text"
                value={ann}
                onChange={(e) => handleAnnouncementsChange(index, e.target.value)}
                placeholder={`Announcement ${index + 1}`}
                className="w-full p-2 mb-2 rounded bg-white/10 text-foreground"
              />
            ))}
            <button
              type="button"
              onClick={addAnnouncement}
              className="glass px-4 py-2 rounded text-sm"
            >
              Add Announcement
            </button>
          </div>
          <button type="submit" className="glass-yellow px-6 py-3 rounded-full font-bold w-full">
            Update Profile
          </button>
        </form>
        {successMsg && <p className="text-yellow text-center mt-4">{successMsg}</p>}
        <div className="mt-8 p-4 glass rounded-xl">
          <h3 className="text-lg font-bold">Note</h3>
          <p className="text-gray-300">For media uploads (releases, photos), integrate with cloud storage like AWS S3 in production. Current setup logs to console.</p>
        </div>
      </div>
    </div>
  );
};

export default ArtistDashboardPage;
