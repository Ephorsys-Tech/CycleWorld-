import './globals.css';
import type { Metadata } from 'next';
import { Inter, Playfair_Display } from 'next/font/google';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';
import SmoothScroll from '@/components/shared/SmoothScroll';
import CustomCursor from '@/components/shared/CustomCursor';
import ScrollProgress from '@/components/shared/ScrollProgress';
import PageLoader from '@/components/shared/PageLoader';


const inter = Inter({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800', '900'],
  variable: '--font-inter'
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800', '900'],
  variable: '--font-playfair'
});

export const metadata: Metadata = {
  metadataBase: new URL('http://localhost:3000'), // Adjust to your actual production domain when deploying
  title: 'CycleWorld - trusted cycle distributor and dealer in Odisha',
  description: 'CycleWorld is Odisha\'s most trusted authorised distributor of premium cycle brands including Hero, Atlas, Avon, Firefox and more. Kids cycles, MTB, Gear cycles, Electric cycles.',
  keywords: 'cycles, bicycles, Hero cycles, Atlas, Avon, Firefox, MTB, mountain bike, kids cycles, electric cycles, Odisha, Bhubaneswar, distributor',
  openGraph: {
    title: 'CycleWorld - trusted cycle distributor and dealer in Odisha',
    description: 'Odisha\'s most trusted authorised distributor of premium cycle brands since 2005.',
    images: [{ url: 'https://images.pexels.com/photos/100582/pexels-photo-100582.jpeg' }],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.variable} ${playfair.variable} font-sans bg-background text-foreground bg-dot-pattern`}>
        <SmoothScroll>
          <PageLoader />
          <CustomCursor />
          <Navbar />
          {children}
          <Footer />
          <WhatsAppButton />
          <ScrollProgress />
        </SmoothScroll>
      </body>
    </html>
  );
}
