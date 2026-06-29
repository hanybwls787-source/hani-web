import type { Metadata } from 'next';
import './globals.css';
import { Providers } from './providers';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';
import InstallButton from '@/components/InstallButton';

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
      <head>
        <link rel="manifest" href="/manifest.json" />
        <meta name="theme-color" content="#000000" />
        <link rel="apple-touch-icon" href="/icon/icon-192x192.png" />
      </head>
      <body className="antialiased">
        <Providers>
          <div className="min-h-screen dark:bg-gray-900 bg-gray-50 transition-colors duration-300">
            <Navbar />
            <main>{children}</main>
            <Footer />
            <WhatsAppButton />
            <InstallButton />
          </div>
        </Providers>
      </body>
    </html>
  );
};