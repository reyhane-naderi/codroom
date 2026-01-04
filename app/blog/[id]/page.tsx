'use client'

import { use } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import Image from 'next/image'
import { Calendar, User, ArrowLeft, Clock, Tag } from 'lucide-react'

const blogPosts: Record<string, any> = {
  '1': {
    id: 1,
    title: '۱۰ تکنولوژی برتر که در سال ۲۰۲۴ باید یاد بگیرید',
    excerpt: 'بررسی کامل تکنولوژی‌های برتر سال ۲۰۲۴ که هر توسعه‌دهنده باید با آن‌ها آشنا باشد',
    content: `
      <p class="text-xl text-gray-700 leading-relaxed mb-6">سال ۲۰۲۴ با پیشرفت‌های شگفت‌انگیزی در دنیای فناوری همراه است. اگر می‌خواهید در بازار کار رقابتی باقی بمانید، یادگیری این تکنولوژی‌ها ضروری است.</p>
      
      <h2 class="text-3xl font-bold mt-8 mb-4 text-gray-800">۱. هوش مصنوعی و یادگیری ماشین</h2>
      <p class="text-gray-700 leading-relaxed mb-4">هوش مصنوعی (AI) و یادگیری ماشین (ML) در حال تبدیل شدن به هسته اصلی بسیاری از اپلیکیشن‌های مدرن هستند. از ChatGPT تا مدل‌های تولید تصویر، AI در همه جا حضور دارد.</p>
      
      <h2 class="text-3xl font-bold mt-8 mb-4 text-gray-800">۲. توسعه Full-Stack با Next.js</h2>
      <p class="text-gray-700 leading-relaxed mb-4">Next.js به عنوان یکی از محبوب‌ترین فریمورک‌های React، امکان ساخت اپلیکیشن‌های Full-Stack را فراهم می‌کند.</p>
      
      <h2 class="text-3xl font-bold mt-8 mb-4 text-gray-800">۳. کلود کامپیوتینگ</h2>
      <p class="text-gray-700 leading-relaxed mb-4">یادگیری سرویس‌های ابری مانند AWS، Microsoft Azure و Google Cloud Platform برای توسعه‌دهندگان ضروری شده است.</p>
    `,
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80',
    date: '2024-01-15',
    author: 'ریحانه نادری نژاد',
    category: 'فناوری',
    readTime: '8 دقیقه',
  },
  '2': {
    id: 2,
    title: 'راهنمای کامل شروع کار با هوش مصنوعی',
    excerpt: 'مقدمه‌ای جامع برای شروع یادگیری هوش مصنوعی و یادگیری ماشین',
    content: `
      <p class="text-xl text-gray-700 leading-relaxed mb-6">هوش مصنوعی یکی از هیجان‌انگیزترین و سریع‌الرشدترین حوزه‌های فناوری است. در این راهنما، شما را با اصول اولیه و مسیر یادگیری AI آشنا می‌کنیم.</p>
      
      <h2 class="text-3xl font-bold mt-8 mb-4 text-gray-800">مقدمه‌ای بر هوش مصنوعی</h2>
      <p class="text-gray-700 leading-relaxed mb-4">هوش مصنوعی (Artificial Intelligence) به توانایی ماشین‌ها در تقلید از هوش انسانی اشاره دارد. این شامل یادگیری، استدلال و حل مسئله است.</p>
      
      <h2 class="text-3xl font-bold mt-8 mb-4 text-gray-800">انواع یادگیری ماشین</h2>
      <ul class="list-disc list-inside space-y-2 text-gray-700 mb-6">
        <li>یادگیری نظارت شده (Supervised Learning)</li>
        <li>یادگیری بدون نظارت (Unsupervised Learning)</li>
        <li>یادگیری تقویتی (Reinforcement Learning)</li>
      </ul>
      
      <h2 class="text-3xl font-bold mt-8 mb-4 text-gray-800">ابزارهای مورد نیاز</h2>
      <p class="text-gray-700 leading-relaxed mb-4">برای شروع، باید با Python، NumPy، Pandas و کتابخانه‌هایی مانند TensorFlow یا PyTorch آشنا شوید.</p>
    `,
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&q=80',
    date: '2024-01-12',
    author: 'ریحانه نادری نژاد',
    category: 'هوش مصنوعی',
    readTime: '12 دقیقه',
  },
  '3': {
    id: 3,
    title: 'بهترین روش‌های امنیت سایبری برای توسعه‌دهندگان',
    excerpt: 'راهنمای عملی برای افزایش امنیت اپلیکیشن‌ها و وب‌سایت‌ها',
    content: `
      <p class="text-xl text-gray-700 leading-relaxed mb-6">امنیت سایبری یکی از مهم‌ترین نگرانی‌های توسعه‌دهندگان است. در این مقاله، بهترین روش‌های امنیتی را بررسی می‌کنیم.</p>
      
      <h2 class="text-3xl font-bold mt-8 mb-4 text-gray-800">OWASP Top 10</h2>
      <p class="text-gray-700 leading-relaxed mb-4">OWASP Top 10 لیستی از رایج‌ترین آسیب‌پذیری‌های امنیتی وب است که هر توسعه‌دهنده باید با آن‌ها آشنا باشد.</p>
      
      <h2 class="text-3xl font-bold mt-8 mb-4 text-gray-800">رمزنگاری و Hash</h2>
      <p class="text-gray-700 leading-relaxed mb-4">استفاده صحیح از رمزنگاری برای محافظت از داده‌های حساس ضروری است. از الگوریتم‌های قوی مانند bcrypt برای hash کردن رمز عبور استفاده کنید.</p>
    `,
    image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800&q=80',
    date: '2024-01-10',
    author: 'ریحانه نادری نژاد',
    category: 'امنیت',
    readTime: '10 دقیقه',
  },
  '4': {
    id: 4,
    title: 'تحلیل بازار ارزهای دیجیتال: روندها و پیش‌بینی‌ها',
    excerpt: 'بررسی عمیق بازار کریپتوکارنسی و پیش‌بینی روندهای آینده',
    content: `
      <p class="text-xl text-gray-700 leading-relaxed mb-6">بازار ارزهای دیجیتال در سال ۲۰۲۴ با نوسانات و فرصت‌های جدیدی همراه است. در این مقاله به تحلیل روندها می‌پردازیم.</p>
      
      <h2 class="text-3xl font-bold mt-8 mb-4 text-gray-800">وضعیت فعلی بازار</h2>
      <p class="text-gray-700 leading-relaxed mb-4">بیت‌کوین و اتریوم همچنان در صدر بازار قرار دارند، اما ارزهای جدیدی مانند Solana و Cardano نیز در حال رشد هستند.</p>
      
      <h2 class="text-3xl font-bold mt-8 mb-4 text-gray-800">روندهای آینده</h2>
      <p class="text-gray-700 leading-relaxed mb-4">DeFi، NFT و Web3 از مهم‌ترین روندهای آینده هستند که باید به آن‌ها توجه کرد.</p>
    `,
    image: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=800&q=80',
    date: '2024-01-08',
    author: 'ریحانه نادری نژاد',
    category: 'ارز دیجیتال',
    readTime: '15 دقیقه',
  },
  '5': {
    id: 5,
    title: 'مقایسه فریمورک‌های Frontend: React vs Vue vs Angular',
    excerpt: 'مقایسه جامع سه فریمورک محبوب Frontend و انتخاب بهترین گزینه',
    content: `
      <p class="text-xl text-gray-700 leading-relaxed mb-6">انتخاب فریمورک مناسب Frontend یکی از مهم‌ترین تصمیم‌ها در توسعه وب است. در این مقاله سه فریمورک محبوب را مقایسه می‌کنیم.</p>
      
      <h2 class="text-3xl font-bold mt-8 mb-4 text-gray-800">React</h2>
      <p class="text-gray-700 leading-relaxed mb-4">React توسط Facebook توسعه یافته و یکی از محبوب‌ترین فریمورک‌ها است. انعطاف‌پذیری بالا و اکوسیستم بزرگ از مزایای آن است.</p>
      
      <h2 class="text-3xl font-bold mt-8 mb-4 text-gray-800">Vue.js</h2>
      <p class="text-gray-700 leading-relaxed mb-4">Vue.js برای یادگیری آسان‌تر است و مستندات عالی دارد. برای پروژه‌های کوچک تا متوسط ایده‌آل است.</p>
      
      <h2 class="text-3xl font-bold mt-8 mb-4 text-gray-800">Angular</h2>
      <p class="text-gray-700 leading-relaxed mb-4">Angular یک فریمورک کامل است که برای پروژه‌های بزرگ سازمانی مناسب است. TypeScript به صورت پیش‌فرض استفاده می‌شود.</p>
    `,
    image: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=800&q=80',
    date: '2024-01-05',
    author: 'ریحانه نادری نژاد',
    category: 'برنامه‌نویسی',
    readTime: '14 دقیقه',
  },
  '6': {
    id: 6,
    title: 'کلود کامپیوتینگ: مزایا و چالش‌ها',
    excerpt: 'بررسی مزایا و معایب استفاده از سرویس‌های کلود و راه‌حل‌های پیشنهادی',
    content: `
      <p class="text-xl text-gray-700 leading-relaxed mb-6">کلود کامپیوتینگ انقلابی در نحوه ذخیره‌سازی و پردازش داده‌ها ایجاد کرده است. در این مقاله مزایا و چالش‌های آن را بررسی می‌کنیم.</p>
      
      <h2 class="text-3xl font-bold mt-8 mb-4 text-gray-800">مزایای کلود</h2>
      <ul class="list-disc list-inside space-y-2 text-gray-700 mb-6">
        <li>مقیاس‌پذیری بالا</li>
        <li>کاهش هزینه‌ها</li>
        <li>دسترسی از هر مکان</li>
        <li>پشتیبان‌گیری خودکار</li>
      </ul>
      
      <h2 class="text-3xl font-bold mt-8 mb-4 text-gray-800">چالش‌ها</h2>
      <p class="text-gray-700 leading-relaxed mb-4">وابستگی به اینترنت، نگرانی‌های امنیتی و هزینه‌های پنهان از مهم‌ترین چالش‌ها هستند.</p>
    `,
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&q=80',
    date: '2024-01-03',
    author: 'ریحانه نادری نژاد',
    category: 'کلود',
    readTime: '11 دقیقه',
  },
}

