'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Server, Check, X, ExternalLink, Filter } from 'lucide-react'

interface HostingPlan {
  id: number
  provider: string
  name: string
  type: 'shared' | 'vps' | 'cloud'
  price: number
  currency: 'toman' | 'usd'
  features: {
    storage: string
    bandwidth: string
    support: string
    location: string
    ssl: boolean
    backup: boolean
  }
  link: string
  sponsored?: boolean
}

const hostingProviders: HostingPlan[] = [
  {
    id: 1,
    provider: 'Hostinger',
    name: 'پلن استارت',
    type: 'shared',
    price: 150000,
    currency: 'toman',
    features: {
      storage: '50 GB SSD',
      bandwidth: 'نامحدود',
      support: '24/7',
      location: 'ایران',
      ssl: true,
      backup: true,
    },
    link: 'https://hostinger.com',
    sponsored: true,
  },
  {
    id: 2,
    provider: 'Cloudflare',
    name: 'Workers Free',
    type: 'cloud',
    price: 0,
    currency: 'toman',
    features: {
      storage: '100,000 درخواست/روز',
      bandwidth: 'نامحدود',
      support: 'مستندات',
      location: 'جهانی',
      ssl: true,
      backup: false,
    },
    link: 'https://cloudflare.com',
  },
  {
    id: 3,
    provider: 'Vercel',
    name: 'Hobby',
    type: 'cloud',
    price: 0,
    currency: 'toman',
    features: {
      storage: '100 GB',
      bandwidth: 'نامحدود',
      support: 'Community',
      location: 'جهانی',
      ssl: true,
      backup: true,
    },
    link: 'https://vercel.com',
  },
  {
    id: 4,
    provider: 'DigitalOcean',
    name: 'Basic Droplet',
    type: 'vps',
    price: 500000,
    currency: 'toman',
    features: {
      storage: '25 GB SSD',
      bandwidth: '1 TB',
      support: '24/7',
      location: 'آمریکا',
      ssl: true,
      backup: true,
    },
    link: 'https://digitalocean.com',
  },
]

