// src/app/layout.tsx
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { SidebarAd } from '@/components/layout/AdSlot';
import Script from 'next/script';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Artes Marciales Uruguay - Encuentra tu Dojo o Escuela',
  description: 'Directorio completo de escuelas de artes marciales en Uruguay. Encuentra clases de Karate, Judo, Taekwondo, Jiu-Jitsu, Muay Thai y más.',
  keywords: 'artes marciales, uruguay, karate, judo, taekwondo, jiu-jitsu, muay thai, kung fu, montevideo',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <head>
        {/* Google AdSense */}
        <Script
          async
          src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${process.env.NEXT_PUBLIC_GOOGLE_ADSENSE_CLIENT}`}
          crossOrigin="anonymous"
          strategy="afterInteractive"
        />
      </head>
      <body className={`${inter.className} flex flex-col min-h-screen`}>
        <Header />
        
        <div className="flex-1">
          <div className="container mx-auto px-4 py-8">
            <div className="flex gap-8">
              {/* Sidebar izquierdo - Ad */}
              <aside className="hidden xl:block w-[160px] flex-shrink-0">
                <SidebarAd adSlot="1234567890" />
              </aside>

              {/* Contenido principal */}
              <main className="flex-1 min-w-0">
                {children}
              </main>

              {/* Sidebar derecho - Ad */}
              <aside className="hidden lg:block w-[300px] flex-shrink-0">
                <SidebarAd adSlot="0987654321" />
              </aside>
            </div>
          </div>
        </div>

        <Footer />
      </body>
    </html>
  );
}
