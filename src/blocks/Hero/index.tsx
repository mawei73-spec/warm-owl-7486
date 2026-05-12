'use client'

import cx from '@/component/cx'

export interface HeroProps {
  heading?: string
  subheading?: string
  ctaText?: string
  ctaUrl?: string
  backgroundImage?: string
  backgroundColor?: string
}

export default function Hero({
  heading = 'Welcome',
  subheading = 'Your promotional landing page',
  ctaText = 'Get Started',
  ctaUrl = '#',
  backgroundImage,
  backgroundColor = 'bg-layer-2',
}: HeroProps) {
  return (
    <section
      className={cx(
        'relative flex flex-col items-center justify-center min-h-[60vh] px-6 py-20 text-center',
        !backgroundImage && backgroundColor
      )}
      style={backgroundImage ? { backgroundImage: `url(${backgroundImage})`, backgroundSize: 'cover', backgroundPosition: 'center' } : undefined}
    >
      {backgroundImage && <div className="absolute inset-0 bg-black/50" />}
      <div className="relative z-10 max-w-3xl mx-auto space-y-6 animate-fade-in">
        <h1 className="text-4xl md:text-6xl font-bold text-text-primary">{heading}</h1>
        <p className="text-lg md:text-xl text-text-secondary">{subheading}</p>
        {ctaText && (
          <a
            href={ctaUrl}
            className="inline-block px-8 py-3 rounded-lg bg-brand hover:bg-brand-hover text-white font-semibold transition-colors"
          >
            {ctaText}
          </a>
        )}
      </div>
    </section>
  )
}
