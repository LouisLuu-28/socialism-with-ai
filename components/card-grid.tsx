'use client'

import { useInView } from 'react-intersection-observer'
import { Card } from '@/components/ui/card'

export interface GridCard {
  id: number
  title: string
  description: string
  bullets?: string[]
}

interface CardGridProps {
  cards: GridCard[]
}

export function CardGrid({ cards }: CardGridProps) {
  const { ref, inView } = useInView({
    threshold: 0.1,
    triggerOnce: true,
  })

  return (
    <div
      ref={ref}
      className="grid grid-cols-1 md:grid-cols-2 gap-6 my-12"
    >
      {cards.map((card, index) => (
        <Card
          key={card.id}
          className={`p-8 border-2 border-secondary/50 bg-gradient-to-br from-card to-secondary/20 hover:border-primary/50 hover:shadow-xl transition-all duration-500 cursor-pointer hover:scale-105 ${
            inView ? 'scale-in' : 'scale-95 opacity-0'
          }`}
          style={{ transitionDelay: `${index * 100}ms` }}
        >
          {/* Number Badge */}
          <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center mb-6">
            <span className="text-white font-bold text-xl">{card.id}</span>
          </div>

          {/* Title */}
          <h3 className="text-2xl font-bold text-foreground mb-4">
            {card.title}
          </h3>

          {/* Description */}
          <p className="text-muted-foreground mb-4 leading-relaxed">
            {card.description}
          </p>

          {/* Bullets */}
          {card.bullets && card.bullets.length > 0 && (
            <ul className="space-y-3">
              {card.bullets.map((bullet, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <span className="text-primary font-bold mt-1">●</span>
                  <span className="text-muted-foreground">{bullet}</span>
                </li>
              ))}
            </ul>
          )}
        </Card>
      ))}
    </div>
  )
}
