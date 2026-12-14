import { useState } from 'react'

export function ImageWithFallback({
  src,
  alt,
  emoji = '🍰',
  className = '',
  imgClassName = '',
  priority = false,
  grayscale = false,
}) {
  const [loaded, setLoaded] = useState(false)
  const [errored, setErrored] = useState(!src)

  return (
    <div
      className={`relative overflow-hidden bg-gradient-to-br from-amber-100 via-orange-50 to-rose-100 ${className}`}
    >
      {/* Skeleton loader while fetching image */}
      {!loaded && !errored && (
        <div
          aria-hidden="true"
          className="absolute inset-0 animate-pulse bg-gradient-to-r from-amber-100/80 via-orange-50 to-amber-100/80"
        />
      )}

      {!errored && src ? (
        <img
          src={src}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          onLoad={() => setLoaded(true)}
          onError={() => {
            setErrored(true)
            setLoaded(true)
          }}
          className={`w-full h-full object-cover transition-opacity duration-300 ${
            loaded ? 'opacity-100' : 'opacity-0'
          } ${grayscale ? 'grayscale opacity-70' : ''} ${imgClassName}`}
        />
      ) : (
        <div
          role="img"
          aria-label={alt}
          className={`w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-amber-100 via-orange-100/90 to-rose-100 select-none ${
            grayscale ? 'grayscale opacity-70' : ''
          }`}
        >
          <span className="text-4xl leading-none drop-shadow-sm" aria-hidden="true">
            {emoji}
          </span>
        </div>
      )}
    </div>
  )
}
