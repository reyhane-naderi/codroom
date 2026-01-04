'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { Phone, MessageCircle, Mail, Send, ArrowLeft } from 'lucide-react'

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitStatus('idle')

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500))

    setIsSubmitting(false)
    setSubmitStatus('success')
    setFormData({ name: '', email: '', phone: '', subject: '', message: '' })

    setTimeout(() => setSubmitStatus('idle'), 5000)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value,
    }))
  }

  return (
    <div className="pt-20 min-h-screen bg-dark-bg">
      <div className="container mx-auto px-4 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-primary-500">تماس با ما</h1>
          <p className="text-dark-text/70 text-lg">
            برای ارتباط با ما، از فرم زیر استفاده کنید یا از طریق روش‌های دیگر با ما در تماس باشید
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-dark-surface rounded-xl p-8 shadow-lg border border-primary-500/20"
          >
            <h2 className="text-2xl font-bold mb-6 text-primary-500">ارسال پیام</h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                  نام و نام خانوادگی
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-dark-bg border border-primary-500/30 text-dark-text rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all"
                  placeholder="نام خود را وارد کنید"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                  ایمیل
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-dark-bg border border-primary-500/30 text-dark-text rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all"
                  placeholder="email@example.com"
                />
              </div>

              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                  شماره تماس
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-dark-bg border border-primary-500/30 text-dark-text rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all"
                  placeholder="09123456789"
                />
              </div>

              <div>
                <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-2">
                  موضوع
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-dark-bg border border-primary-500/30 text-dark-text rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all"
                  placeholder="موضوع پیام"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                  پیام
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={6}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-600 focus:border-transparent outline-none transition-all resize-none"
                  placeholder="پیام خود را بنویسید..."
                />
              </div>

              {submitStatus === 'success' && (
                <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded-lg">
                  پیام شما با موفقیت ارسال شد!
                </div>
              )}

              {submitStatus === 'error' && (
                <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg">
                  خطا در ارسال پیام. لطفاً دوباره تلاش کنید.
                </div>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-primary-500 text-white py-3 rounded-lg font-semibold hover:bg-primary-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2 space-x-reverse"
              >
                {isSubmitting ? (
                  <>
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                    <span>در حال ارسال...</span>
                  </>
                ) : (
                  <>
                    <span>ارسال پیام</span>
                    <Send size={18} />
                  </>
                )}
              </button>
            </form>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            <div className="bg-dark-surface rounded-xl p-8 shadow-lg border border-primary-500/20">
              <h2 className="text-2xl font-bold mb-6 text-primary-500">اطلاعات تماس</h2>
              <div className="space-y-6">
                <div className="flex items-start space-x-4 space-x-reverse">
                  <div className="bg-primary-500/20 border border-primary-500/30 p-3 rounded-lg">
                        <Phone className="text-primary-500 text-xl" />
                      </div>
                      <div>
                        <h3 className="font-bold text-dark-text mb-1">تلفن</h3>
                        <a href="tel:09197015760" className="text-dark-text/70 hover:text-primary-500 transition-colors">
                          09197015760
                        </a>
                      </div>
                    </div>

                    <div className="flex items-start space-x-4 space-x-reverse">
                      <div className="bg-primary-500/20 border border-primary-500/30 p-3 rounded-lg">
                        <MessageCircle className="text-primary-500 text-xl" />
                      </div>
                      <div>
                        <h3 className="font-bold text-dark-text mb-1">تلگرام</h3>
                        <a href="https://t.me/Reyhane_naderi" target="_blank" rel="noopener noreferrer" className="text-dark-text/70 hover:text-primary-500 transition-colors">
                          @Reyhane_naderi
                        </a>
                      </div>
                    </div>

                    <div className="flex items-start space-x-4 space-x-reverse">
                      <div className="bg-primary-500/20 border border-primary-500/30 p-3 rounded-lg">
                        <Mail className="text-primary-500 text-xl" />
                      </div>
                      <div>
                        <h3 className="font-bold text-dark-text mb-1">ایمیل عمومی</h3>
                        <a href="mailto:hello@coderoom.ir" className="text-dark-text/70 hover:text-primary-500 transition-colors">
                          hello@coderoom.ir
                        </a>
                      </div>
                    </div>

                    <div className="flex items-start space-x-4 space-x-reverse">
                      <div className="bg-primary-500/20 border border-primary-500/30 p-3 rounded-lg">
                        <Mail className="text-primary-500 text-xl" />
                      </div>
                      <div>
                        <h3 className="font-bold text-dark-text mb-1">پشتیبانی</h3>
                        <a href="mailto:support@coderoom.ir" className="text-dark-text/70 hover:text-primary-500 transition-colors">
                          support@coderoom.ir
                        </a>
                      </div>
                    </div>

                    <div className="flex items-start space-x-4 space-x-reverse">
                      <div className="bg-primary-500/20 border border-primary-500/30 p-3 rounded-lg">
                        <Mail className="text-primary-500 text-xl" />
                      </div>
                      <div>
                        <h3 className="font-bold text-dark-text mb-1">فروش</h3>
                        <a href="mailto:sales@coderoom.ir" className="text-dark-text/70 hover:text-primary-500 transition-colors">
                          sales@coderoom.ir
                        </a>
                      </div>
                    </div>
              </div>
            </div>

            {/* Feedback Section */}
            <div className="bg-dark-surface rounded-xl p-8 shadow-lg border border-primary-500/20">
              <h2 className="text-2xl font-bold mb-4 text-primary-500">نظرات و پیشنهادات</h2>
              <p className="text-dark-text/70 mb-4">
                نظرات و پیشنهادات شما برای بهبود وب‌سایت بسیار ارزشمند است. لطفاً نظرات خود را با ما به‌اشتراک بگذارید.
              </p>
              <Link
                href="/contact#feedback"
                className="inline-flex items-center space-x-2 space-x-reverse text-primary-500 hover:text-primary-400 font-semibold"
              >
                <span>مشاهده نظرات</span>
                    <ArrowLeft size={18} />
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}

