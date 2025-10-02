import { notFound } from 'next/navigation';
import { readFileSync } from 'fs';
import { join } from 'path';

const artistsPath = join(process.cwd(), 'src/data/artists.json');

interface Artist {
  id: string;
  name: string;
  bio: string;
  photo: string;
  images: string[];
  releases: Array<{
    title: string;
    type: string;
    url: string;
    embed?: string;
  }>;
  announcements: string[];
  social: {
    spotify?: string;
    instagram?: string;
  };
}

import Footer from '../../../components/Footer';

function getArtists(): Artist[] {
  const data = readFileSync(artistsPath, 'utf-8');
  return JSON.parse(data) as Artist[];
}

export async function generateStaticParams() {
  const artists = getArtists();
  return artists.map((artist) => ({
    id: artist.id,
  }));
}

export default async function ArtistPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  const artists = getArtists();
  const artist = artists.find((a) => a.id === id);

  if (!artist) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-background pt-20">
      {/* Hero/Header */}
      <section className="relative h-[70vh] bg-gradient-to-b from-black to-black/80 flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-70"
          style={{ backgroundImage: `url(${artist.photo})` }}
        ></div>
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-4">
            {artist.name}
          </h1>
          <p className="text-xl text-gray-300">Afrobeat Sensation</p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-16 py-16">
        {/* Bio */}
        <section className="glass rounded-2xl p-8 mb-16">
          <h2 className="text-3xl font-bold text-foreground mb-6">Bio</h2>
          <p className="text-lg text-gray-300 leading-relaxed">{artist.bio}</p>
        </section>

        {/* Releases */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-foreground mb-8 text-center">Latest Releases</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {artist.releases.map((release, index) => (
              <div key={index} className="glass rounded-2xl p-6 text-center group">
                <h3 className="text-xl font-bold text-foreground mb-4 group-hover:text-yellow">
                  {release.title}
                </h3>
                {release.embed ? (
                  <iframe
                    src={release.embed}
                    className="w-full h-64 rounded-lg"
                    allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                  />
                ) : (
                  <a
                    href={release.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="glass-yellow rounded-full px-6 py-3 text-lg font-bold text-foreground block mx-auto w-fit hover:scale-105 transition-transform"
                  >
                    Listen / Watch
                  </a>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Photo Gallery */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-foreground mb-8 text-center">Gallery</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {artist.images.map((img, index) => (
              <div
                key={index}
                className="glass rounded-xl overflow-hidden group cursor-pointer hover:scale-105 transition-transform"
              >
                <img
                  src={img}
                  alt={`${artist.name} photo ${index + 1}`}
                  className="w-full h-64 object-cover group-hover:opacity-80 transition-opacity"
                />
              </div>
            ))}
          </div>
        </section>

        {/* Announcements */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-foreground mb-6">Upcoming</h2>
          <div className="space-y-4">
            {artist.announcements.map((ann, index) => (
              <div key={index} className="glass p-4 rounded-xl">
                <p className="text-gray-300">{ann}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Social Links */}
        <section className="text-center">
          <h2 className="text-3xl font-bold text-foreground mb-6">Follow {artist.name}</h2>
          <div className="flex justify-center gap-6 flex-wrap">
            {artist.social.spotify && (
              <a
                href={artist.social.spotify}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-yellow rounded-full px-8 py-4 text-lg font-bold text-foreground hover:scale-110 transition-transform"
              >
                Spotify
              </a>
            )}
            {artist.social.instagram && (
              <a
                href={artist.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="glass rounded-full px-8 py-4 text-lg font-semibold text-foreground hover:bg-white/20 transition-colors"
              >
                Instagram
              </a>
            )}
          </div>
        </section>
      </div>

      <Footer />
    </div>
  );
}
