import HeroSection from '@/components/home/HeroSection';
import BrandsMarquee from '@/components/home/BrandsMarquee';
import StatsSection from '@/components/home/StatsSection';
import FeaturedProducts from '@/components/home/FeaturedProducts';
import BrandsShowcase from '@/components/home/BrandsShowcase';
import TestimonialsSection from '@/components/home/TestimonialsSection';
import CTASection from '@/components/home/CTASection';
import MyCycle from '@/components/home/mycycle';
import LegacyBanner from '@/components/shared/LegacyBanner';

export default function Home() {
  return (
    <main>
      <HeroSection />
      <BrandsMarquee />
      <LegacyBanner />
      <StatsSection />
      <FeaturedProducts />
      <MyCycle/>
      <BrandsShowcase />
      <TestimonialsSection />
      
      <CTASection />
    </main>
  );
}
