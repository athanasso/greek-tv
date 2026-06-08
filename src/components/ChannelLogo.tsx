'use client';

import { useState } from 'react';

interface ChannelLogoProps {
  src: string;
  alt: string;
  fallbackText: string;
}

export default function ChannelLogo({ src, alt, fallbackText }: ChannelLogoProps) {
  const [hasError, setHasError] = useState(false);

  // If no source is provided or the image fails to load, immediately show text avatar
  if (hasError || !src) {
    return (
      <div className="w-full h-full bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center rounded-lg shadow-inner">
        <span className="text-4xl font-black text-primary/60 tracking-tighter uppercase drop-shadow-sm">
          {fallbackText}
        </span>
      </div>
    );
  }

  return (
    <img 
      src={src} 
      alt={alt}
      // w-full h-full ensures the container doesn't collapse
      // object-scale-down guarantees it will never stretch (blur) a tiny image, but will shrink large ones
      className="w-full h-full p-2 object-scale-down drop-shadow-md"
      loading="lazy"
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
    />
  );
}
