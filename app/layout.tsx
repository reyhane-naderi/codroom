import type { Metadata } from 'next'
import { Vazirmatn } from 'next/font/google'
import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import ChatWidget from '@/components/ChatWidget'

const vazir = Vazirmatn({ 
  subsets: ['latin', 'arabic'],
  weight: ['100', '200', '300', '400', '500', '600', '700', '800', '900'],
  variable: '--font-vazir',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Coderoom - خرید هاست، خرید دامین، قالب و پلاگین | زینب نادرینژاد',
  description: 'پلتفرم جامع خرید هاست، خرید دامین، قالب‌های React و WordPress، پلاگین‌ها و آموزش‌های برنامه‌نویسی. ارائه خدمات فناوری اطلاعات و هوش مصنوعی.',
  keywords: 'خرید هاست, خرید دامین, قالب React, تمپلیت WordPress, پلاگین, آموزش برنامه‌نویسی, آموزش کریپتو, IT, programming, AI, زینب نادرینژاد, Coderoom',
  authors: [{ name: 'زینب نادرینژاد' }],
  creator: 'زینب نادرینژاد',
  publisher: 'Coderoom',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    title: 'Coderoom - خرید هاست، خرید دامین، قالب و پلاگین',
    description: 'پلتفرم جامع خرید هاست، خرید دامین، قالب‌های React و WordPress، پلاگین‌ها و آموزش‌های برنامه‌نویسی.',
    type: 'website',
    locale: 'fa_IR',
    siteName: 'Coderoom',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Coderoom - خرید هاست، خرید دامین، قالب و پلاگین',
    description: 'پلتفرم جامع خرید هاست، خرید دامین، قالب‌های React و WordPress',
  },
  alternates: {
    canonical: 'https://coderoom.ir',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fa" dir="rtl" className="dark">
      <body className={`${vazir.variable} font-sans bg-dark-bg text-dark-text`}>
        <Header />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
        <ChatWidget />
      </body>
    </html>
  )
}

