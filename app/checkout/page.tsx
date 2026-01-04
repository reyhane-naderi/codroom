'use client'

import { motion } from 'framer-motion'
import { useCartStore } from '@/store/cartStore'
import { useAuthStore } from '@/store/authStore'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import { FaLock, FaCreditCard, FaCheckCircle } from 'react-icons/fa'
import Image from 'next/image'

export default function CheckoutPage() {
  const router = useRouter()
  const items = useCartStore((state) => state.items)
  const clearCart = useCartStore((state) => state.clearCart)
  const { isAuthenticated } = useAuthStore()
  const [isProcessing, setIsProcessing] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)

  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/')
    }
  }, [isAuthenticated, router])

  const getTotal = useCartStore((state) => state.getTotal)

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('fa-IR').format(price) + ' تومان'
  }

  const handlePayment = async () => {
    setIsProcessing(true)
    // Simulate payment processing
    await new Promise(resolve => setTimeout(resolve, 2000))
    setIsProcessing(false)
    setIsSuccess(true)
    clearCart()
    
    setTimeout(() => {
      router.push('/store')
    }, 3000)
  }

  if (!isAuthenticated) {
    return null
  }

  if (items.length === 0 && !isSuccess) {
    return (
      <div className="pt-20 min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600 text-lg mb-4">سبد خرید شما خالی است</p>
          <a href="/store" className="bg-gradient-to-r from-primary-600 to-secondary-500 bg-clip-text text-transparent hover:text-primary-700">
            بازگشت به فروشگاه
          </a>
        </div>
      </div>
    )
  }

  if (isSuccess) {
    return (
      <div className="pt-20 min-h-screen bg-gray-50 flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white rounded-xl p-12 shadow-lg text-center max-w-md"
        >
          <FaCheckCircle className="text-6xl text-green-500 mx-auto mb-4" />
          <h2 className="text-3xl font-bold mb-4 text-gray-800">پرداخت موفق!</h2>
          <p className="text-gray-600 mb-6">سفارش شما با موفقیت ثبت شد.</p>
          <p className="text-sm text-gray-500">در حال انتقال به فروشگاه...</p>
        </motion.div>
      </div>
    )
  }

  return (
    <div className="pt-20 min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-12">
        <h1 className="text-4xl font-bold mb-8 text-gray-800">تسویه حساب</h1>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Order Summary */}
          <div className="md:col-span-2">
            <div className="bg-white rounded-xl p-6 shadow-lg mb-6">
              <h2 className="text-2xl font-bold mb-6 text-gray-800">خلاصه سفارش</h2>
              <div className="space-y-4">
                {items.map((item) => (
                  <div key={item.id} className="flex items-center space-x-4 space-x-reverse border-b border-gray-200 pb-4">
                    <div className="relative w-20 h-20 rounded-lg overflow-hidden flex-shrink-0">
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-800">{item.name}</h3>
                      <p className="text-sm text-gray-500">تعداد: {item.quantity}</p>
                    </div>
                    <div className="bg-gradient-to-r from-primary-600 to-secondary-500 bg-clip-text text-transparent font-bold">
                      {formatPrice(item.price * item.quantity)}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-lg">
              <h2 className="text-2xl font-bold mb-4 text-gray-800">روش پرداخت</h2>
              <div className="space-y-3">
                <label className="flex items-center space-x-3 space-x-reverse p-4 border-2 border-primary-600 rounded-lg cursor-pointer">
                  <input type="radio" name="payment" value="online" defaultChecked className="bg-gradient-to-r from-primary-600 to-secondary-500 bg-clip-text text-transparent" />
                  <FaCreditCard className="bg-gradient-to-r from-primary-600 to-secondary-500 bg-clip-text text-transparent text-xl" />
                  <span className="font-semibold">پرداخت آنلاین</span>
                </label>
                <label className="flex items-center space-x-3 space-x-reverse p-4 border-2 border-gray-200 rounded-lg cursor-pointer hover:border-gray-300">
                  <input type="radio" name="payment" value="cash" className="bg-gradient-to-r from-primary-600 to-secondary-500 bg-clip-text text-transparent" />
                  <span className="font-semibold">پرداخت در محل</span>
                </label>
              </div>
            </div>
          </div>

          {/* Payment Summary */}
          <div className="md:col-span-1">
            <div className="bg-white rounded-xl p-6 shadow-lg sticky top-24">
              <h2 className="text-2xl font-bold mb-6 text-gray-800">جمع کل</h2>
              <div className="space-y-4 mb-6">
                <div className="flex justify-between text-gray-600">
                  <span>جمع اقلام:</span>
                  <span>{formatPrice(getTotal())}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>مالیات:</span>
                  <span>{formatPrice(0)}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>هزینه ارسال:</span>
                  <span>{formatPrice(0)}</span>
                </div>
                <div className="border-t border-gray-200 pt-4 flex justify-between">
                  <span className="text-xl font-bold text-gray-800">جمع کل:</span>
                  <span className="text-2xl font-bold bg-gradient-to-r from-primary-600 to-secondary-500 bg-clip-text text-transparent">{formatPrice(getTotal())}</span>
                </div>
              </div>
              <button
                onClick={handlePayment}
                disabled={isProcessing}
                className="w-full bg-gradient-to-r from-primary-600 to-secondary-500 text-white py-4 rounded-lg font-semibold hover:from-primary-700 hover:to-secondary-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2 space-x-reverse"
              >
                {isProcessing ? (
                  <>
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                    <span>در حال پردازش...</span>
                  </>
                ) : (
                  <>
                    <FaLock />
                    <span>پرداخت امن</span>
                  </>
                )}
              </button>
              <p className="text-xs text-gray-500 text-center mt-4">
                پرداخت شما به صورت امن انجام می‌شود
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

