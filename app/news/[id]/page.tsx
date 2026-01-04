'use client'

import { use } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import Image from 'next/image'
import { Calendar, User, ArrowLeft, Tag } from 'lucide-react'

const newsArticles: Record<string, any> = {
  '1': {
    id: 1,
    title: 'پیشرفت‌های جدید در هوش مصنوعی: GPT-5 و آینده یادگیری ماشین',
    excerpt: 'با معرفی GPT-5 توسط OpenAI، دنیای هوش مصنوعی شاهد تحولات بزرگی است.',
    content: `
      <p class="text-xl text-gray-700 leading-relaxed mb-6">با معرفی GPT-5 توسط OpenAI، دنیای هوش مصنوعی شاهد تحولات بزرگی است. این مدل جدید قابلیت‌های پیشرفته‌تری در درک و تولید محتوا دارد و انتظار می‌رود تأثیر عمیقی بر صنایع مختلف بگذارد.</p>
      
      <h2 class="text-3xl font-bold mt-8 mb-4 text-gray-800">ویژگی‌های کلیدی GPT-5</h2>
      <p class="text-gray-700 leading-relaxed mb-4">GPT-5 با بهبودهای قابل توجهی در زمینه‌های زیر ارائه شده است:</p>
      <ul class="list-disc list-inside space-y-2 text-gray-700 mb-6">
        <li>درک بهتر متن و زمینه با دقت بالاتر</li>
        <li>تولید محتوای دقیق‌تر و مرتبط‌تر</li>
        <li>پردازش سریع‌تر و کارآمدتر</li>
        <li>پشتیبانی از زبان‌های بیشتر</li>
        <li>توانایی استدلال پیچیده‌تر</li>
      </ul>
      
      <h2 class="text-3xl font-bold mt-8 mb-4 text-gray-800">تأثیر بر صنعت</h2>
      <p class="text-gray-700 leading-relaxed mb-4">این پیشرفت‌ها تأثیر عمیقی بر صنایع مختلف خواهد داشت. از توسعه نرم‌افزار تا تولید محتوا، GPT-5 می‌تواند فرآیندها را به طور قابل توجهی بهبود بخشد و کارایی را افزایش دهد.</p>
      
      <h2 class="text-3xl font-bold mt-8 mb-4 text-gray-800">چالش‌ها و نگرانی‌ها</h2>
      <p class="text-gray-700 leading-relaxed mb-4">با وجود پیشرفت‌های چشمگیر، نگرانی‌هایی در مورد امنیت، حریم خصوصی و تأثیر بر اشتغال وجود دارد. نیاز به مقررات و استانداردهای جدید برای استفاده مسئولانه از این تکنولوژی احساس می‌شود.</p>
      
      <h2 class="text-3xl font-bold mt-8 mb-4 text-gray-800">نتیجه‌گیری</h2>
      <p class="text-gray-700 leading-relaxed mb-6">با ادامه پیشرفت‌های هوش مصنوعی، باید آماده پذیرش تغییرات و استفاده از فرصت‌های جدید باشیم. یادگیری و تطبیق با این تکنولوژی‌ها برای موفقیت در آینده ضروری است.</p>
    `,
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&q=80',
    date: '2024-01-15',
    category: 'هوش مصنوعی',
    author: 'زینب نادرینژاد',
  },
  '2': {
    id: 2,
    title: 'روندهای جدید در بازار ارزهای دیجیتال در سال 2024',
    excerpt: 'بازار کریپتوکارنسی در سال 2024 با نوسانات قابل توجهی روبرو شده است.',
    content: `
      <p class="text-xl text-gray-700 leading-relaxed mb-6">بازار کریپتوکارنسی در سال 2024 با نوسانات قابل توجهی روبرو شده است. تحلیلگران پیش‌بینی می‌کنند که این بازار در نیمه دوم سال رشد قابل توجهی داشته باشد.</p>
      
      <h2 class="text-3xl font-bold mt-8 mb-4 text-gray-800">وضعیت فعلی بازار</h2>
      <p class="text-gray-700 leading-relaxed mb-4">بیت‌کوین همچنان در صدر بازار قرار دارد و با افزایش پذیرش نهادی، قیمت آن روند صعودی داشته است. اتریوم نیز با به‌روزرسانی‌های جدید، کارایی بیشتری پیدا کرده است.</p>
      
      <h2 class="text-3xl font-bold mt-8 mb-4 text-gray-800">روندهای جدید</h2>
      <ul class="list-disc list-inside space-y-2 text-gray-700 mb-6">
        <li>رشد DeFi و پروتکل‌های مالی غیرمتمرکز</li>
        <li>پذیرش بیشتر NFT در صنایع مختلف</li>
        <li>توسعه Web3 و اینترنت غیرمتمرکز</li>
        <li>مقررات‌گذاری بیشتر توسط دولتها</li>
      </ul>
    `,
    image: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=800&q=80',
    date: '2024-01-12',
    category: 'ارز دیجیتال',
    author: 'زینب نادرینژاد',
  },
  '3': {
    id: 3,
    title: 'بهترین فریمورک‌های برنامه‌نویسی در سال 2024',
    excerpt: 'بررسی جامع فریمورک‌های محبوب برنامه‌نویسی شامل React، Vue، Angular و Next.js',
    content: `
      <p class="text-xl text-gray-700 leading-relaxed mb-6">انتخاب فریمورک مناسب یکی از مهم‌ترین تصمیم‌ها در توسعه نرم‌افزار است. در این مقاله به بررسی بهترین فریمورک‌های سال 2024 می‌پردازیم.</p>
      
      <h2 class="text-3xl font-bold mt-8 mb-4 text-gray-800">React</h2>
      <p class="text-gray-700 leading-relaxed mb-4">React همچنان محبوب‌ترین فریمورک Frontend است. با ویژگی‌های جدید مانند Server Components و بهبودهای عملکرد، React در سال 2024 نیز پیشرو خواهد بود.</p>
      
      <h2 class="text-3xl font-bold mt-8 mb-4 text-gray-800">Next.js</h2>
      <p class="text-gray-700 leading-relaxed mb-4">Next.js با App Router جدید و بهبودهای SEO، انتخاب اول برای پروژه‌های Full-Stack است.</p>
    `,
    image: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=800&q=80',
    date: '2024-01-10',
    category: 'برنامه‌نویسی',
    author: 'زینب نادرینژاد',
  },
  '4': {
    id: 4,
    title: 'امنیت سایبری: تهدیدات جدید و راه‌حل‌های پیشنهادی',
    excerpt: 'با افزایش حملات سایبری، نیاز به امنیت اطلاعات بیش از پیش احساس می‌شود.',
    content: `
      <p class="text-xl text-gray-700 leading-relaxed mb-6">با افزایش حملات سایبری، نیاز به امنیت اطلاعات بیش از پیش احساس می‌شود. در این مقاله به بررسی آخرین تهدیدات و راه‌حل‌های امنیتی می‌پردازیم.</p>
      
      <h2 class="text-3xl font-bold mt-8 mb-4 text-gray-800">تهدیدات جدید</h2>
      <ul class="list-disc list-inside space-y-2 text-gray-700 mb-6">
        <li>حملات Ransomware پیشرفته</li>
        <li>فیشینگ هوشمند با استفاده از AI</li>
        <li>حملات به زیرساخت‌های کلود</li>
        <li>نفوذ به زنجیره تأمین نرم‌افزار</li>
      </ul>
      
      <h2 class="text-3xl font-bold mt-8 mb-4 text-gray-800">راه‌حل‌ها</h2>
      <p class="text-gray-700 leading-relaxed mb-4">استفاده از احراز هویت چندعاملی، رمزنگاری قوی، به‌روزرسانی منظم سیستم‌ها و آموزش کارکنان از مهم‌ترین راه‌حل‌ها هستند.</p>
    `,
    image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800&q=80',
    date: '2024-01-08',
    category: 'امنیت',
    author: 'زینب نادرینژاد',
  },
  '5': {
    id: 5,
    title: 'کلود کامپیوتینگ: آینده ذخیره‌سازی و پردازش داده‌ها',
    excerpt: 'خدمات کلود با سرعت بالایی در حال رشد هستند.',
    content: `
      <p class="text-xl text-gray-700 leading-relaxed mb-6">خدمات کلود با سرعت بالایی در حال رشد هستند. بررسی مزایا و معایب استفاده از سرویس‌های ابری و مقایسه ارائه‌دهندگان اصلی.</p>
      
      <h2 class="text-3xl font-bold mt-8 mb-4 text-gray-800">مزایای کلود</h2>
      <ul class="list-disc list-inside space-y-2 text-gray-700 mb-6">
        <li>مقیاس‌پذیری بالا</li>
        <li>کاهش هزینه‌های زیرساخت</li>
        <li>دسترسی از هر مکان</li>
        <li>پشتیبان‌گیری خودکار</li>
      </ul>
    `,
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&q=80',
    date: '2024-01-05',
    category: 'کلود',
    author: 'زینب نادرینژاد',
  },
  '6': {
    id: 6,
    title: 'اینترنت اشیا (IoT) و تأثیر آن بر زندگی روزمره',
    excerpt: 'اینترنت اشیا در حال تغییر نحوه زندگی ماست.',
    content: `
      <p class="text-xl text-gray-700 leading-relaxed mb-6">اینترنت اشیا در حال تغییر نحوه زندگی ماست. از خانه‌های هوشمند تا شهرهای هوشمند، IoT در همه جا حضور دارد.</p>
      
      <h2 class="text-3xl font-bold mt-8 mb-4 text-gray-800">کاربردهای IoT</h2>
      <ul class="list-disc list-inside space-y-2 text-gray-700 mb-6">
        <li>خانه‌های هوشمند</li>
        <li>شهرهای هوشمند</li>
        <li>صنعت 4.0</li>
        <li>سلامت دیجیتال</li>
      </ul>
    `,
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80',
    date: '2024-01-03',
    category: 'IoT',
    author: 'زینب نادرینژاد',
  },
}

