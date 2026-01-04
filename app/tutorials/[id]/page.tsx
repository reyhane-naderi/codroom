'use client'

import { use } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import Image from 'next/image'
import { FaClock, FaUser, FaArrowRight, FaCode, FaPlay } from 'react-icons/fa'

const tutorials: Record<string, any> = {
  '1': {
    id: 1,
    title: 'آموزش کامل React از صفر تا صد',
    description: 'یادگیری کامل React با مثال‌های عملی و پروژه‌های واقعی',
    content: `
      <h2>مقدمه</h2>
      <p>React یکی از محبوب‌ترین کتابخانه‌های JavaScript برای ساخت رابط‌های کاربری است. در این آموزش جامع، از صفر تا صد React را یاد خواهید گرفت.</p>
      
      <h2>فصل ۱: نصب و راه‌اندازی</h2>
      <p>ابتدا باید Node.js و npm را نصب کنید. سپس می‌توانید با دستور زیر یک پروژه React جدید ایجاد کنید:</p>
      <pre><code>npx create-react-app my-app</code></pre>
      
      <h2>فصل ۲: کامپوننت‌ها</h2>
      <p>کامپوننت‌ها بلوک‌های سازنده React هستند. هر کامپوننت یک تابع JavaScript است که JSX برمی‌گرداند.</p>
      
      <h2>فصل ۳: State و Props</h2>
      <p>State برای مدیریت داده‌های داخلی کامپوننت و Props برای انتقال داده بین کامپوننت‌ها استفاده می‌شود.</p>
      
      <h2>فصل ۴: Hooks</h2>
      <p>Hooks به شما امکان استفاده از state و سایر ویژگی‌های React در کامپوننت‌های تابعی را می‌دهد.</p>
      
      <h2>نتیجه‌گیری</h2>
      <p>با تکمیل این آموزش، شما آماده ساخت اپلیکیشن‌های React حرفه‌ای خواهید بود.</p>
    `,
    image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&q=80',
    duration: '20 ساعت',
    level: 'مبتدی تا پیشرفته',
    category: 'برنامه‌نویسی',
    author: 'ریحانه نادری',
  },
}

export default function TutorialDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const tutorial = tutorials[id]

  if (!tutorial) {
    return (
      <div className="pt-20 min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600 text-lg mb-4">آموزش یافت نشد</p>
          <Link href="/tutorials" className="bg-gradient-to-r from-primary-600 to-secondary-500 bg-clip-text text-transparent hover:text-primary-700">
            بازگشت به آموزش‌ها
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="pt-20 min-h-screen bg-gray-50">
      <article className="container mx-auto px-4 py-12 max-w-4xl">
        <Link
          href="/tutorials"
          className="inline-flex items-center space-x-2 space-x-reverse bg-gradient-to-r from-primary-600 to-secondary-500 bg-clip-text text-transparent hover:text-primary-700 mb-6"
        >
          <FaArrowRight />
          <span>بازگشت به آموزش‌ها</span>
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="bg-white rounded-xl overflow-hidden shadow-lg">
            <div className="relative h-96 w-full">
              <Image
                src={tutorial.image}
                alt={tutorial.title}
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                <button className="bg-gradient-to-r from-primary-600 to-secondary-500 text-white rounded-full p-6 hover:from-primary-700 hover:to-secondary-600 hover:scale-110 transition-all duration-300 shadow-lg">
                  <FaPlay className="text-3xl" />
                </button>
              </div>
            </div>

            <div className="p-8">
              <div className="flex items-center space-x-4 space-x-reverse mb-4">
                <div className="bg-gradient-to-r from-primary-600 to-secondary-500 text-white px-3 py-1 rounded-full text-sm flex items-center space-x-1 space-x-reverse">
                  <FaCode />
                  <span>{tutorial.category}</span>
                </div>
                <span className="text-sm text-gray-500">{tutorial.level}</span>
              </div>

              <h1 className="text-4xl font-bold mb-6 text-gray-800">{tutorial.title}</h1>
              
              <div className="flex items-center space-x-6 space-x-reverse text-gray-600 mb-8 pb-6 border-b border-gray-200">
                <div className="flex items-center space-x-2 space-x-reverse">
                  <FaClock />
                  <span>{tutorial.duration}</span>
                </div>
                <div className="flex items-center space-x-2 space-x-reverse">
                  <FaUser />
                  <span>{tutorial.author}</span>
                </div>
              </div>

              <div
                className="prose prose-lg max-w-none text-gray-700 leading-relaxed"
                dangerouslySetInnerHTML={{ __html: tutorial.content }}
              />
            </div>
          </div>
        </motion.div>
      </article>
    </div>
  )
}

