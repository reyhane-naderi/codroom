'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { Search, Tag, Calendar, User, Plus, Info } from 'lucide-react'

const sampleDomains = [
  {
    id: 1,
    domain: 'app-learning.ir',
    price: 3800000,
    description: 'ترکیب واضح اپ + یادگیری، مناسب برند آموزشی اپ محور',
    useCase: 'پلتفرم آموزش مبتنی بر اپ، لاندر برای دوره‌های موبایل',
    category: 'آموزشی',
    listedDate: '2024-01-10',
    seller: 'Coderoom',
    pricingReason: 'ترکیب واضح اپ + یادگیری، مناسب برند آموزشی اپ محور',
  },
  {
    id: 2,
    domain: 'applicat.ir',
    price: 1600000,
    description: 'مخفف مبهم، شباهت به "application" اما کم‌وضوح',
    useCase: 'بلاگ/پرتال کوتاه‌نوشته‌های اپ و تکنولوژی',
    category: 'فناوری',
    listedDate: '2024-01-08',
    seller: 'Coderoom',
    pricingReason: 'مخفف مبهم، شباهت به "application" اما کم‌وضوح',
  },
  {
    id: 3,
    domain: 'applicator.ir',
    price: 2200000,
    description: 'کلمه انگلیسی عام، برندپذیر اما عمومی',
    useCase: 'برند ابزار/ماژول‌های نرم‌افزاری یا قطعات صنعتی',
    category: 'تجاری',
    listedDate: '2024-01-05',
    seller: 'Coderoom',
    pricingReason: 'کلمه انگلیسی عام، برندپذیر اما عمومی',
  },
  {
    id: 4,
    domain: 'buyname.ir',
    price: 3400000,
    description: 'نام دقیق و تجاری برای خرید نام دامنه',
    useCase: 'بازار خرید و فروش دامنه‌ها',
    category: 'تجاری',
    listedDate: '2024-01-03',
    seller: 'Coderoom',
    pricingReason: 'نام دقیق و تجاری برای خرید نام دامنه',
  },
  {
    id: 5,
    domain: 'codroom.ir',
    price: 4000000,
    description: 'هسته برند Coderoom، کوتاه و به‌یادماندنی',
    useCase: 'وب‌سایت اصلی برند و هاب چندمنظوره',
    category: 'برند',
    listedDate: '2024-01-01',
    seller: 'Coderoom',
    pricingReason: 'هسته برند Coderoom، کوتاه و به‌یادماندنی',
  },
  {
    id: 6,
    domain: 'desker.ir',
    price: 2600000,
    description: 'برندپذیر برای «میزکار»، مناسب SaaS',
    useCase: 'داشبورد مدیریت پروژه/وظایف',
    category: 'فناوری',
    listedDate: '2024-01-12',
    seller: 'Coderoom',
    pricingReason: 'برندپذیر برای «میزکار»، مناسب SaaS',
  },
  {
    id: 7,
    domain: 'gol-doone.ir',
    price: 1200000,
    description: 'املای ترکیبی، قابلیت برند احساسی',
    useCase: 'فروشگاه گل و گیاه یا محتوای سبک زندگی',
    category: 'سبک زندگی',
    listedDate: '2024-01-11',
    seller: 'Coderoom',
    pricingReason: 'املای ترکیبی، قابلیت برند احساسی',
  },
  {
    id: 8,
    domain: 'goldooone.ir',
    price: 1000000,
    description: 'املای دشوار، سردرگم‌کننده، ارزش کمتر',
    useCase: 'نیازمند بازبرندسازی؛ وبلاگ شخصی/تفننی',
    category: 'سبک زندگی',
    listedDate: '2024-01-09',
    seller: 'Coderoom',
    pricingReason: 'املای دشوار، سردرگم‌کننده، ارزش کمتر',
  },
  {
    id: 9,
    domain: 'gptpluse.ir',
    price: 1100000,
    description: 'غلط املایی (plus)، وابسته ترند، ریسک‌دار',
    useCase: 'لندینگ ابزارهای هوش مصنوعی با نیاز به اصلاح نام',
    category: 'هوش مصنوعی',
    listedDate: '2024-01-07',
    seller: 'Coderoom',
    pricingReason: 'غلط املایی (plus)، وابسته ترند، ریسک‌دار',
  },
  {
    id: 10,
    domain: 'handi-crafts.ir',
    price: 1800000,
    description: 'مناسب صنایع‌دستی، املای انگلیسی، طولانی',
    useCase: 'مارکت‌پلیس هنرهای دست‌ساز',
    category: 'سبک زندگی',
    listedDate: '2024-01-06',
    seller: 'Coderoom',
    pricingReason: 'مناسب صنایع‌دستی، املای انگلیسی، طولانی',
  },
  {
    id: 11,
    domain: 'hasire.ir',
    price: 2000000,
    description: 'واژه فارسی روشن، قابلیت برند محلی',
    useCase: 'فروش حصیر، خانه‌محور/دکور سنتی',
    category: 'سبک زندگی',
    listedDate: '2024-01-04',
    seller: 'Coderoom',
    pricingReason: 'واژه فارسی روشن، قابلیت برند محلی',
  },
  {
    id: 12,
    domain: 'petstor.ir',
    price: 1300000,
    description: 'نزدیک به "pet store" اما ناقص',
    useCase: 'مطالب/فروش لوازم حیوانات خانگی',
    category: 'سبک زندگی',
    listedDate: '2024-01-02',
    seller: 'Coderoom',
    pricingReason: 'نزدیک به "pet store" اما ناقص',
  },
  {
    id: 13,
    domain: 'takmiz.ir',
    price: 2300000,
    description: 'کوتاه و ایرانی‌پسند، برندپذیر',
    useCase: 'سرویس تمیزکاری/بهینه‌سازی/مارکت خدمات',
    category: 'خدمات',
    listedDate: '2024-01-13',
    seller: 'Coderoom',
    pricingReason: 'کوتاه و ایرانی‌پسند، برندپذیر',
  },
  {
    id: 14,
    domain: 'workerdesk.ir',
    price: 2700000,
    description: 'ترکیب B2B روشن، مناسب نرم‌افزار',
    useCase: 'پلتفرم مدیریت نیروی کار و میزکار تیمی',
    category: 'فناوری',
    listedDate: '2024-01-14',
    seller: 'Coderoom',
    pricingReason: 'ترکیب B2B روشن، مناسب نرم‌افزار',
  },
]

