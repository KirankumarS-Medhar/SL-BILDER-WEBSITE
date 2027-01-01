import { useState, type ImgHTMLAttributes } from 'react';
import { Building2 } from 'lucide-react';

interface SafeImageProps extends Omit<ImgHTMLAttributes<HTMLImageElement>, 'src'> {
  src: string;
  alt: string;
  variant?: 'dark' | 'light';
  wrapperClassName?: string;
}

/**
 * Resilient image loader with warm shimmer skeleton and clean architectural SVG fallback.
 */
export function SafeImage({
  src,
  alt,
  variant = 'light',
  className = '',
  wrapperClassName = '',
  loading = 'lazy',
  decoding = 'async',
  fetchPriority,
  ...props
}: SafeImageProps) {
  const [loaded, setLoaded] = useState(loading === 'eager');
  const [failed, setFailed] = useState(false);

  const shimmerClass = variant === 'dark' ? 'shimmer-warm' : 'shimmer-ivory';
  const fallbackBg =
    variant === 'dark'
      ? 'bg-[#141414] text-[#D4AE5C]/70 border border-[#D4AE5C]/20'
      : 'bg-[#EBE3D5] text-[#8E6F2D] border border-[#D4AE5C]/25';

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-2 ${fallbackBg} ${wrapperClassName} ${className}`}
      >
        <Building2 className="h-8 w-8 stroke-[1.5]" aria-hidden="true" />
        <span className="text-[11px] font-medium tracking-wider uppercase opacity-80 px-3 text-center">
          S.L. Builders
        </span>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden ${wrapperClassName}`}>
      {!loaded && (
        <div aria-hidden="true" className={`absolute inset-0 ${shimmerClass}`} />
      )}
      <img
        src={src}
        alt={alt}
        loading={loading}
        decoding={decoding}
        fetchPriority={fetchPriority}
        onLoad={() => setLoaded(true)}
        onError={() => setFailed(true)}
        className={`transition-opacity duration-300 ${
          loaded ? 'opacity-100' : 'opacity-0'
        } ${className}`}
        {...props}
      />
    </div>
  );
}
