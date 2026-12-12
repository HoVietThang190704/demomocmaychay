import React from 'react';
import { ShopProvider } from '@/components/ShopContext';
import { Header } from '@/components/Header';
import { HeroCarousel } from '@/components/HeroCarousel';
import { HighlightsIntroSection } from '@/components/HighlightsIntroSection';
import { VenueCarousel } from '@/components/VenueCarousel';
import { PillarsSection } from '@/components/PillarsSection';
import { MenuOrderSection } from '@/components/MenuOrderSection';
import { PhilosophySection } from '@/components/PhilosophySection';
import { StoriesCarousel } from '@/components/StoriesCarousel';
import { Footer } from '@/components/Footer';
import { CartDrawer } from '@/components/CartDrawer';

export default function HomePage() {
  return (
    <ShopProvider>
      <Header />
      <main id="top">
        <HeroCarousel />
        <HighlightsIntroSection />
        <VenueCarousel />
        <PillarsSection />
        <MenuOrderSection />
        <PhilosophySection />
        <StoriesCarousel />
      </main>
      <Footer />
      <CartDrawer />
    </ShopProvider>
  );
}
