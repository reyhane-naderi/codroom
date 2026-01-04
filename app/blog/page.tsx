'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import Image from 'next/image'
import { FaCalendar, FaUser, FaArrowLeft, FaTag } from 'react-icons/fa'

const blogPosts = [
  {
    id: 1,
    title: '۱۰ تکنولوژی برتر که در سال ۲۰۲۴ باید یاد بگیرید',
    excerpt: 'بررسی کامل تکنولوژی‌های برتر سال ۲۰۲۴ که هر توسعه‌دهنده باید با آن‌ها آشنا باشد',
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80',
    date: '2024-01-15',
    author: 'ریحانه نادری',
    category: 'فناوری',
    readTime: '8 دقیقه',
  },
  {
    id: 2,
    title: 'راهنمای کامل شروع کار با هوش مصنوعی',
    excerpt: 'مقدمه‌ای جامع برای شروع یادگیری هوش مصنوعی و یادگیری ماشین',
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&q=80',
    date: '2024-01-12',
    author: 'ریحانه نادری',
    category: 'هوش مصنوعی',
    readTime: '12 دقیقه',
  },
  {
    id: 3,
    title: 'بهترین روش‌های امنیت سایبری برای توسعه‌دهندگان',
    excerpt: 'راهنمای عملی برای افزایش امنیت اپلیکیشن‌ها و وب‌سایت‌ها',
    image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800&q=80',
    date: '2024-01-10',
    author: 'ریحانه نادری',
    category: 'امنیت',
    readTime: '10 دقیقه',
  },
  {
    id: 4,
    title: 'تحلیل بازار ارزهای دیجیتال: روندها و پیش‌بینی‌ها',
    excerpt: 'بررسی عمیق بازار کریپتوکارنسی و پیش‌بینی روندهای آینده',
    image: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=800&q=80',
    date: '2024-01-08',
    author: 'ریحانه نادری',
    category: 'ارز دیجیتال',
    readTime: '15 دقیقه',
  },
  {
    id: 5,
    title: 'مقایسه فریمورک‌های Frontend: React vs Vue vs Angular',
    excerpt: 'مقایسه جامع سه فریمورک محبوب Frontend و انتخاب بهترین گزینه',
    image: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=800&q=80',
    date: '2024-01-05',
    author: 'ریحانه نادری',
    category: 'برنامه‌نویسی',
    readTime: '14 دقیقه',
  },
  {
    id: 6,
    title: 'کلود کامپیوتینگ: مزایا و چالش‌ها',
    excerpt: 'بررسی مزایا و معایب استفاده از سرویس‌های کلود و راه‌حل‌های پیشنهادی',
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&q=80',
    date: '2024-01-03',
    author: 'ریحانه نادری',
    category: 'کلود',
    readTime: '11 دقیقه',
  },
]

export default function BlogPage() {
  return (
    <div className="pt-20 min-h-screen bg-white text-gray-800">
      <div className="container mx-auto px-4 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-secondary-600 to-cyan-600 bg-clip-text text-transparent">وبلاگ</h1>
          <p className="text-gray-600 text-lg">
            مقالات تخصصی در زمینه فناوری اطلاعات، برنامه‌نویسی، هوش مصنوعی و ارزهای دیجیتال
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post, index) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300"
            >
              <Link href={`/blog/${post.id}`}>
                <div className="relative h-48 w-full">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute top-4 right-4 bg-gradient-to-r from-primary-600 to-secondary-500 text-white px-3 py-1 rounded-full text-sm flex items-center space-x-1 space-x-reverse">
                    <FaTag />
                    <span>{post.category}</span>
                  </div>
                </div>
                <div className="p-6">
                  <h2 className="text-xl font-bold mb-3 text-gray-800 hover:bg-gradient-to-r from-primary-600 to-secondary-500 bg-clip-text text-transparent transition-colors line-clamp-2">
                    {post.title}
                  </h2>
                  <p className="text-gray-600 text-sm mb-4 leading-relaxed line-clamp-3">
                    {post.excerpt}
                  </p>
                  <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                    <div className="flex items-center space-x-2 space-x-reverse">
                      <FaCalendar />
                      <span>{post.date}</span>
                    </div>
                    <div className="flex items-center space-x-2 space-x-reverse">
                      <FaUser />
                      <span>{post.author}</span>
                    </div>
                  </div>
                  <div className="pt-4 border-t border-gray-200 flex items-center justify-between">
                    <span className="text-xs text-gray-500">{post.readTime} مطالعه</span>
                    <span className="bg-gradient-to-r from-primary-600 to-secondary-500 bg-clip-text text-transparent text-sm font-semibold flex items-center space-x-1 space-x-reverse">
                      <span>ادامه مطلب</span>
                      <FaArrowLeft />
                    </span>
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