export default function BlogDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const post = blogPosts[id]

  if (!post) {
    return (
      <div className="pt-20 min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600 text-lg mb-4">مقاله یافت نشد</p>
          <Link href="/blog" className="text-primary-600 hover:text-primary-700">
            بازگشت به وبلاگ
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
            '@type': 'BlogPosting',
            headline: post.title,
            image: post.image,
            datePublished: post.date,
            dateModified: post.date,
            author: {
              '@type': 'Person',
              name: post.author,
            },
            publisher: {
              '@type': 'Organization',
              name: 'Coderoom',
              logo: {
                '@type': 'ImageObject',
                url: 'https://coderoom.ir/logo.png',
              },
            },
            description: post.excerpt,
            mainEntityOfPage: {
              '@type': 'WebPage',
              '@id': `https://coderoom.ir/blog/${id}`,
            },
          }),
        }}
      />
      <div className="pt-20 min-h-screen bg-white text-gray-800">
        <article className="container mx-auto px-4 py-12 max-w-4xl">
          <Link
            href="/blog"
            className="inline-flex items-center space-x-2 space-x-reverse text-primary-600 hover:text-primary-700 mb-6"
          >
            <ArrowLeft size={20} />
            <span>بازگشت به وبلاگ</span>
          </Link>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="mb-4">
              <span className="bg-gradient-to-r from-primary-500 to-secondary-500 text-white px-4 py-2 rounded-full text-sm font-semibold inline-flex items-center space-x-2 space-x-reverse">
                <Tag size={14} />
                <span>{post.category}</span>
              </span>
            </div>
            
            <h1 className="text-4xl md:text-5xl font-bold mb-6 text-gray-800">{post.title}</h1>
            
            <div className="flex items-center space-x-6 space-x-reverse text-gray-600 text-sm mb-8 pb-6 border-b border-gray-200">
              <div className="flex items-center space-x-2 space-x-reverse">
                <Calendar size={16} />
                <span>{post.date}</span>
              </div>
              <div className="flex items-center space-x-2 space-x-reverse">
                <User size={16} />
                <span>{post.author}</span>
              </div>
              <div className="flex items-center space-x-2 space-x-reverse">
                <Clock size={16} />
                <span>{post.readTime} مطالعه</span>
              </div>
            </div>

            <div className="relative h-96 w-full mb-8 rounded-2xl overflow-hidden">
              <Image
                src={post.image}
                alt={post.title}
                fill
                className="object-cover"
              />
            </div>

            <div
              className="prose prose-lg max-w-none text-gray-700 leading-relaxed"
              dangerouslySetInnerHTML={{ __html: post.content }}
            />

            <div className="mt-12 pt-8 border-t border-gray-200">
              <h3 className="text-2xl font-bold mb-4 text-gray-800">مقالات مرتبط</h3>
              <div className="grid md:grid-cols-2 gap-4">
                {Object.values(blogPosts)
                  .filter((p: any) => p.id !== post.id)
                  .slice(0, 2)
                  .map((relatedPost: any) => (
                    <Link
                      key={relatedPost.id}
                      href={`/blog/${relatedPost.id}`}
                      className="block p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                    >
                      <h4 className="font-bold text-gray-800 mb-2">{relatedPost.title}</h4>
                      <p className="text-sm text-gray-600 line-clamp-2">{relatedPost.excerpt}</p>
                    </Link>
                  ))}
              </div>
            </div>
          </motion.div>
        </article>
      </div>
    </>
  )
}
