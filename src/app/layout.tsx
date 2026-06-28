import type { Metadata } from 'next';
import './globals.css';
import { Providers } from './providers';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';

export const metadata: Metadata = {
  title: 'شياكه للملابس - أحدث الموديلات وأفضل الأسعار',
  description: 'متجر شياكه للملابس - أحدث موديلات الملابس الشبابية والأطفال بأفضل الخامات وأحسن الأسعار. بنطلونات، قمصان، تيشرتات، وكوتشيهات.',
  keywords: 'ملابس, شبابي, أطفال, بنطلونات, قمصان, تيشرتات, كوتشيهات, شياكه',
  openGraph: {
    title: 'شياكه للملابس',
    description: 'أحدث الموديلات وأفضل الخامات وأحسن الأسعار',
    locale: 'ar_EG',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ar" dir="rtl" suppressHydrationWarning>
      <body className="antialiased">
        <Providers>
          <div className="min-h-screen dark:bg-gray-900 bg-gray-50 transition-colors duration-300">
            <Navbar />
            <main>{children}</main>
            <Footer />
            <WhatsAppButton />
          </div>
        </Providers>
      </body>
    </html>
  );
}
