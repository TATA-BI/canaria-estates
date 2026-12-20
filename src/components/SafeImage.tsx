import {useState} from 'react';
import {Compass} from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  loading?: 'eager' | 'lazy';
  fallbackLabel?: string;
}

export function SafeImage({
  src,
  alt,
  className = '',
  loading = 'lazy',
  fallbackLabel,
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#23201D] via-[#1B1917] to-[#121110] text-[#C69B6D]/80 ${className}`}
      >
        <Compass className="h-7 w-7 stroke-[1.25] mb-3 opacity-70" aria-hidden="true" />
        {fallbackLabel && (
          <span className="font-serif text-lg tracking-wide text-[#F5F2EC]/80 px-4 text-center">
            {fallbackLabel}
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
