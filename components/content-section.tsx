'use client'

import { Card } from '@/components/ui/card'
import { useInView } from 'react-intersection-observer'

interface ContentSectionProps {
  id: string
  title: string
  children: React.ReactNode
}

export function ContentSection({ id, title, children }: ContentSectionProps) {
  const { ref, inView } = useInView({
    threshold: 0.1,
    triggerOnce: true,
  })

  return (
    <section 
      ref={ref}
      id={id} 
      className={`py-20 md:py-32 scroll-mt-20 border-b border-border/50 transition-all duration-700 ${inView ? 'fade-in' : 'opacity-0'}`}
    >
      <div className="max-w-5xl mx-auto px-8">
        <h2 className="text-4xl md:text-5xl font-bold mb-12 text-foreground tracking-tight bg-gradient-to-r from-foreground to-primary bg-clip-text text-transparent">
          {title}
        </h2>
        <div className="max-w-none text-foreground space-y-6 text-lg leading-relaxed">
          {children}
        </div>
      </div>
    </section>
  )
}

export function HighlightBox({ children }: { children: React.ReactNode }) {
  const { ref, inView } = useInView({
    threshold: 0.2,
    triggerOnce: true,
  })

  return (
    <div 
      ref={ref}
      className={`bg-gradient-to-r from-primary/10 to-accent/10 border-2 border-primary/30 px-8 py-6 rounded-xl my-8 transition-all duration-700 ${inView ? 'scale-in' : 'scale-95 opacity-0'} hover:border-primary/60 hover:shadow-lg`}
    >
      <div className="text-foreground font-medium leading-relaxed">
        {children}
      </div>
    </div>
  )
}

export function TextCard({ title, children }: { title: string; children: React.ReactNode }) {
  const { ref, inView } = useInView({
    threshold: 0.2,
    triggerOnce: true,
  })

  return (
    <Card 
      ref={ref}
      className={`p-8 mb-8 border-2 border-secondary/50 bg-gradient-to-br from-card to-secondary/20 hover:border-primary/50 transition-all duration-500 cursor-pointer hover:shadow-xl hover:scale-105 ${inView ? 'slide-up' : 'translate-y-8 opacity-0'}`}
    >
      <h3 className="text-lg font-semibold text-primary mb-4">{title}</h3>
      <div className="text-muted-foreground space-y-3 leading-relaxed">
        {children}
      </div>
    </Card>
  )
}

export function BulletList({ items }: { items: string[] }) {
  const { ref, inView } = useInView({
    threshold: 0.2,
    triggerOnce: true,
  })

  return (
    <ul ref={ref} className="space-y-3 my-6 ml-6">
      {items.map((item, idx) => (
        <li 
          key={idx} 
          className={`text-foreground transition-all duration-500 ${inView ? 'slide-up' : 'translate-x-4 opacity-0'}`}
          style={{ transitionDelay: `${idx * 100}ms` }}
        >
          <span className="text-primary font-bold mr-3">✓</span>{item}
        </li>
      ))}
    </ul>
  )
}
