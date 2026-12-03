import { useState } from 'react';
import { BRAND_LOGO_URL } from '../data/catalog';

interface BrandLogoProps {
  alt: string;
  className?: string;
}

export function BrandLogo({ alt, className = 'w-10 h-10 rounded-full object-cover border border-light-outline-variant shrink-0' }: BrandLogoProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`${className} bg-light-primary text-light-on-primary flex items-center justify-center font-headline font-bold text-label-md select-none`}
      >
        KNC
      </div>
    );
  }

  return (
    <img
      src={BRAND_LOGO_URL}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
