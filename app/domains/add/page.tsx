'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { useAuthStore } from '@/store/authStore'
import { ArrowLeft, Tag, DollarSign, FileText, AlertCircle, CheckCircle, Percent } from 'lucide-react'

export default function AddDomainPage() {
  const router = useRouter()
  const { isAuthenticated } = useAuthStore()
  const [formData, setFormData] = useState({
    domain: '',
    price: '',
    description: '',
    useCase: '',
    category: 'فناوری',
    ownershipStatus: 'confirmed',
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [acceptedRules, setAcceptedRules] = useState(false)

  const categories = ['برند', 'آموزشی', 'تجاری', 'فناوری', 'هوش مصنوعی', 'سبک زندگی', 'خدمات', 'سایر']

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!isAuthenticated) {
      alert('لطفاً ابتدا وارد شوید')
      return
    }

    if (!acceptedRules) {
      alert('لطفاً قوانین و کارمزد را مطالعه و تایید کنید')
      return
    }

    setIsSubmitting(true)
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500))
    setIsSubmitting(false)
    
    alert('دامنه با موفقیت اضافه شد! پس از بررسی، در بازار دامنه نمایش داده می‌شود.')
    router.push('/domains')
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value,
    }))
  }

  if (!isAuthenticated) {
    return (
      <div className="pt-20 min-h-screen bg-dark-bg text-dark-text flex items-center justify-center">
        <div className="text-center max-w-md">
          <AlertCircle className="text-primary-500 mx-auto mb-4" size={48} />
          <p className="text-dark-text/80 text-lg mb-4">برای افزودن دامنه باید وارد شوید</p>
          <Link
            href="/login"
            className="inline-flex items-center space-x-2 space-x-reverse bg-gradient-to-r from-primary-500 to-secondary-500 text-white px-6 py-3 rounded-lg hover:from-primary-600 hover:to-secondary-600 transition-colors"
          >
            <span>ورود / ثبت‌نام</span>
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="pt-20 min-h-screen bg-dark-bg text-dark-text">
      <div className="container mx-auto px-4 py-12 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <Link
            href="/domains"
            className="inline-flex items-center space-x-2 space-x-reverse text-primary-400 hover:text-primary-300 mb-4"
          >
            <ArrowLeft size={20} />
            <span>بازگشت به بازار دامنه</span>
          </Link>
          <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary-500 to-secondary-500 bg-clip-text text-transparent">
            افزودن دامنه برای فروش
          </h1>
          <p className="text-dark-text/70 text-lg">
            دامنه خود را برای فروش در بازار Coderoom قرار دهید
          </p>
        </motion.div>

        {/* Commission Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-primary-500/10 border border-primary-500/30 rounded-xl p-6 mb-8"
        >
          <div className="flex items-start space-x-3 space-x-reverse">
            <Percent className="text-primary-500 flex-shrink-0 mt-1" size={24} />
            <div>
              <h3 className="text-lg font-bold text-primary-500 mb-2">کارمزد Coderoom</h3>
              <p className="text-dark-text/80 text-sm">
                کارمزد ثابت <span className="text-primary-400 font-bold">10%</span> از مبلغ فروش پس از تکمیل انتقال مالکیت کسر می‌شود.
              </p>
            </div>
          </div>
        </motion.div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Domain Name */}
          <div className="bg-dark-surface rounded-xl p-6 border border-primary-500/30">
            <label htmlFor="domain" className="block text-dark-text font-semibold mb-2 flex items-center space-x-2 space-x-reverse">
              <Tag className="text-primary-500" size={20} />
              <span>نام دامنه *</span>
            </label>
            <input
              type="text"
              id="domain"
              name="domain"
              value={formData.domain}
              onChange={handleChange}
              placeholder="مثال: coderoom.ir"
              className="w-full px-4 py-3 bg-dark-bg border border-primary-500/30 rounded-lg text-dark-text focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
              required
            />
            <p className="text-dark-text/60 text-xs mt-2">نام دامنه باید کامل و معتبر باشد</p>
          </div>

          {/* Price */}
          <div className="bg-dark-surface rounded-xl p-6 border border-primary-500/30">
            <label htmlFor="price" className="block text-dark-text font-semibold mb-2 flex items-center space-x-2 space-x-reverse">
              <DollarSign className="text-primary-500" size={20} />
              <span>قیمت پیشنهادی (تومان) *</span>
            </label>
            <input
              type="number"
              id="price"
              name="price"
              value={formData.price}
              onChange={handleChange}
              placeholder="مثال: 5000000"
              className="w-full px-4 py-3 bg-dark-bg border border-primary-500/30 rounded-lg text-dark-text focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
              required
              min="0"
            />
            <p className="text-dark-text/60 text-xs mt-2">قیمت را به تومان وارد کنید</p>
          </div>

          {/* Description */}
          <div className="bg-dark-surface rounded-xl p-6 border border-primary-500/30">
            <label htmlFor="description" className="block text-dark-text font-semibold mb-2">
              توضیح کوتاه دامنه *
            </label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows={3}
              placeholder="توضیح کوتاه درباره دامنه و دلیل قیمت‌گذاری..."
              className="w-full px-4 py-3 bg-dark-bg border border-primary-500/30 rounded-lg text-dark-text focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
              required
            />
          </div>

          {/* Use Case */}
          <div className="bg-dark-surface rounded-xl p-6 border border-primary-500/30">
            <label htmlFor="useCase" className="block text-dark-text font-semibold mb-2">
              کاربرد پیشنهادی *
            </label>
            <textarea
              id="useCase"
              name="useCase"
              value={formData.useCase}
              onChange={handleChange}
              rows={2}
              placeholder="مثال: پلتفرم آموزش مبتنی بر اپ، لاندر برای دوره‌های موبایل"
              className="w-full px-4 py-3 bg-dark-bg border border-primary-500/30 rounded-lg text-dark-text focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
              required
            />
          </div>

          {/* Category */}
          <div className="bg-dark-surface rounded-xl p-6 border border-primary-500/30">
            <label htmlFor="category" className="block text-dark-text font-semibold mb-2">
              دسته‌بندی *
            </label>
            <select
              id="category"
              name="category"
              value={formData.category}
              onChange={handleChange}
              className="w-full px-4 py-3 bg-dark-bg border border-primary-500/30 rounded-lg text-dark-text focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
              required
            >
              {categories.map((cat) => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

          {/* Ownership Status */}
          <div className="bg-dark-surface rounded-xl p-6 border border-primary-500/30">
            <label htmlFor="ownershipStatus" className="block text-dark-text font-semibold mb-2">
              وضعیت مالکیت *
            </label>
            <select
              id="ownershipStatus"
              name="ownershipStatus"
              value={formData.ownershipStatus}
              onChange={handleChange}
              className="w-full px-4 py-3 bg-dark-bg border border-primary-500/30 rounded-lg text-dark-text focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
              required
            >
              <option value="confirmed">تایید مالک - آماده انتقال</option>
              <option value="pending">در انتظار تایید</option>
            </select>
            <p className="text-dark-text/60 text-xs mt-2">مدارک مالکیت دامنه باید تایید شده باشد</p>
          </div>

          {/* Rules Acceptance */}
          <div className="bg-dark-surface rounded-xl p-6 border border-primary-500/30">
            <div className="flex items-start space-x-3 space-x-reverse">
              <input
                type="checkbox"
                id="acceptedRules"
                checked={acceptedRules}
                onChange={(e) => setAcceptedRules(e.target.checked)}
                className="mt-1 w-5 h-5 text-primary-500 border-primary-500/30 rounded focus:ring-primary-500"
                required
              />
              <label htmlFor="acceptedRules" className="text-dark-text/80 text-sm">
                قوانین و کارمزد <span className="text-primary-400 font-bold">10%</span> Coderoom را مطالعه کرده و می‌پذیرم. 
                <Link href="/domains/rules" className="text-primary-400 hover:text-primary-300 underline mr-1">
                  مطالعه قوانین
                </Link>
              </label>
            </div>
          </div>

          {/* Submit Button */}
          <div className="flex items-center space-x-4 space-x-reverse">
            <button
              type="submit"
              disabled={isSubmitting || !acceptedRules}
              className="flex-1 bg-gradient-to-r from-primary-500 to-secondary-500 text-white px-6 py-4 rounded-lg hover:from-primary-600 hover:to-secondary-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed font-semibold shadow-lg"
            >
              {isSubmitting ? 'در حال ارسال...' : 'افزودن دامنه'}
            </button>
            <Link
              href="/domains"
              className="px-6 py-4 bg-dark-surface border border-primary-500/30 text-dark-text rounded-lg hover:bg-primary-500/20 transition-colors"
            >
              انصراف
            </Link>
          </div>
        </form>
      </div>
    </div>
  )
}
