import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useLenis } from '@/hooks/useLenis';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import CustomCursor from '@/components/CustomCursor';
import WhatsAppButton from '@/components/WhatsAppButton';
import HeroSection from '@/sections/HeroSection';
import QuoteSection from '@/sections/QuoteSection';
import ScheduleSection from '@/sections/ScheduleSection';
import GallerySection from '@/sections/GallerySection';
import TrainersSection from '@/sections/TrainersSection';
import TrialClassSection from '@/sections/TrialClassSection';
import PricingSection from '@/sections/PricingSection';
import CommunitySection from '@/sections/CommunitySection';
import ContactSection from '@/sections/ContactSection';
import { useScrollProgress } from '@/hooks/useScrollProgress';

export default function Home() {
  const progress = useScrollProgress();
  const location = useLocation();
  useLenis(true);

  // Fix navigation from internal pages: scroll to section when navigated with state
  useEffect(() => {
    const scrollTo = (location.state as { scrollTo?: string })?.scrollTo;
    if (scrollTo) {
      // Small delay to allow sections to render
      const timer = setTimeout(() => {
        const el = document.getElementById(scrollTo);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
        // Clear state so refresh doesn't re-scroll
        window.history.replaceState({}, document.title);
      }, 100);
      return () => clearTimeout(timer);
    }
  }, [location.state]);

  return (
    <div className="min-h-[100dvh] bg-background">
      <CustomCursor />
      <Header />
      
      {/* Scroll Progress - gradient colors from logo */}
      <div 
        className="fixed top-0 left-0 right-0 h-[2px] z-[60] origin-left bg-gradient-logo" 
        style={{ transform: `scaleX(${progress})` }} 
      />

      <main>
        <HeroSection />
        <QuoteSection />
        <ScheduleSection />
        <GallerySection />
        <TrainersSection />
        <TrialClassSection />
        <PricingSection />
        <CommunitySection />
        <ContactSection />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
