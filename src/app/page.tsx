import Hero from '@/components/Hero';
import LatestReleases from '@/components/LatestReleases';
import Artists from '@/components/Artists';
import Community from '@/components/Community';
import Store from '@/components/Store';
import News from '@/components/News';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <>
      <Hero />
      <LatestReleases />
      <Artists />
      <Community />
      <Store />
      <News />
      <Footer />
    </>
  );
}
