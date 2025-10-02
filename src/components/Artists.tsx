'use client';

import React from 'react';
import Link from 'next/link';
import artistsData from '../data/artists.json';

interface Artist {
  id: string;
  name: string;
  bio: string;
  photo: string;
  images: string[];
  releases: any[];
  announcements: string[];
  social: {
    spotify: string;
    instagram: string;
    youtube: string;
  };
}

const artists: Artist[] = artistsData as Artist[];

const Artists: React.FC = () => {
  return (
    <section id="roster" className="py-20 px-4 md:px-8 lg:px-16 bg-background">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-12 text-center tracking-tight">
          Our Artist Roster
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {artists.map((artist) => (
            <div
              key={artist.id}
              className="group glass rounded-2xl overflow-hidden text-center transform hover:scale-105 transition-all duration-300"
            >
              <div className="relative h-64 bg-gray-800 group-hover:bg-yellow/10 transition-colors">
                <img
                  src={artist.photo}
                  alt={artist.name}
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/30 group-hover:bg-black/10 transition-colors"></div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-foreground mb-3 group-hover:text-yellow">
                  {artist.name}
                </h3>
                <p className="text-sm text-gray-300 mb-6 line-clamp-3 leading-relaxed">
                  {artist.bio}
                </p>
  <Link
    href={`/artists/${artist.id}`}
    className="glass-yellow rounded-full px-6 py-3 text-base font-semibold text-foreground w-full block hover:scale-110 transition-transform duration-200"
  >
    {artist.social?.spotify ? 'View Profile & Listen' : 'View Profile'}
  </Link>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Tailwind line-clamp utility for bios */}
      <style jsx>{`
        .line-clamp-3 {
          display: -webkit-box;
          -webkit-line-clamp: 3;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
      `}</style>
    </section>
  );
};

export default Artists;
