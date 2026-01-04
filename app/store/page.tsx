'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { ShoppingCart, Star, Tag, Search, Plus, Info } from 'lucide-react'
import { useCartStore } from '@/store/cartStore'

const products = [
  {
    id: 1,
    name: 'تمپلیت وب‌سایت شرکتی',
    description: 'تمپلیت مدرن و واکنش‌گرا برای وب‌سایت‌های شرکتی',
    price: 500000,
    image: 'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=800&q=80',
    category: 'تمپلیت',
    rating: 4.8,
    sales: 120,
  },
  {
    id: 2,
    name: 'پلاگین مدیریت محتوا',
    description: 'پلاگین قدرتمند برای مدیریت محتوای وب‌سایت',
    price: 300000,
    image: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?w=800&q=80',
    category: 'پلاگین',
    rating: 4.6,
    sales: 85,
  },
  {
    id: 3,
    name: 'تمپلیت فروشگاه آنلاین',
    description: 'تمپلیت کامل برای راه‌اندازی فروشگاه اینترنتی',
    price: 800000,
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&q=80',
    category: 'تمپلیت',
    rating: 4.9,
    sales: 200,
  },
  {
    id: 4,
    name: 'پلاگین امنیتی پیشرفته',
    description: 'افزایش امنیت وب‌سایت با پلاگین امنیتی',
    price: 400000,
    image: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=800&q=80',
    category: 'پلاگین',
    rating: 4.7,
    sales: 150,
  },
  {
    id: 5,
    name: 'تمپلیت پورتفولیو',
    description: 'تمپلیت زیبا برای نمایش نمونه کارها',
    price: 350000,
    image: 'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=800&q=80',
    category: 'تمپلیت',
    rating: 4.5,
    sales: 95,
  },
  {
    id: 6,
    name: 'پلاگین بهینه‌سازی SEO',
    description: 'بهینه‌سازی وب‌سایت برای موتورهای جستجو',
    price: 250000,
    image: 'https://images.unsplash.com/photo-1432888622747-4eb9a8f2d1c6?w=800&q=80',
    category: 'پلاگین',
    rating: 4.8,
    sales: 180,
  },
]

export default function StorePage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('همه')
  const addToCart = useCartStore((state) => state.addToCart)

  const categories = ['همه', 'تمپلیت', 'پلاگین', 'وب‌سایت آماده']

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === 'همه' || product.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('fa-IR').format(price) + ' تومان'
  }

  return (
    <div className="pt-20 min-h-screen bg-white">
      <div className="container mx-auto px-4 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-gray-800">فروشگاه</h1>
          <p className="text-gray-600 text-lg">
            تمپلیت‌ها، پلاگین‌ها و وب‌سایت‌های آماده برای پروژه‌های شما
          </p>
        </motion.div>

        {/* Commission Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-primary-500/10 border border-primary-500/30 rounded-xl p-6 mb-8"
        >
          <div className="flex items-start space-x-3 space-x-reverse">
            <Info className="text-primary-500 flex-shrink-0 mt-1" size={24} />
            <div>
              <h3 className="text-lg font-bold text-primary-500 mb-2">کارمزد Coderoom</h3>
              <p className="text-gray-700 text-sm">
                کارمزد ثابت <span className="text-primary-600 font-bold">10%</span> از هر تراکنش. 
                تسویه حساب به صورت دوره‌ای انجام می‌شود.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Add Product Button */}
        <div className="mb-8">
          <Link
            href="/store/add"
            className="inline-flex items-center space-x-2 space-x-reverse bg-gradient-to-r from-primary-500 to-secondary-500 text-white px-6 py-3 rounded-lg hover:from-primary-600 hover:to-secondary-600 transition-colors shadow-lg font-semibold"
          >
            <Plus size={20} />
            <span>افزودن محصول برای فروش</span>
          </Link>
        </div>

        {/* Search and Filter */}
        <div className="bg-white rounded-xl p-6 shadow-lg mb-8">
          <div className="grid md:grid-cols-2 gap-4">
            <div className="relative">
              <Search className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="جستجوی محصول..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pr-12 pl-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-600 focus:border-transparent outline-none"
              />
            </div>
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-lg transition-colors ${
                    selectedCategory === category
                      ? 'bg-gradient-to-r from-primary-600 to-secondary-500 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300"
            >
              <div className="relative h-48 w-full">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-cover"
                />
                <div className="absolute top-4 right-4 bg-gradient-to-r from-primary-600 to-secondary-500 text-white px-3 py-1 rounded-full text-sm flex items-center space-x-1 space-x-reverse">
                  <Tag size={14} />
                  <span>{product.category}</span>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2 text-gray-800">{product.name}</h3>
                <p className="text-gray-600 text-sm mb-4 line-clamp-2">{product.description}</p>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-1 space-x-reverse">
                    <Star className="text-yellow-400 fill-yellow-400" size={14} />
                    <span className="text-sm text-gray-600">{product.rating}</span>
                    <span className="text-sm text-gray-400">({product.sales} فروش)</span>
                  </div>
                </div>
                <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                  <div className="text-2xl font-bold text-gray-800">{formatPrice(product.price)}</div>
                  <button
                    onClick={() => addToCart(product)}
                    className="bg-accent-green text-white px-6 py-2 rounded-lg hover:bg-accent-green/90 transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105 flex items-center space-x-2 space-x-reverse font-semibold"
                  >
                    <ShoppingCart size={18} />
                    <span>افزودن به سبد</span>
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">محصولی یافت نشد</p>
          </div>
        )}
      </div>
    </div>
  )
}

