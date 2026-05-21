'use client'

import { useEffect, useState } from 'react'

export function Hero() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-background via-background to-secondary/5 py-32 md:py-48">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl opacity-50"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl opacity-50"></div>
      </div>

      <div className="max-w-5xl mx-auto px-8 relative z-10">
        <div className="space-y-12 text-center">
          <div className={`transition-all duration-1000 ${isVisible ? 'fade-in' : 'opacity-0'}`}>
            <h1 className="text-5xl md:text-7xl font-bold text-balance leading-tight tracking-tight text-foreground mb-4">
              Tư tưởng Hồ Chí Minh
            </h1>
            <h2 className="text-3xl md:text-4xl font-semibold text-primary">
              về Chủ Nghĩa Xã Hội
            </h2>
          </div>

          <p className={`text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed font-light transition-all duration-1000 delay-300 ${isVisible ? 'fade-in' : 'opacity-0'}`}>
            Khám phá con đường quá độ, kiên định mục tiêu và linh hoạt phương tiện trong thời đại trí tuệ nhân tạo
          </p>

          <div className={`flex gap-4 justify-center flex-wrap pt-8 transition-all duration-1000 delay-500 ${isVisible ? 'scale-in' : 'opacity-0'}`}>
            <a 
              href="#intro" 
              className="px-8 py-4 bg-gradient-to-r from-primary to-accent text-primary-foreground rounded-lg hover:shadow-lg hover:scale-105 transition-all duration-300 font-semibold text-sm glow-effect"
            >
              Bắt đầu đọc
            </a>
            <a 
              href="#theory" 
              className="px-8 py-4 border-2 border-primary text-primary rounded-lg hover:bg-primary/5 hover:scale-105 transition-all duration-300 font-semibold text-sm"
            >
              Cơ sở lý thuyết
            </a>
          </div>

          {/* Scroll indicator */}
          <div className={`flex justify-center pt-12 transition-all duration-1000 delay-700 ${isVisible ? 'slide-up' : 'translate-y-8 opacity-0'}`}>
            <div className="animate-bounce">
              <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
