'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import Image from 'next/image'
import { Clock, User, ArrowLeft, Code, Sparkles, Database, Keyboard, Languages, Search, DollarSign, BookOpen } from 'lucide-react'

const tutorials = [
  {
    id: 1,
    title: 'آموزش کامل React از صفر تا صد',
    excerpt: 'یادگیری کامل React با مثال‌های عملی و پروژه‌های واقعی',
    image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&q=80',
    duration: '20 ساعت',
    level: 'مبتدی تا پیشرفته',
    category: 'برنامه‌نویسی',
    icon: Code,
    author: 'ریحانه نادری',
  },
  {
    id: 2,
    title: 'مقدمه‌ای بر یادگیری ماشین و هوش مصنوعی',
    excerpt: 'آشنایی با مفاهیم پایه یادگیری ماشین و کاربردهای آن',
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&q=80',
    duration: '15 ساعت',
    level: 'مبتدی',
    category: 'هوش مصنوعی',
    icon: Sparkles,
    author: 'ریحانه نادری',
  },
  {
    id: 3,
    title: 'کار با پایگاه داده MongoDB',
    excerpt: 'آموزش کامل کار با MongoDB و NoSQL databases',
    image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&q=80',
    duration: '12 ساعت',
    level: 'متوسط',
    category: 'پایگاه داده',
    icon: Database,
    author: 'ریحانه نادری',
  },
  {
    id: 7,
    title: 'آموزش تایپ ده انگشتی',
    excerpt: 'یادگیری تایپ سریع و صحیح با استفاده از تمام انگشتان دست',
    image: 'https://images.unsplash.com/photo-1487058792275-0ad4aaf24ca7?w=800&q=80',
    duration: '10 ساعت',
    level: 'مبتدی',
    category: 'مهارت‌های پایه',
    icon: Keyboard,
    author: 'ریحانه نادری',
  },
  {
    id: 8,
    title: 'مقایسه جامع زبان‌های برنامه‌نویسی',
    excerpt: 'مقایسه Python، JavaScript، Java، C++ و Go از نظر کاربرد، سرعت و بازار کار',
    image: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=800&q=80',
    duration: '8 ساعت',
    level: 'مبتدی',
    category: 'برنامه‌نویسی',
    icon: Languages,
    author: 'ریحانه نادری',
  },
  {
    id: 9,
    title: 'آموزش کامل SEO و بهینه‌سازی موتورهای جستجو',
    excerpt: 'یادگیری تکنیک‌های SEO برای بهبود رتبه وب‌سایت در گوگل',
    image: 'https://images.unsplash.com/photo-1432888622747-4eb9a8f2d1c6?w=800&q=80',
    duration: '14 ساعت',
    level: 'متوسط',
    category: 'بازاریابی دیجیتال',
    icon: Search,
    author: 'ریحانه نادری',
  },
  {
    id: 10,
    title: 'راهنمای کامل درآمدزایی از برنامه‌نویسی',
    excerpt: 'آموزش روش‌های مختلف کسب درآمد از برنامه‌نویسی: فریلنسینگ، استخدام، پروژه‌های شخصی',
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&q=80',
    duration: '12 ساعت',
    level: 'همه سطوح',
    category: 'کسب و کار',
    icon: DollarSign,
    author: 'ریحانه نادری',
  },
  {
    id: 11,
    title: 'مسیر یادگیری برنامه‌نویسی از صفر تا حرفه‌ای',
    excerpt: 'راهنمای گام به گام برای شروع یادگیری برنامه‌نویسی و تبدیل شدن به یک برنامه‌نویس حرفه‌ای',
    image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&q=80',
    duration: '16 ساعت',
    level: 'مبتدی',
    category: 'راهنمایی',
    icon: BookOpen,
    author: 'ریحانه نادری',
  },
  {
    id: 4,
    title: 'توسعه اپلیکیشن‌های موبایل با React Native',
    excerpt: 'ساخت اپلیکیشن‌های iOS و Android با React Native',
    image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&q=80',
    duration: '25 ساعت',
    level: 'متوسط تا پیشرفته',
    category: 'برنامه‌نویسی',
    icon: Code,
    author: 'ریحانه نادری',
  },
  {
    id: 5,
    title: 'پردازش زبان طبیعی با Python',
    excerpt: 'آموزش NLP و کار با کتابخانه‌های پردازش زبان طبیعی',
    image: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=800&q=80',
    duration: '18 ساعت',
    level: 'متوسط',
    category: 'هوش مصنوعی',
    icon: Sparkles,
    author: 'ریحانه نادری',
  },
  {
    id: 6,
    title: 'بهینه‌سازی وب‌سایت با Next.js',
    excerpt: 'آموزش Next.js و تکنیک‌های بهینه‌سازی عملکرد',
    image: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=800&q=80',
    duration: '16 ساعت',
    level: 'متوسط',
    category: 'برنامه‌نویسی',
    icon: Code,
    author: 'ریحانه نادری',
  },
]

export default function TutorialsPage() {
  return (
    <div className="pt-20 min-h-screen bg-dark-bg">
      <div className="container mx-auto px-4 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-primary-500">آموزش و تutorials</h1>
          <p className="text-dark-text/70 text-lg">
            آموزش‌های جامع و کاربردی در زمینه برنامه‌نویسی، هوش مصنوعی و فناوری‌های روز
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {tutorials.map((tutorial, index) => {
            const Icon = tutorial.icon
            return (
              <motion.article
                key={tutorial.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="bg-dark-surface rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 border border-primary-500/20"
              >
                <Link href={`/tutorials/${tutorial.id}`}>
                  <div className="relative h-48 w-full">
                    <Image
                      src={tutorial.image}
                      alt={tutorial.title}
                      fill
                      className="object-cover"
                    />
                    <div className="absolute top-4 right-4 bg-primary-500 text-white px-3 py-1 rounded-full text-sm flex items-center space-x-1 space-x-reverse">
                      <Icon size={16} />
                      <span>{tutorial.category}</span>
                    </div>
                  </div>
                  <div className="p-6">
                    <h2 className="text-xl font-bold mb-3 text-dark-text hover:text-primary-500 transition-colors">
                      {tutorial.title}
                    </h2>
                    <p className="text-dark-text/70 text-sm mb-4 leading-relaxed line-clamp-2">
                      {tutorial.excerpt}
                    </p>
                    <div className="flex items-center justify-between text-sm text-dark-text/60 mb-4">
                      <div className="flex items-center space-x-1 space-x-reverse">
                        <Clock size={16} />
                        <span>{tutorial.duration}</span>
                      </div>
                      <div className="flex items-center space-x-1 space-x-reverse">
                        <User size={16} />
                        <span>{tutorial.author}</span>
                      </div>
                    </div>
                    <div className="pt-4 border-t border-primary-500/20">
                      <span className="text-xs bg-primary-500/20 text-primary-500 px-3 py-1 rounded-full border border-primary-500/30">
                        {tutorial.level}
                      </span>
                    </div>
                  </div>
                </Link>
              </motion.article>
            )
          })}
        </div>
      </div>
    </div>
  )
}

