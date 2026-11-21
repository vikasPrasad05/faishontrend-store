import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';
import { ShopProvider } from '@/context/ShopContext';
import MainHeader from '@/components/header/MainHeader';
import Footer from '@/components/footer/Footer';
import BookMyPartsChatWidget from '@/components/chat/BookMyPartsChatWidget';
import CartDrawer from '@/components/cart/CartDrawer';
import QuickViewModal from '@/components/product/QuickViewModal';
import ToastContainer from '@/components/ui/ToastContainer';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'IndusPro Tools & Machinery | Industrial Tools, Power Tools & MRO Superstore',
  description:
    'Buy heavy-duty angle grinders, rotary hammers, saws, silent air compressors, welding machines, hand tools and ISI safety gear with 100% GST input tax credit and fast pan-India delivery.',
  keywords: [
    'industrial tools',
    'power tools',
    'angle grinder',
    'air compressor',
    'welding machine',
    'makita tools',
    'bosch professional',
    'dewalt heavy duty',
    'stanley spanners',
    'safety shoes ISI',
    'MRO supplies India',
  ],
  authors: [{ name: 'IndusPro Tools & Machinery India' }],
  openGraph: {
    title: 'IndusPro Tools & Machinery | India\'s Industrial MRO Store',
    description:
      'Direct OEM procurement of genuine industrial tools, machinery spares, and safety equipment with GST invoicing.',
    siteName: 'IndusPro Tools & Machinery',
    locale: 'en_IN',
    type: 'website',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Rubik+Dirt&family=Black+Ops+One&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen flex flex-col bg-slate-50 text-slate-900 antialiased">
        <ShopProvider>
          <MainHeader />
          <main className="flex-1 pb-16 md:pb-0">{children}</main>
          <Footer />
          <BookMyPartsChatWidget />
          <CartDrawer />
          <QuickViewModal />
          <ToastContainer />
        </ShopProvider>
      </body>
    </html>
  );
}