export default function DomainsPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('همه')

  const categories = ['همه', 'برند', 'آموزشی', 'تجاری', 'فناوری', 'هوش مصنوعی', 'سبک زندگی', 'خدمات']

  const filteredDomains = sampleDomains.filter(domain => {
    const matchesSearch = domain.domain.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         domain.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === 'همه' || domain.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('fa-IR').format(price) + ' تومان'
  }

  return (
    <div className="pt-20 min-h-screen bg-dark-bg">
      <div className="container mx-auto px-4 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary-500 to-secondary-500 bg-clip-text text-transparent">بازار دامنه</h1>
          <p className="text-dark-text/80 text-lg">
            خرید و فروش دامنه‌های اینترنتی با امنیت و اعتماد کامل
          </p>
        </motion.div>

        {/* Search and Filter */}
        <div className="bg-dark-surface rounded-xl p-6 shadow-2xl border border-primary-500/30 mb-8">
          <div className="grid md:grid-cols-2 gap-4">
            <div className="relative">
              <Search className="absolute right-4 top-1/2 transform -translate-y-1/2 text-dark-text/50" size={20} />
              <input
                type="text"
                placeholder="جستجوی دامنه..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pr-12 pl-4 py-3 border border-primary-500/30 bg-dark-bg text-dark-text rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
              />
            </div>
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-lg transition-colors ${
                    selectedCategory === category
                      ? 'bg-gradient-to-r from-primary-500 to-secondary-500 text-white shadow-lg'
                      : 'bg-dark-bg text-dark-text/70 hover:bg-primary-500/20 hover:text-primary-400 border border-primary-500/30'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mb-8 flex flex-wrap gap-4">
          <Link
            href="/domains/buy"
            className="inline-flex items-center space-x-2 space-x-reverse bg-gradient-to-r from-primary-500 to-secondary-500 text-white px-6 py-3 rounded-lg hover:from-primary-600 hover:to-secondary-600 transition-colors shadow-lg font-semibold"
          >
            <span>خرید دامنه</span>
          </Link>
          <Link
            href="/domains/add"
            className="inline-flex items-center space-x-2 space-x-reverse bg-dark-surface border border-primary-500/30 text-primary-400 px-6 py-3 rounded-lg hover:bg-primary-500/20 transition-colors"
          >
            <Plus size={20} />
            <span>فروش دامنه</span>
          </Link>
          <Link
            href="/domains/rules"
            className="inline-flex items-center space-x-2 space-x-reverse bg-dark-surface border border-primary-500/30 text-dark-text/70 px-6 py-3 rounded-lg hover:bg-primary-500/20 hover:text-primary-400 transition-colors"
          >
            <Info size={20} />
            <span>قوانین و کارمزد</span>
          </Link>
        </div>

        {/* Domains Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredDomains.map((domain, index) => (
            <motion.div
              key={domain.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="bg-dark-surface rounded-xl overflow-hidden shadow-2xl border border-primary-500/30 hover:border-primary-400/50 transition-all duration-300"
            >
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-primary-400 bg-clip-text text-transparent">{domain.domain}</h3>
                  <span className="bg-primary-500/20 text-cyan-400 px-3 py-1 rounded-full text-sm border border-primary-500/30">
                    {domain.category}
                  </span>
                </div>
                <p className="text-dark-text/70 mb-3">{domain.description}</p>
                <div className="mb-3 p-3 bg-primary-500/10 border border-primary-500/20 rounded-lg">
                  <div className="text-xs text-primary-400 mb-1">کاربرد پیشنهادی:</div>
                  <div className="text-sm text-dark-text/80">{domain.useCase}</div>
                </div>
                <div className="flex items-center justify-between text-sm text-dark-text/60 mb-4">
                  <div className="flex items-center space-x-1 space-x-reverse">
                    <Calendar size={14} />
                    <span>{domain.listedDate}</span>
                  </div>
                  <div className="flex items-center space-x-1 space-x-reverse">
                    <User size={14} />
                    <span>{domain.seller}</span>
                  </div>
                </div>
                <div className="flex items-center justify-between pt-4 border-t border-primary-500/30">
                  <div>
                    <div className="text-sm text-dark-text/60">قیمت</div>
                    <div className="text-2xl font-bold text-cyan-400">{formatPrice(domain.price)}</div>
                  </div>
                  <Link
                    href={`/domains/${domain.id}`}
                    className="bg-gradient-to-r from-primary-500 to-secondary-500 text-white px-6 py-2 rounded-lg hover:from-primary-600 hover:to-secondary-600 transition-all duration-300 shadow-lg inline-block"
                  >
                    مشاهده جزئیات
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {filteredDomains.length === 0 && (
          <div className="text-center py-12">
            <p className="text-dark-text/60 text-lg">دامنه‌ای یافت نشد</p>
          </div>
        )}
      </div>
    </div>
  )
}

