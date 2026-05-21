import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const _geist = Geist({ subsets: ["latin"] });
const _geistMono = Geist_Mono({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: 'Tư tưởng Hồ Chí Minh - Chủ nghĩa Xã Hội và Thời Đại AI',
  description: 'Khám phá tư tưởng Hồ Chí Minh về chủ nghĩa xã hội, con đường quá độ, và mối quan hệ giữa mục tiêu và phương tiện trong thời đại trí tuệ nhân tạo.',
  generator: 'Group.app',
  icons: {
    icon: '/png-clipart-ho-chi-minh-city-the-prison-diary-of-ho-chi-minh-ho-chi-minh-communist-youth-union-cadre-ho-chi-minh-monochrome-head.png',
    apple: '/png-clipart-ho-chi-minh-city-the-prison-diary-of-ho-chi-minh-ho-chi-minh-communist-youth-union-cadre-ho-chi-minh-monochrome-head.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="vi" className="bg-background">
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
