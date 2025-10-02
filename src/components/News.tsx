'use client';

import React from 'react';
import Link from 'next/link';
import newsItems from '../data/news.json';

interface NewsItem {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  image: string;
  slug: string;
}

const newsItemsArray: NewsItem[] = newsItems as NewsItem[];

const News: React.FC = () => {
  const [showMore, setShowMore] = React.useState(false);

  const desktopItems = newsItemsArray.slice(0, 4);
  const allDesktopItems = showMore ? newsItemsArray : desktopItems;

  return (
    <section id="news" className="py-20 px-4 md:px-8 lg:px-16 bg-background">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-12 text-center tracking-tight">
          News & Updates
        </h2>
        <div className="md:hidden">
          <div className="flex overflow-x-auto space-x-4 pb-4 snap-x snap-mandatory">
            {newsItemsArray.slice(0, showMore ? newsItemsArray.length : 1).map((item) => (
              <div
                key={item.id}
                className="group glass rounded-2xl overflow-hidden cursor-pointer hover:border-yellow/20 transition-all duration-300 flex-shrink-0 w-80"
              >
                <div className="relative h-48 bg-gray-800">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-black/40 transition-colors"></div>
                </div>
                <div className="p-6">
                  <p className="text-xs text-gray-500 mb-2">{item.date}</p>
                  <h3 className="text-xl font-bold text-foreground leading-tight">
                    {item.title}
                  </h3>
                  <p className="text-sm text-gray-300 line-clamp-2 leading-relaxed">
                    {item.excerpt}
                  </p>
                  <Link
                    href={`/news/${item.slug}`}
                    className="glass-yellow rounded-full px-6 py-2 text-sm font-semibold text-foreground w-full text-center block hover:scale-105 transition-transform duration-200"
                  >
                    Read More
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {allDesktopItems.map((item) => (
            <div
              key={item.id}
              className="group glass rounded-2xl overflow-hidden hover:border-yellow/20 transition-all duration-300"
            >
              <div className="relative h-48 bg-gray-800">
                <img
                  src={item.image}
                  alt={item.title}
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/40 transition-colors"></div>
              </div>
              <div className="p-6">
                <p className="text-xs text-gray-500 mb-2">{item.date}</p>
                <h3 className="text-xl font-bold text-foreground mb-3 group-hover:text-yellow leading-tight">
                  {item.title}
                </h3>
                <p className="text-sm text-gray-300 mb-6 line-clamp-2 leading-relaxed">
                  {item.excerpt}
                </p>
                <Link
                  href={`/news/${item.slug}`}
                  className="glass-yellow rounded-full px-6 py-2 text-sm font-semibold text-foreground inline-block hover:scale-105 transition-transform duration-200"
                >
                  Read More
                </Link>
              </div>
            </div>
          ))}
        </div>
        <div className="hidden md:flex justify-center mt-6">
          {newsItems.length > 4 && (
            <button
              onClick={() => setShowMore(!showMore)}
              className="glass-yellow rounded-full px-8 py-3 text-lg font-bold text-foreground hover:scale-105 transition-transform"
            >
              {showMore ? 'Show Less' : 'Show More'}
            </button>
          )}
        </div>
        <div className="md:hidden text-center mt-6">
          {newsItemsArray.length > 1 && (
            <button
              onClick={() => setShowMore(!showMore)}
              className="glass-yellow rounded-full px-8 py-3 text-lg font-bold text-foreground hover:scale-105 transition-transform"
            >
              {showMore ? 'Show Less' : 'Show More'}
            </button>
          )}
        </div>
        {/* Newsletter Signup Reminder */}
        <div className="text-center mt-16 p-8 glass rounded-2xl max-w-4xl mx-auto">
          <h3 className="text-2xl font-bold text-yellow mb-4">Stay in the Loop</h3>
          <p className="text-gray-300 mb-6">Subscribe for the latest news and exclusive updates.</p>
          <a href="#community" className="glass-yellow rounded-full px-8 py-3 text-lg font-bold text-foreground inline-block">
            Sign Up Now
          </a>
        </div>
      </div>

      <style jsx>{`
        .line-clamp-2 {
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
      `}</style>
    </section>
  );
};

export default News;
