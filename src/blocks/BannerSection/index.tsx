'use client'

import cx from '@/component/cx'

export interface BannerSectionProps {
  heading?: string
  description?: string
  imageSrc?: string
  imageAlt?: string
  buttonText?: string
  buttonUrl?: string
}

export default function BannerSection({
  heading = 'Promotion Banner',
  description = 'Check out our latest offers and deals.',
  imageSrc,
  imageAlt = 'Banner image',
  buttonText = 'Learn More',
  buttonUrl = '#',
}: BannerSectionProps) {
  return (
    <section className="px-6 py-16 bg-layer-2">
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center gap-8">
        {imageSrc && (
          <div className="flex-1">
            <img src={imageSrc} alt={imageAlt} className="w-full rounded-xl" />
          </div>
        )}
        <div className={cx('flex-1 space-y-4', imageSrc ? 'text-left' : 'text-center')}>
          <h2 className="text-3xl font-bold text-text-primary">{heading}</h2>
          <p className="text-text-secondary">{description}</p>
          {buttonText && (
            <a
              href={buttonUrl}
              className="inline-block px-6 py-2.5 rounded-lg bg-brand hover:bg-brand-hover text-white font-semibold transition-colors"
            >
              {buttonText}
            </a>
          )}
        </div>
      </div>
    </section>
  )
}
