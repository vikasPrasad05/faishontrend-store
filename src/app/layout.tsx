import type { Metadata, Viewport } from 'next';
import './globals.css';
import { ShopProvider } from '@/context/ShopContext';
import MainHeader from '@/components/header/MainHeader';
import Footer from '@/components/footer/Footer';
import BookMyPartsChatWidget from '@/components/chat/BookMyPartsChatWidget';
import CartDrawer from '@/components/cart/CartDrawer';
import QuickViewModal from '@/components/product/QuickViewModal';
import ToastContainer from '@/components/ui/ToastContainer';

export const viewport: Viewport = {
  themeColor: '#e9e9e9',
};

export const metadata: Metadata = {
  title: 'FaishonTrend | Menswear, Knitwear, Shirts & Denim',
  description:
    'A considered edit of breathable cotton polos, textured overshirts, casual jackets, and straight-cut denim designed for everyday wear.',
  keywords: [
    'menswear',
    'polo shirts',
    'casual shirts',
    'linen overshirts',
    'denim jeans',
    'jackets',
    'knitwear',
    'FaishonTrend India',
  ],
  authors: [{ name: 'FaishonTrend India' }],
  openGraph: {
    title: 'FaishonTrend | Menswear & Apparel',
    description:
      'Considered silhouettes crafted in breathable cotton, linen, and fine knitwear.',
    siteName: 'FaishonTrend',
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
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400&family=Inter:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen flex flex-col bg-[#f5f3ee] text-[#333333] antialiased selection:bg-[#1a1a1a] selection:text-[#f5f3ee]">
        {/* Accessibility Skip Links */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:bg-[#1a1a1a] focus:text-[#f5f3ee] focus:px-4 focus:py-2 focus:text-xs"
        >
          Skip to content
        </a>
        <a
          href="#footer-navigation"
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-36 focus:z-[100] focus:bg-[#1a1a1a] focus:text-[#f5f3ee] focus:px-4 focus:py-2 focus:text-xs"
        >
          Skip to footer navigation
        </a>

        <ShopProvider>
          <MainHeader />
          <main id="main-content" className="flex-1 pb-16 md:pb-0">
            {children}
          </main>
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
