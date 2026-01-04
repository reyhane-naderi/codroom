'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import Image from 'next/image'
import { FaCalendar, FaUser, FaArrowLeft } from 'react-icons/fa'

const newsArticles = [
  {
    id: 1,
    title: 'پیشرفت‌های جدید در هوش مصنوعی: GPT-5 و آینده یادگیری ماشین',
    excerpt: 'با معرفی GPT-5 توسط OpenAI، دنیای هوش مصنوعی شاهد تحولات بزرگی است. این مدل جدید قابلیت‌های پیشرفته‌تری در درک و تولید محتوا دارد.',
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&q=80',
    date: '2024-01-15',
    category: 'هوش مصنوعی',
    author: 'ریحانه نادری',
  },
  {
    id: 2,
    title: 'روندهای جدید در بازار ارزهای دیجیتال در سال 2024',
    excerpt: 'بازار کریپتوکارنسی در سال 2024 با نوسانات قابل توجهی روبرو شده است. تحلیلگران پیش‌بینی می‌کنند که این بازار در نیمه دوم سال رشد قابل توجهی داشته باشد.',
    image: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=800&q=80',
    date: '2024-01-12',
    category: 'ارز دیجیتال',
    author: 'ریحانه نادری',
  },
  {
    id: 3,
    title: 'بهترین فریمورک‌های برنامه‌نویسی در سال 2024',
    excerpt: 'بررسی جامع فریمورک‌های محبوب برنامه‌نویسی شامل React، Vue، Angular و Next.js و مقایسه ویژگی‌ها و کاربردهای هر کدام.',
    image: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=800&q=80',
    date: '2024-01-10',
    category: 'برنامه‌نویسی',
    author: 'ریحانه نادری',
  },
  {
    id: 4,
    title: 'امنیت سایبری: تهدیدات جدید و راه‌حل‌های پیشنهادی',
    excerpt: 'با افزایش حملات سایبری، نیاز به امنیت اطلاعات بیش از پیش احساس می‌شود. در این مقاله به بررسی آخرین تهدیدات و راه‌حل‌های امنیتی می‌پردازیم.',
    image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800&q=80',
    date: '2024-01-08',
    category: 'امنیت',
    author: 'ریحانه نادری',
  },
  {
    id: 5,
    title: 'کلود کامپیوتینگ: آینده ذخیره‌سازی و پردازش داده‌ها',
    excerpt: 'خدمات کلود با سرعت بالایی در حال رشد هستند. بررسی مزایا و معایب استفاده از سرویس‌های ابری و مقایسه ارائه‌دهندگان اصلی.',
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&q=80',
    date: '2024-01-05',
    category: 'کلود',
    author: 'ریحانه نادری',
  },
  {
    id: 6,
    title: 'اینترنت اشیا (IoT) و تأثیر آن بر زندگی روزمره',
    excerpt: 'اینترنت اشیا در حال تغییر نحوه زندگی ماست. از خانه‌های هوشمند تا شهرهای هوشمند، IoT در همه جا حضور دارد.',
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80',
    date: '2024-01-03',
    category: 'IoT',
    author: 'ریحانه نادری',
  },
]

export default function NewsPage() {
  return (
    <div className="pt-20 min-h-screen bg-white text-gray-800">
      <div className="container mx-auto px-4 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-secondary-600 to-cyan-600 bg-clip-text text-transparent">اخبار فناوری</h1>
          <p className="text-gray-600 text-lg">
            آخرین اخبار و به‌روزرسانی‌های دنیای فناوری اطلاعات، برنامه‌نویسی، هوش مصنوعی و ارزهای دیجیتال
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {newsArticles.map((article, index) => (
            <motion.article
              key={article.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300"
            >
              <Link href={`/news/${article.id}`}>
                <div className="relative h-48 w-full">
                  <Image
                    src={article.image}
                    alt={article.title}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute top-4 right-4 bg-secondary-600 text-white px-3 py-1 rounded-full text-sm">
                    {article.category}
                  </div>
                </div>
                <div className="p-6">
                  <h2 className="text-xl font-bold mb-3 text-gray-800 hover:text-secondary-600 transition-colors">
                    {article.title}
                  </h2>
                  <p className="text-gray-600 text-sm mb-4 leading-relaxed line-clamp-3">
                    {article.excerpt}
                  </p>
                  <div className="flex items-center justify-between text-sm text-gray-500">
                    <div className="flex items-center space-x-2 space-x-reverse">
                      <FaCalendar />
                      <span>{article.date}</span>
                    </div>
                    <div className="flex items-center space-x-2 space-x-reverse">
                      <FaUser />
                      <span>{article.author}</span>
                    </div>
                  </div>
                </div>
              </Link>
            </motion.article>
          ))}
        </div>
      </div>
    </div>
  )
}

