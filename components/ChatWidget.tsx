'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MessageCircle, X, Send, Bot } from 'lucide-react'

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<Array<{ text: string; sender: 'user' | 'bot' }>>([
    { text: 'سلام! چطور می‌تونم کمکتون کنم؟', sender: 'bot' }
  ])
  const [inputValue, setInputValue] = useState('')

  const handleSend = () => {
    if (!inputValue.trim()) return

    // Add user message
    setMessages(prev => [...prev, { text: inputValue, sender: 'user' }])
    
    // Simulate bot response
    setTimeout(() => {
      const responses = [
        'لطفاً سوال خود را به صورت دقیق‌تر مطرح کنید.',
        'برای اطلاعات بیشتر می‌توانید با تیم پشتیبانی تماس بگیرید: 09197015760',
        'می‌توانید از طریق تلگرام با ما در ارتباط باشید: @Reyhane_naderi',
        'برای خرید دامنه یا محصول، به بخش مربوطه مراجعه کنید.',
      ]
      const randomResponse = responses[Math.floor(Math.random() * responses.length)]
      setMessages(prev => [...prev, { text: randomResponse, sender: 'bot' }])
    }, 1000)

    setInputValue('')
  }

  return (
    <>
      {/* Chat Button */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 left-6 z-50 bg-gradient-to-r from-primary-500 to-secondary-500 text-white p-4 rounded-full shadow-2xl hover:shadow-primary-500/50 transition-all"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        aria-label="باز کردن چت"
      >
        {isOpen ? <X size={24} /> : <MessageCircle size={24} />}
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="fixed bottom-24 left-6 w-96 h-[500px] bg-dark-surface border border-primary-500/30 rounded-2xl shadow-2xl z-50 flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-primary-500 to-secondary-500 p-4 flex items-center justify-between">
              <div className="flex items-center space-x-3 space-x-reverse">
                <Bot className="text-white" size={24} />
                <div>
                  <h3 className="text-white font-bold">پشتیبانی Coderoom</h3>
                  <p className="text-white/80 text-xs">آنلاین</p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="text-white hover:text-white/80 transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-dark-bg">
              {messages.map((msg, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[80%] rounded-lg p-3 ${
                      msg.sender === 'user'
                        ? 'bg-gradient-to-r from-primary-500 to-secondary-500 text-white'
                        : 'bg-dark-surface text-dark-text border border-primary-500/20'
                    }`}
                  >
                    <p className="text-sm">{msg.text}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Input */}
            <div className="p-4 border-t border-primary-500/30 bg-dark-surface">
              <div className="flex items-center space-x-2 space-x-reverse">
                <input
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                  placeholder="پیام خود را بنویسید..."
                  className="flex-1 px-4 py-2 bg-dark-bg border border-primary-500/30 rounded-lg text-dark-text focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none text-sm"
                />
                <button
                  onClick={handleSend}
                  className="bg-gradient-to-r from-primary-500 to-secondary-500 text-white p-2 rounded-lg hover:from-primary-600 hover:to-secondary-600 transition-colors"
                >
                  <Send size={18} />
                </button>
              </div>
              <p className="text-xs text-dark-text/60 mt-2 text-center">
                یا با ما تماس بگیرید: <a href="tel:09197015760" className="text-primary-400">09197015760</a>
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