export default function HostingPage() {
  const [selectedType, setSelectedType] = useState<string>('all')
  const [priceRange, setPriceRange] = useState({ min: 0, max: 1000000 })
  const [locationFilter, setLocationFilter] = useState<string>('all')

  const types = ['all', 'shared', 'vps', 'cloud']
  const locations = ['all', 'ایران', 'آمریکا', 'جهانی']

  const filteredProviders = hostingProviders.filter(provider => {
    const matchesType = selectedType === 'all' || provider.type === selectedType
    const matchesPrice = provider.price >= priceRange.min && provider.price <= priceRange.max
    const matchesLocation = locationFilter === 'all' || provider.features.location === locationFilter
    return matchesType && matchesPrice && matchesLocation
  })

  const formatPrice = (price: number, currency: string) => {
    if (price === 0) return 'رایگان'
    if (currency === 'toman') {
      return new Intl.NumberFormat('fa-IR').format(price) + ' تومان/ماه'
    }
    return `$${price}/month`
  }

  return (
    <div className="pt-20 min-h-screen bg-dark-bg text-dark-text">
      <div className="container mx-auto px-4 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary-500 to-secondary-500 bg-clip-text text-transparent">
            مقایسه و خرید هاستینگ
          </h1>
          <p className="text-dark-text/70 text-lg">
            مقایسه بهترین سرویس‌های هاستینگ و انتخاب مناسب‌ترین پلن برای پروژه شما
          </p>
        </motion.div>

        {/* Filters */}
        <div className="bg-dark-surface rounded-xl p-6 shadow-2xl border border-primary-500/30 mb-8">
          <div className="flex items-center space-x-3 space-x-reverse mb-4">
            <Filter className="text-primary-500" size={24} />
            <h2 className="text-xl font-bold text-dark-text">فیلترها</h2>
          </div>
          
          <div className="grid md:grid-cols-3 gap-4">
            {/* Type Filter */}
            <div>
              <label className="block text-dark-text/80 text-sm font-semibold mb-2">نوع هاست</label>
              <select
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value)}
                className="w-full px-4 py-2 bg-dark-bg border border-primary-500/30 rounded-lg text-dark-text focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
              >
                {types.map(type => (
                  <option key={type} value={type}>
                    {type === 'all' ? 'همه' : type === 'shared' ? 'اشتراکی' : type === 'vps' ? 'VPS' : 'Cloud'}
                  </option>
                ))}
              </select>
            </div>

            {/* Location Filter */}
            <div>
              <label className="block text-dark-text/80 text-sm font-semibold mb-2">لوکیشن</label>
              <select
                value={locationFilter}
                onChange={(e) => setLocationFilter(e.target.value)}
                className="w-full px-4 py-2 bg-dark-bg border border-primary-500/30 rounded-lg text-dark-text focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
              >
                {locations.map(loc => (
                  <option key={loc} value={loc}>{loc === 'all' ? 'همه' : loc}</option>
                ))}
              </select>
            </div>

            {/* Price Range */}
            <div>
              <label className="block text-dark-text/80 text-sm font-semibold mb-2">حداکثر قیمت (تومان)</label>
              <input
                type="number"
                value={priceRange.max}
                onChange={(e) => setPriceRange({ ...priceRange, max: parseInt(e.target.value) || 1000000 })}
                className="w-full px-4 py-2 bg-dark-bg border border-primary-500/30 rounded-lg text-dark-text focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
              />
            </div>
          </div>
        </div>

        {/* Hosting Plans */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProviders.map((plan, index) => (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className={`bg-dark-surface rounded-xl p-6 border-2 ${
                plan.sponsored ? 'border-primary-500 shadow-lg shadow-primary-500/20' : 'border-primary-500/30'
              } hover:border-primary-400 transition-all`}
            >
              {plan.sponsored && (
                <div className="bg-primary-500/20 text-primary-400 px-3 py-1 rounded-full text-xs font-semibold mb-4 inline-block border border-primary-500/30">
                  اسپانسر
                </div>
              )}
              
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-2xl font-bold text-primary-400">{plan.provider}</h3>
                <Server className="text-primary-500" size={32} />
              </div>
              
              <h4 className="text-lg font-semibold text-dark-text mb-2">{plan.name}</h4>
              
              <div className="text-3xl font-bold text-primary-500 mb-6">
                {formatPrice(plan.price, plan.currency)}
              </div>

              <div className="space-y-3 mb-6">
                <div className="flex items-center space-x-2 space-x-reverse text-dark-text/80 text-sm">
                  <Check className="text-primary-500" size={16} />
                  <span>فضای ذخیره‌سازی: {plan.features.storage}</span>
                </div>
                <div className="flex items-center space-x-2 space-x-reverse text-dark-text/80 text-sm">
                  <Check className="text-primary-500" size={16} />
                  <span>پهنای باند: {plan.features.bandwidth}</span>
                </div>
                <div className="flex items-center space-x-2 space-x-reverse text-dark-text/80 text-sm">
                  <Check className="text-primary-500" size={16} />
                  <span>پشتیبانی: {plan.features.support}</span>
                </div>
                <div className="flex items-center space-x-2 space-x-reverse text-dark-text/80 text-sm">
                  <Check className="text-primary-500" size={16} />
                  <span>لوکیشن: {plan.features.location}</span>
                </div>
                <div className="flex items-center space-x-2 space-x-reverse text-dark-text/80 text-sm">
                  {plan.features.ssl ? (
                    <Check className="text-primary-500" size={16} />
                  ) : (
                    <X className="text-red-500" size={16} />
                  )}
                  <span>SSL رایگان</span>
                </div>
                <div className="flex items-center space-x-2 space-x-reverse text-dark-text/80 text-sm">
                  {plan.features.backup ? (
                    <Check className="text-primary-500" size={16} />
                  ) : (
                    <X className="text-red-500" size={16} />
                  )}
                  <span>بکاپ خودکار</span>
                </div>
              </div>

              <a
                href={plan.link}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-gradient-to-r from-primary-500 to-secondary-500 text-white px-6 py-3 rounded-lg hover:from-primary-600 hover:to-secondary-600 transition-all duration-300 shadow-lg flex items-center justify-center space-x-2 space-x-reverse font-semibold"
              >
                <span>مشاهده پلن</span>
                <ExternalLink size={18} />
              </a>
            </motion.div>
          ))}
        </div>

        {filteredProviders.length === 0 && (
          <div className="text-center py-12">
            <p className="text-dark-text/60 text-lg">هیچ پلنی با فیلترهای انتخابی یافت نشد</p>
          </div>
        )}
      </div>
    </div>
  )
}

