'use client';

import React from 'react';
// @ts-ignore
import releases from '../data/releases.json';

interface Release {
  id: string;
  title: string;
  artist: string;
  image: string;
  platform: 'spotify' | 'youtube';
  url: string;
}

const LatestReleases: React.FC = () => {
  const [showMore, setShowMore] = React.useState(false);

  const visibleReleases = showMore ? releases : releases.slice(0, 4);

  const mobileReleases = showMore ? releases : releases.slice(0, 1);

  return (
    <section id="latest" className="py-20 px-4 md:px-8 lg:px-16 bg-background">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-12 text-center tracking-tight">
          Latest Music & Videos
        </h2>
        <div className="md:hidden">
          <div className="flex overflow-x-auto space-x-4 pb-4 snap-x snap-mandatory">
            {mobileReleases.map((release) => (
              <div
                key={release.id}
                className="group glass rounded-2xl overflow-hidden cursor-pointer hover:scale-105 transition-all duration-300 flex-shrink-0 w-80"
              >
                <div className="relative h-48 bg-gray-800 group-hover:bg-yellow/20 transition-colors">
                  <img
                    src={release.image}
                    alt={`${release.title} cover`}
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-transparent transition-colors"></div>
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-bold text-foreground mb-1 group-hover:text-yellow truncate">
                    {release.title}
                  </h3>
                  <p className="text-sm text-gray-400 mb-4">{release.artist}</p>
                  <a
                    href={release.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="glass-yellow rounded-full px-6 py-2 text-sm font-semibold text-foreground w-full text-center block hover:scale-110 transition-transform duration-200"
                  >
                    {release.platform === 'spotify' ? 'Play on Spotify' : 'Watch on YouTube'}
                  </a>
                </div>
              </div>
            ))}
          </div>
          {releases.length > 1 && (
            <div className="text-center mt-6">
              <button
                onClick={() => setShowMore(!showMore)}
                className="glass-yellow rounded-full px-8 py-3 text-lg font-bold text-foreground hover:scale-105 transition-transform"
              >
                {showMore ? 'Show Less' : 'Show More'}
              </button>
            </div>
          )}
        </div>
        <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {visibleReleases.map((release) => (
            <div
              key={release.id}
              className="group glass rounded-2xl overflow-hidden cursor-pointer hover:scale-105 transition-all duration-300"
            >
              <div className="relative h-48 bg-gray-800 group-hover:bg-yellow/20 transition-colors">
                <img
                  src={release.image}
                  alt={`${release.title} cover`}
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-transparent transition-colors"></div>
              </div>
              <div className="p-6">
                <h3 className="text-lg font-bold text-foreground mb-1 group-hover:text-yellow truncate">
                  {release.title}
                </h3>
                <p className="text-sm text-gray-400 mb-4">{release.artist}</p>
                <a
                  href={release.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-yellow rounded-full px-6 py-2 text-sm font-semibold text-foreground w-full text-center block hover:scale-110 transition-transform duration-200"
                >
                  {release.platform === 'spotify' ? 'Play on Spotify' : 'Watch on YouTube'}
                </a>
              </div>
            </div>
          ))}
        </div>
        <div className="hidden md:flex justify-center mt-6">
          {releases.length > 4 && (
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

export default LatestReleases;
