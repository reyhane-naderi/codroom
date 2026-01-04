'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { useAuthStore } from '@/store/authStore'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { 
  Plus, 
  Store, 
  BookOpen, 
  FileText, 
  ShoppingCart, 
  Settings, 
  LogOut,
  Globe,
  Package,
  GraduationCap
} from 'lucide-react'

export default function DashboardPage() {
  const { isAuthenticated, user, logout } = useAuthStore()
  const router = useRouter()
  const [activeTab, setActiveTab] = useState<'overview' | 'domains' | 'products' | 'articles'>('overview')

  if (!isAuthenticated) {
    router.push('/')
    return null
  }

  const actionCards = [
    {
      icon: Globe,
      title: 'افزودن دامنه',
      description: 'دامنه خود را برای فروش قرار دهید',
      href: '/domains/add',
      color: 'from-primary-500 to-secondary-500',
    },
    {
      icon: Package,
      title: 'افزودن محصول',
      description: 'قالب، پلاگین یا وب‌سایت آماده اضافه کنید',
      href: '/store/add',
      color: 'from-accent-green to-primary-500',
    },
    {
      icon: GraduationCap,
      title: 'افزودن مقاله/دوره',
      description: 'مقاله یا دوره آموزشی منتشر کنید',
      href: '/tutorials/add',
      color: 'from-secondary-500 to-primary-500',
    },
  ]

  return (
    <div className="pt-20 min-h-screen bg-dark-bg text-dark-text">
      <div className="container mx-auto px-4 py-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-primary-500 to-secondary-500 bg-clip-text text-transparent">
                پنل کاربری
              </h1>
              <p className="text-dark-text/70">خوش آمدید، {user?.name || 'کاربر'}</p>
            </div>
            <button
              onClick={logout}
              className="flex items-center space-x-2 space-x-reverse px-4 py-2 bg-red-500/20 text-red-400 rounded-lg hover:bg-red-500/30 transition-colors"
            >
              <LogOut size={20} />
              <span>خروج</span>
            </button>
          </div>
        </motion.div>

        {/* Action Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          {actionCards.map((card, index) => {
            const Icon = card.icon
            return (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5 }}
              >
                <Link href={card.href}>
                  <div className="bg-dark-surface rounded-xl p-6 border border-primary-500/30 hover:border-primary-400 transition-all h-full">
                    <div className={`w-16 h-16 rounded-lg bg-gradient-to-br ${card.color} flex items-center justify-center mb-4`}>
                      <Icon className="text-white" size={32} />
                    </div>
                    <h3 className="text-xl font-bold mb-2 text-dark-text">{card.title}</h3>
                    <p className="text-dark-text/70 text-sm">{card.description}</p>
                  </div>
                </Link>
              </motion.div>
            )
          })}
        </div>

        {/* Tabs */}
        <div className="bg-dark-surface rounded-xl border border-primary-500/30 overflow-hidden">
          <div className="flex border-b border-primary-500/30">
            {[
              { id: 'overview', label: 'نمای کلی', icon: Settings },
              { id: 'domains', label: 'دامنه‌های من', icon: Globe },
              { id: 'products', label: 'محصولات من', icon: Package },
              { id: 'articles', label: 'مقالات من', icon: BookOpen },
            ].map((tab) => {
              const Icon = tab.icon
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`flex-1 flex items-center justify-center space-x-2 space-x-reverse px-6 py-4 transition-colors ${
                    activeTab === tab.id
                      ? 'bg-primary-500/20 text-primary-400 border-b-2 border-primary-500'
                      : 'text-dark-text/70 hover:text-primary-400 hover:bg-primary-500/10'
                  }`}
                >
                  <Icon size={20} />
                  <span>{tab.label}</span>
                </button>
              )
            })}
          </div>

          {/* Tab Content */}
          <div className="p-6">
            {activeTab === 'overview' && (
              <div className="grid md:grid-cols-3 gap-6">
                <div className="bg-dark-bg rounded-lg p-6 border border-primary-500/20">
                  <div className="text-3xl font-bold text-primary-400 mb-2">0</div>
                  <div className="text-dark-text/70">دامنه‌های فعال</div>
                </div>
                <div className="bg-dark-bg rounded-lg p-6 border border-primary-500/20">
                  <div className="text-3xl font-bold text-primary-400 mb-2">0</div>
                  <div className="text-dark-text/70">محصولات منتشر شده</div>
                </div>
                <div className="bg-dark-bg rounded-lg p-6 border border-primary-500/20">
                  <div className="text-3xl font-bold text-primary-400 mb-2">0</div>
                  <div className="text-dark-text/70">مقالات منتشر شده</div>
                </div>
              </div>
            )}

            {activeTab === 'domains' && (
              <div className="text-center py-12">
                <Globe className="text-primary-500 mx-auto mb-4" size={48} />
                <p className="text-dark-text/70 mb-4">هنوز دامنه‌ای اضافه نکرده‌اید</p>
                <Link
                  href="/domains/add"
                  className="inline-flex items-center space-x-2 space-x-reverse bg-gradient-to-r from-primary-500 to-secondary-500 text-white px-6 py-3 rounded-lg hover:from-primary-600 hover:to-secondary-600 transition-colors"
                >
                  <Plus size={20} />
                  <span>افزودن دامنه</span>
                </Link>
              </div>
            )}

            {activeTab === 'products' && (
              <div className="text-center py-12">
                <Package className="text-primary-500 mx-auto mb-4" size={48} />
                <p className="text-dark-text/70 mb-4">هنوز محصولی اضافه نکرده‌اید</p>
                <Link
                  href="/store/add"
                  className="inline-flex items-center space-x-2 space-x-reverse bg-gradient-to-r from-primary-500 to-secondary-500 text-white px-6 py-3 rounded-lg hover:from-primary-600 hover:to-secondary-600 transition-colors"
                >
                  <Plus size={20} />
                  <span>افزودن محصول</span>
                </Link>
              </div>
            )}

            {activeTab === 'articles' && (
              <div className="text-center py-12">
                <BookOpen className="text-primary-500 mx-auto mb-4" size={48} />
                <p className="text-dark-text/70 mb-4">هنوز مقاله‌ای منتشر نکرده‌اید</p>
                <Link
                  href="/tutorials/add"
                  className="inline-flex items-center space-x-2 space-x-reverse bg-gradient-to-r from-primary-500 to-secondary-500 text-white px-6 py-3 rounded-lg hover:from-primary-600 hover:to-secondary-600 transition-colors"
                >
                  <Plus size={20} />
                  <span>افزودن مقاله</span>
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

