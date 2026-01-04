'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { Search, ArrowLeft, ShoppingCart, Info, CheckCircle } from 'lucide-react'

export default function BuyDomainPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [priceRange, setPriceRange] = useState({ min: 0, max: 10000000 })

  return (
    <div className="pt-20 min-h-screen bg-dark-bg text-dark-text">
      <div className="container mx-auto px-4 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <Link
            href="/domains"
            className="inline-flex items-center space-x-2 space-x-reverse text-primary-400 hover:text-primary-300 mb-4"
          >
            <ArrowLeft size={20} />
            <span>بازگشت به بازار دامنه</span>
          </Link>
          <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary-500 to-secondary-500 bg-clip-text text-transparent">
            خرید دامنه
          </h1>
          <p className="text-dark-text/70 text-lg">
            جستجو و خرید دامنه‌های اینترنتی با بهترین قیمت‌ها
          </p>
        </motion.div>

        {/* Search Section */}
        <div className="bg-dark-surface rounded-xl p-6 shadow-2xl border border-primary-500/30 mb-8">
          <div className="relative mb-6">
            <Search className="absolute right-4 top-1/2 transform -translate-y-1/2 text-dark-text/50" size={24} />
            <input
              type="text"
              placeholder="جستجوی دامنه (مثال: coderoom.ir)"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pr-14 pl-4 py-4 border border-primary-500/30 bg-dark-bg text-dark-text rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none text-lg"
            />
          </div>
          
          {/* Price Filter */}
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-dark-text/80 text-sm font-semibold mb-2">حداقل قیمت (تومان)</label>
              <input
                type="number"
                value={priceRange.min}
                onChange={(e) => setPriceRange({ ...priceRange, min: parseInt(e.target.value) || 0 })}
                className="w-full px-4 py-2 border border-primary-500/30 bg-dark-bg text-dark-text rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
              />
            </div>
            <div>
              <label className="block text-dark-text/80 text-sm font-semibold mb-2">حداکثر قیمت (تومان)</label>
              <input
                type="number"
                value={priceRange.max}
                onChange={(e) => setPriceRange({ ...priceRange, max: parseInt(e.target.value) || 10000000 })}
                className="w-full px-4 py-2 border border-primary-500/30 bg-dark-bg text-dark-text rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
              />
            </div>
          </div>
        </div>

        {/* Info Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-dark-surface rounded-xl p-6 border border-primary-500/30"
          >
            <CheckCircle className="text-primary-500 mb-4" size={32} />
            <h3 className="text-xl font-bold mb-2 text-dark-text">امنیت کامل</h3>
            <p className="text-dark-text/70 text-sm">
              تمام دامنه‌ها با تایید مالکیت و انتقال امن ارائه می‌شوند
            </p>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-dark-surface rounded-xl p-6 border border-primary-500/30"
          >
            <ShoppingCart className="text-primary-500 mb-4" size={32} />
            <h3 className="text-xl font-bold mb-2 text-dark-text">پرداخت آسان</h3>
            <p className="text-dark-text/70 text-sm">
              پرداخت آنلاین و دریافت فاکتور رسمی پس از خرید
            </p>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-dark-surface rounded-xl p-6 border border-primary-500/30"
          >
            <Info className="text-primary-500 mb-4" size={32} />
            <h3 className="text-xl font-bold mb-2 text-dark-text">پشتیبانی 24/7</h3>
            <p className="text-dark-text/70 text-sm">
              تیم پشتیبانی Coderoom در تمام مراحل خرید همراه شماست
            </p>
          </motion.div>
        </div>

        {/* Process Steps */}
        <div className="bg-dark-surface rounded-xl p-8 border border-primary-500/30">
          <h2 className="text-2xl font-bold mb-6 text-primary-500">فرآیند خرید دامنه</h2>
          <div className="space-y-6">
            {[
              { step: 1, title: 'جستجو و انتخاب', desc: 'دامنه مورد نظر خود را جستجو و انتخاب کنید' },
              { step: 2, title: 'افزودن به سبد', desc: 'دامنه را به سبد خرید اضافه کنید' },
              { step: 3, title: 'تسویه حساب', desc: 'پرداخت آنلاین و دریافت فاکتور' },
              { step: 4, title: 'انتقال مالکیت', desc: 'هماهنگی انتقال دامنه و دریافت دسترسی' },
            ].map((item, index) => (
              <div key={item.step} className="flex items-start space-x-4 space-x-reverse">
                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-gradient-to-r from-primary-500 to-secondary-500 flex items-center justify-center text-white font-bold">
                  {item.step}
                </div>
                <div>
                  <h3 className="text-lg font-bold text-dark-text mb-1">{item.title}</h3>
                  <p className="text-dark-text/70">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

