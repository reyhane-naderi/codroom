'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { Code, Sparkles, TrendingUp, ArrowLeft, Newspaper, Store, GraduationCap, ShoppingCart, Phone, MessageCircle, Target, DollarSign, BookOpen, Search, Keyboard, Languages, Zap } from 'lucide-react'
import Image from 'next/image'
import CryptoPrices from '@/components/CryptoPrices'

export default function Home() {
  const organizationSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Coderoom',
    url: 'https://codroom.com',
    logo: 'https://codroom.com/logo.png',
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: '+98-919-701-5760',
      contactType: 'customer service',
      email: 'hello@codroom.com',
      availableLanguage: 'Persian',
    },
    sameAs: [
      'https://t.me/Reyhane_naderi',
    ],
  }

  const websiteSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'Coderoom',
    url: 'https://codroom.com',
    potentialAction: {
      '@type': 'SearchAction',
      target: 'https://codroom.com/search?q={search_term_string}',
      'query-input': 'required name=search_term_string',
    },
  }
  const features = [
    {
      icon: Newspaper,
      title: 'اخبار فناوری',
      description: 'آخرین اخبار و به‌روزرسانی‌های دنیای فناوری، برنامه‌نویسی و هوش مصنوعی',
      href: '/news',
      color: 'from-primary-500 to-primary-700',
    },
    {
      icon: Store,
      title: 'بازار دامنه',
      description: 'خرید و فروش دامنه‌های اینترنتی با امنیت و اعتماد کامل',
      href: '/domains',
      color: 'from-secondary-500 to-secondary-700',
    },
    {
      icon: GraduationCap,
      title: 'آموزش و تutorials',
      description: 'آموزش‌های جامع و کاربردی در زمینه برنامه‌نویسی و هوش مصنوعی',
      href: '/tutorials',
      color: 'from-primary-600 to-secondary-600',
    },
    {
      icon: ShoppingCart,
      title: 'فروشگاه',
      description: 'تمپلیت‌ها و پلاگین‌های آماده برای پروژه‌های شما',
      href: '/store',
      color: 'from-secondary-400 to-primary-500',
    },
  ]

  const services = [
    {
      icon: Code,
      title: 'توسعه نرم‌افزار',
      description: 'توسعه اپلیکیشن‌های وب و موبایل با آخرین تکنولوژی‌ها',
    },
    {
      icon: Sparkles,
      title: 'هوش مصنوعی',
      description: 'پیاده‌سازی راه‌حل‌های مبتنی بر AI و یادگیری ماشین',
    },
    {
      icon: Target,
      title: 'مشاوره فناوری',
      description: 'مشاوره تخصصی برای انتخاب بهترین راه‌حل‌های فناوری',
    },
    {
      icon: BookOpen,
      title: 'آموزش و تدریس',
      description: 'دوره‌های آموزشی جامع برای افراد و سازمان‌ها',
    },
  ]

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
      <div className="pt-20 bg-dark-bg">
      {/* Hero Section with Parallax */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-dark-bg">
  {/* Background Gradient */}
  <div className="absolute inset-0 bg-gradient-to-b from-dark-bg via-dark-surface to-dark-bg" />

  {/* Soft Accent Glow (Controlled & Clean) */}
  <div className="absolute inset-0 pointer-events-none">
    <div className="absolute top-24 left-24 w-80 h-80 bg-primary-500/10 rounded-full blur-3xl" />
    <div className="absolute bottom-24 right-24 w-96 h-96 bg-primary-500/5 rounded-full blur-3xl" />
  </div>

  {/* Parallax – Minimal & Single Color */}
  <div className="absolute inset-0 overflow-hidden pointer-events-none">
    <motion.div
      className="absolute top-1/3 left-1/4 w-72 h-72 bg-primary-500/10 rounded-full blur-3xl"
      animate={{ y: [0, -40, 0] }}
      transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
    />
  </div>

  <div className="container mx-auto px-4 relative z-10">
    <div className="grid md:grid-cols-2 gap-12 items-center">

      {/* Left Content */}
      <motion.div
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h1 className="text-5xl md:text-6xl font-bold mb-6 text-primary-500">
          به Coderoom خوش آمدید
        </h1>

        <h2 className="text-3xl md:text-4xl font-semibold mb-6 text-text-primary">
          پلتفرم چندمنظوره برای توسعه‌دهندگان، طراحان و علاقه‌مندان به فناوری
        </h2>

        <p className="text-lg text-text-secondary mb-6 leading-relaxed">
          در Coderoom می‌توانید:
          <br />- دامنه‌های ارزشمند را خرید و فروش کنید (با کارمزد شفاف ۱۰٪)
          <br />- قالب‌ها و پلاگین‌های آماده را منتشر کنید و بفروشید
          <br />- آموزش‌های برنامه‌نویسی، کریپتو و فارکس را رایگان یا پولی منتشر کنید
          <br />- سرویس‌های هاستینگ و وب‌سایت‌های آماده را تبلیغ کنید
          <br />- از طریق پنل کاربری، محصولات و مقالات خود را مدیریت کنید
        </p>

        <p className="text-lg text-text-muted mb-8 leading-relaxed">
          Coderoom با طراحی مدرن، پنل کاربری ساده و قوانین شفاف،
          بستری امن و حرفه‌ای برای رشد کسب‌وکارهای آنلاین فراهم کرده است.
        </p>

        {/* Actions */}
        <div className="flex flex-wrap gap-4 mb-8">
          <Link
            href="/domains"
            className="px-6 py-3 bg-success-500 text-dark-bg rounded-lg
                       hover:bg-success-600 transition-all duration-300
                       shadow-lg hover:shadow-2xl hover:scale-105"
          >
            خرید دامنه
          </Link>

          <Link
            href="/templates"
            className="px-6 py-3 bg-dark-surface text-primary-500
                       border border-primary-500 rounded-lg
                       hover:bg-primary-500 hover:text-white
                       transition-all duration-300"
          >
            فروش قالب
          </Link>
        </div>

        {/* Contact */}
        <div className="flex items-center space-x-6 space-x-reverse text-text-secondary">
          <div className="flex items-center space-x-2 space-x-reverse">
            <Phone className="text-primary-500" size={20} />
            <span>021-6519-69-92</span>
          </div>
          <div className="flex items-center space-x-2 space-x-reverse">
            <MessageCircle className="text-primary-500" size={20} />
            <span>@Reyhane_naderi</span>
          </div>
        </div>
      </motion.div>

      {/* Right Image */}
      <motion.div
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="relative"
      >
        <div className="relative w-full h-96 rounded-2xl overflow-hidden shadow-2xl">
          <Image
            src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&q=80"
            alt="Coderoom Platform"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        </div>
      </motion.div>

    </div>
  </div>
</section>


      {/* Features Section */}
      <section className="py-20 bg-dark-surface">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold mb-4 text-primary-500">خدمات و امکانات</h2>
            <p className="text-dark-text/70 text-lg">پلتفرم جامع برای تمام نیازهای فناوری شما</p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon
              return (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ y: -10 }}
                  className="group"
                >
                  <Link href={feature.href}>
                    <div className="bg-dark-bg rounded-xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 border border-primary-500/20 h-full">
                      <div className="w-16 h-16 rounded-lg bg-primary-500/20 border border-primary-500/30 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                        <Icon className="text-primary-500 text-2xl" />
                      </div>
                      <h3 className="text-xl font-bold mb-2 text-dark-text">{feature.title}</h3>
                      <p className="text-dark-text/70 text-sm leading-relaxed">{feature.description}</p>
                    </div>
                  </Link>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* About Preview Section */}
      <section className="py-20 bg-dark-bg border-t border-primary-500/20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="relative w-full h-96 rounded-2xl overflow-hidden shadow-2xl">
                <Image
                  src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&q=80"
                  alt="About Reyhaneh Naderi"
                  fill
                  className="object-cover"
                />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-bold mb-6 text-primary-500">درباره من</h2>
              <p className="text-dark-text/70 mb-4 leading-relaxed">
                من ریحانه نادری هستم، یک متخصص پرشور در زمینه فناوری اطلاعات، برنامه‌نویسی و هوش مصنوعی. 
                با سال‌ها تجربه در توسعه نرم‌افزار و کار با تکنولوژی‌های پیشرفته، هدف من به‌اشتراک‌گذاری 
                دانش و کمک به جامعه توسعه‌دهندگان است.
              </p>
              <p className="text-gray-600 mb-6 leading-relaxed">
                در این وب‌سایت، من آخرین اخبار و روندهای فناوری را پوشش می‌دهم، آموزش‌های عملی ارائه می‌دهم 
                و ابزارهای مفیدی برای توسعه‌دهندگان فراهم می‌کنم.
              </p>
              <Link
                href="/about"
                className="inline-flex items-center space-x-2 space-x-reverse px-6 py-3 bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition-all duration-300 shadow-lg hover:shadow-xl"
              >
                <span>بیشتر بدانید</span>
                <ArrowLeft size={20} />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Crypto Prices Section */}
      <section className="py-20 bg-dark-surface border-t border-primary-500/20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <h2 className="text-4xl font-bold mb-4 text-primary-500 text-center">قیمت‌های لحظه‌ای</h2>
            <p className="text-dark-text/70 text-lg text-center">پیگیری قیمت ارزهای دیجیتال، طلا و سکه</p>
          </motion.div>
          <CryptoPrices />
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-dark-bg border-t border-primary-500/20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold mb-4 text-primary-500">خدمات من</h2>
            <p className="text-dark-text/70 text-lg">خدمات تخصصی در زمینه فناوری و برنامه‌نویسی</p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => {
              const Icon = service.icon
              return (
                <motion.div
                  key={service.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ y: -10 }}
                  className="bg-dark-surface rounded-xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 border border-primary-500/20"
                >
                  <div className="w-16 h-16 rounded-lg bg-primary-500/20 border border-primary-500/30 flex items-center justify-center mb-4">
                    <Icon className="text-primary-500" size={32} />
                  </div>
                  <h3 className="text-xl font-bold mb-2 text-dark-text">{service.title}</h3>
                  <p className="text-dark-text/70 text-sm leading-relaxed">{service.description}</p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Why Choose Section */}
      <section className="py-20 bg-dark-surface border-t border-primary-500/20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold mb-4 text-primary-500">چرا ما را انتخاب کنید؟</h2>
            <p className="text-dark-text/70 text-lg">مزایای کار با ما</p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              {
                icon: Zap,
                title: 'سرعت بالا',
                description: 'ارائه راه‌حل‌های سریع و کارآمد برای پروژه‌های شما',
              },
              {
                icon: Target,
                title: 'دقت و کیفیت',
                description: 'تضمین کیفیت بالا و دقت در تمام پروژه‌ها',
              },
              {
                icon: Sparkles,
                title: 'تکنولوژی‌های روز',
                description: 'استفاده از آخرین تکنولوژی‌ها و بهترین روش‌ها',
              },
            ].map((item, index) => {
              const Icon = item.icon
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-dark-bg rounded-xl p-6 shadow-lg text-center border border-primary-500/20"
                >
                  <div className="w-16 h-16 rounded-full bg-primary-500/20 border border-primary-500/30 flex items-center justify-center mx-auto mb-4">
                    <Icon className="text-primary-500" size={32} />
                  </div>
                  <h3 className="text-xl font-bold mb-2 text-dark-text">{item.title}</h3>
                  <p className="text-dark-text/70 text-sm">{item.description}</p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-dark-bg border-t border-primary-500/20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { number: '500+', label: 'مقالات منتشر شده' },
              { number: '1000+', label: 'کاربر فعال' },
              { number: '50+', label: 'تمپلیت و پلاگین' },
              { number: '200+', label: 'دامنه موجود' },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-5xl font-bold text-primary-500 mb-2">{stat.number}</div>
                <div className="text-dark-text/70">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
    </>
  )
}

