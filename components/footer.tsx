'use client'

import { useInView } from 'react-intersection-observer'

export function Footer() {
  const { ref, inView } = useInView({
    threshold: 0.2,
    triggerOnce: true,
  })

  return (
    <footer className="bg-gradient-to-b from-background to-secondary/5 border-t border-primary/10 py-20 md:py-24">
      <div 
        ref={ref}
        className="max-w-5xl mx-auto px-8"
      >
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          <div className={`transition-all duration-700 ${inView ? 'fade-in' : 'opacity-0'}`}>
            <h3 className="font-semibold text-sm text-primary mb-4 uppercase tracking-widest">Về bài viết</h3>
            <p className="text-sm text-muted-foreground leading-relaxed hover:text-foreground transition-colors duration-300">
              Tìm hiểu sâu về tư tưởng Hồ Chí Minh và ứng dụng của nó trong thời đại hiện đại.
            </p>
          </div>
          <div className={`transition-all duration-700 delay-100 ${inView ? 'fade-in' : 'opacity-0'}`}>
            <h3 className="font-semibold text-sm text-primary mb-4 uppercase tracking-widest">Các phần chính</h3>
            <ul className="text-sm text-muted-foreground space-y-2">
              <li><a href="#intro" className="hover:text-primary hover:translate-x-1 transition-all duration-200 inline-block">Đặt vấn đề</a></li>
              <li><a href="#theory" className="hover:text-primary hover:translate-x-1 transition-all duration-200 inline-block">Cơ sở lý thuyết</a></li>
              <li><a href="#application" className="hover:text-primary hover:translate-x-1 transition-all duration-200 inline-block">Bối cảnh vận dụng</a></li>
              <li><a href="#solutions" className="hover:text-primary hover:translate-x-1 transition-all duration-200 inline-block">Giải pháp</a></li>
                            <li><a href="#quiz" className="hover:text-primary hover:translate-x-1 transition-all duration-200 inline-block">Quiz</a></li>

            </ul>
          </div>
          <div className={`transition-all duration-700 delay-200 ${inView ? 'fade-in' : 'opacity-0'}`}>
            <h3 className="font-semibold text-sm text-primary mb-4 uppercase tracking-widest">Khái niệm chính</h3>
            <ul className="text-sm text-muted-foreground space-y-2">
              <li className="flex items-center gap-2"><span className="text-primary">→</span> Con người là trung tâm</li>
              <li className="flex items-center gap-2"><span className="text-primary">→</span> Kiên định mục tiêu</li>
              <li className="flex items-center gap-2"><span className="text-primary">→</span> Linh hoạt phương pháp</li>
              <li className="flex items-center gap-2"><span className="text-primary">→</span> Giá trị nhân văn</li>
            </ul>
          </div>
        </div>
        <div className={`border-t border-primary/10 pt-12 text-center text-xs text-muted-foreground transition-all duration-700 delay-300 ${inView ? 'fade-in' : 'opacity-0'}`}>
          <p>
            © 2026 Tư tưởng Hồ Chí Minh · Xây dựng với tinh thần hiệu suất
          </p>
        </div>
      </div>
    </footer>
  )
}
