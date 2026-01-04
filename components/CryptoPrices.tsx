'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { TrendingUp, TrendingDown, Bitcoin, Coins, Gem } from 'lucide-react'

interface PriceData {
  name: string
  symbol: string
  price: number
  change: number
  icon: any
}

export default function CryptoPrices() {
  const [prices, setPrices] = useState<PriceData[]>([
    { name: 'بیت‌کوین', symbol: 'BTC', price: 42000000000, change: 2.5, icon: Bitcoin },
    { name: 'اتریوم', symbol: 'ETH', price: 150000000, change: -1.2, icon: Coins },
    { name: 'طلا', symbol: 'GOLD', price: 2800000, change: 0.8, icon: Gem },
    { name: 'سکه', symbol: 'COIN', price: 32000000, change: 1.5, icon: Gem },
  ])

  useEffect(() => {
    // Simulate real-time price updates
    const interval = setInterval(() => {
      setPrices(prev => prev.map(item => ({
        ...item,
        price: item.price + (Math.random() - 0.5) * item.price * 0.01,
        change: (Math.random() - 0.5) * 5,
      })))
    }, 5000)

    return () => clearInterval(interval)
  }, [])

  const formatPrice = (price: number) => {
    if (price > 1000000) {
      return new Intl.NumberFormat('fa-IR').format(Math.floor(price / 1000000)) + ' میلیون'
    }
    return new Intl.NumberFormat('fa-IR').format(Math.floor(price))
  }

  return (
    <div className="bg-dark-surface rounded-xl p-6 shadow-lg border border-primary-500/20">
      <h3 className="text-2xl font-bold mb-6 text-primary-500 flex items-center space-x-2 space-x-reverse">
        <Coins className="text-primary-500" size={28} />
        <span>قیمت‌های لحظه‌ای</span>
      </h3>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {prices.map((item, index) => {
          const Icon = item.icon
          const isPositive = item.change > 0
          return (
            <motion.div
              key={item.symbol}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-dark-bg rounded-lg p-4 border border-primary-500/20 hover:border-primary-500/40 hover:shadow-md transition-all"
            >
              <div className="flex items-center justify-between mb-2">
                <Icon className="text-primary-500" size={24} />
                <span className="text-xs text-dark-text/60">{item.symbol}</span>
              </div>
              <div className="text-sm text-dark-text/70 mb-1">{item.name}</div>
              <div className="text-lg font-bold text-dark-text mb-2">
                {formatPrice(item.price)} تومان
              </div>
              <div className={`flex items-center space-x-1 space-x-reverse text-sm ${
                isPositive ? 'text-accent-green' : 'text-red-500'
              }`}>
                {isPositive ? (
                  <TrendingUp size={16} />
                ) : (
                  <TrendingDown size={16} />
                )}
                <span>{Math.abs(item.change).toFixed(2)}%</span>
              </div>
            </motion.div>
          )
        })}
      </div>
    </div>
  )
}


