import { Navbar } from '@/components/navbar';
import { Hero } from '@/components/sections/hero';
import { Marquee } from '@/components/sections/marquee';
import { WhyPlay } from '@/components/sections/why-play';
import { ServerStatus } from '@/components/sections/server-status';
import { Gallery } from '@/components/sections/gallery';
import { Community } from '@/components/sections/community';
import { Footer } from '@/components/sections/footer';
import { PageTransition } from '@/components/page-transition';

export default function Home() {
  return (
    <main className="relative min-h-screen w-full">
      <Navbar />
      <PageTransition>
        <Hero />
        <Marquee />
        <WhyPlay />
        <ServerStatus />
        <Gallery />
        <Community />
      </PageTransition>
      <Footer />
    </main>
  );
}
