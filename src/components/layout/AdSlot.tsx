// src/components/layout/AdSlot.tsx
'use client';

import { useEffect, useRef } from 'react';

interface AdSlotProps {
  adSlot: string;
  format?: 'auto' | 'fluid' | 'rectangle' | 'vertical' | 'horizontal';
  responsive?: boolean;
  className?: string;
}

declare global {
  interface Window {
    adsbygoogle: any[];
  }
}

export function AdSlot({ 
  adSlot, 
  format = 'auto', 
  responsive = true,
  className = '' 
}: AdSlotProps) {
  const adRef = useRef<HTMLModElement>(null);

  useEffect(() => {
    try {
      if (typeof window !== 'undefined' && window.adsbygoogle) {
        (window.adsbygoogle = window.adsbygoogle || []).push({});
      }
    } catch (err) {
      console.error('AdSense error:', err);
    }
  }, []);

  return (
    <div className={`ad-container ${className}`}>
      <ins
        ref={adRef}
        className="adsbygoogle"
        style={{ display: 'block' }}
        data-ad-client={process.env.NEXT_PUBLIC_GOOGLE_ADSENSE_CLIENT}
        data-ad-slot={adSlot}
        data-ad-format={format}
        data-full-width-responsive={responsive.toString()}
      />
    </div>
  );
}

// Ad para sidebar (desktop)
export function SidebarAd({ adSlot }: { adSlot: string }) {
  return (
    <div className="hidden lg:block sticky top-20">
      <AdSlot 
        adSlot={adSlot} 
        format="vertical"
        className="min-h-[600px]"
      />
    </div>
  );
}

// Ad para móvil
export function MobileBannerAd({ adSlot }: { adSlot: string }) {
  return (
    <div className="lg:hidden my-6 max-w-full overflow-hidden">
      <AdSlot 
        adSlot={adSlot} 
        format="horizontal"
        className="min-h-[50px]"
      />
    </div>
  );
}