export default function NewsDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const article = newsArticles[id]

  if (!article) {
    return (
      <div className="pt-20 min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600 text-lg mb-4">مقاله یافت نشد</p>
          <Link href="/news" className="text-primary-600 hover:text-primary-700">
            بازگشت به اخبار
          </Link>
        </div>
      </div>
    )
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'NewsArticle',
            headline: article.title,
            image: article.image,
            datePublished: article.date,
            dateModified: article.date,
            author: {
              '@type': 'Person',
              name: article.author,
            },
            publisher: {
              '@type': 'Organization',
              name: 'Coderoom',
              logo: {
                '@type': 'ImageObject',
                url: 'https://coderoom.ir/logo.png',
              },
            },
            description: article.excerpt,
          }),
        }}
      />
      <div className="pt-20 min-h-screen bg-white text-gray-800">
        <article className="container mx-auto px-4 py-12 max-w-4xl">
          <Link
            href="/news"
            className="inline-flex items-center space-x-2 space-x-reverse text-primary-600 hover:text-primary-700 mb-6"
          >
            <ArrowLeft size={20} />
            <span>بازگشت به اخبار</span>
          </Link>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="mb-4">
              <span className="bg-gradient-to-r from-primary-500 to-secondary-500 text-white px-4 py-2 rounded-full text-sm font-semibold inline-flex items-center space-x-2 space-x-reverse">
                <Tag size={14} />
                <span>{article.category}</span>
              </span>
            </div>
            
            <h1 className="text-4xl md:text-5xl font-bold mb-6 text-gray-800">{article.title}</h1>
            
            <div className="flex items-center space-x-6 space-x-reverse text-gray-600 text-sm mb-8 pb-6 border-b border-gray-200">
              <div className="flex items-center space-x-2 space-x-reverse">
                <Calendar size={16} />
                <span>{article.date}</span>
              </div>
              <div className="flex items-center space-x-2 space-x-reverse">
                <User size={16} />
                <span>{article.author}</span>
              </div>
            </div>

            <div className="relative h-96 w-full mb-8 rounded-2xl overflow-hidden">
              <Image
                src={article.image}
                alt={article.title}
                fill
                className="object-cover"
              />
            </div>

            <div
              className="prose prose-lg max-w-none text-gray-700 leading-relaxed"
              dangerouslySetInnerHTML={{ __html: article.content }}
            />
          </motion.div>
        </article>
      </div>
    </>
  )
}
