'use client'

export interface Card {
  title?: string
  description?: string
  imageSrc?: string
  imageAlt?: string
  iconSrc?: string
}

export interface CardSectionProps {
  heading?: string
  cards?: Card[]
}

export default function CardSection({
  heading = 'Features',
  cards = [
    { title: 'Fast', description: 'Lightning fast performance' },
    { title: 'Secure', description: 'Enterprise-grade security' },
    { title: 'Reliable', description: '99.9% uptime guaranteed' },
  ],
}: CardSectionProps) {
  return (
    <section className="px-6 py-16 bg-layer-1">
      <div className="max-w-5xl mx-auto">
        {heading && (
          <h2 className="text-3xl font-bold text-text-primary text-center mb-10">{heading}</h2>
        )}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {cards.map((card, index) => (
            <div
              key={index}
              className="bg-layer-2 rounded-xl p-6 space-y-3 hover:bg-layer-3 transition-colors"
            >
              {card.iconSrc && (
                <img src={card.iconSrc} alt="" className="w-12 h-12" />
              )}
              {card.imageSrc && (
                <img
                  src={card.imageSrc}
                  alt={card.imageAlt || ''}
                  className="w-full rounded-lg"
                />
              )}
              <h3 className="text-xl font-semibold text-text-primary">{card.title}</h3>
              <p className="text-text-secondary text-sm">{card.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
