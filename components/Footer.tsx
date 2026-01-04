'use client'

import Link from 'next/link'
import { Send, MessageCircle, Phone, Mail, Github, LinkedinIcon, MessageSquare } from 'lucide-react'
import { motion } from 'framer-motion'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  const socialLinks = [
    { icon: MessageSquare, href: '#', label: 'Telegram', hoverColor: 'hover:text-accent-orange' },
    { icon: MessageCircle, href: '#', label: 'WhatsApp', hoverColor: 'hover:text-accent-green' },
    { icon: Github, href: '#', label: 'GitHub', hoverColor: 'hover:text-primary-500' },
    { icon: LinkedinIcon, href: '#', label: 'LinkedIn', hoverColor: 'hover:text-primary-500' },
  ]

  const quickLinks = [
    { href: '/', label: 'خانه' },
    { href: '/news', label: 'اخبار فناوری' },
    { href: '/domains', label: 'بازار دامنه' },
    { href: '/tutorials', label: 'آموزش' },
    { href: '/store', label: 'فروشگاه' },
    { href: '/blog', label: 'وبلاگ' },
    { href: '/about', label: 'درباره من' },
    { href: '/contact', label: 'تماس با ما' },
  ]

  return (
    <footer className="bg-dark-footer text-dark-text/80 mt-20 border-t border-primary-500/20">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* About Section */}
          <div>
            <h3 className="text-xl font-bold mb-4 text-primary-500">زینب نادرینژاد</h3>
            <p className="text-dark-text/60 text-sm leading-relaxed">
              توسعه‌دهنده نرم‌افزار و دانشجوی کارشناسی ارشد. ارائه آخرین اخبار، آموزش‌ها و خدمات در حوزه فناوری.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-bold mb-4 text-dark-text">لینک‌های سریع</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-dark-text/60 hover:text-primary-500 transition-colors text-sm block"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-xl font-bold mb-4 text-dark-text">اطلاعات تماس</h3>
            <ul className="space-y-3">
              <li className="flex items-center space-x-2 space-x-reverse text-dark-text/60 text-sm">
                <Phone className="text-primary-500" size={16} />
                <a href="tel:09197015760" className="hover:text-primary-400 transition-colors">09197015760</a>
              </li>
              <li className="flex items-center space-x-2 space-x-reverse text-dark-text/60 text-sm">
                <MessageSquare className="text-primary-500" size={16} />
                <a href="https://t.me/Reyhane_naderi" target="_blank" rel="noopener noreferrer" className="hover:text-primary-400 transition-colors">@Reyhane_naderi</a>
              </li>
              <li className="flex items-center space-x-2 space-x-reverse text-dark-text/60 text-sm">
                <Mail className="text-primary-500" size={16} />
                <a href="mailto:hello@coderoom.ir" className="hover:text-primary-400 transition-colors">hello@coderoom.ir</a>
              </li>
              <li className="flex items-center space-x-2 space-x-reverse text-dark-text/60 text-sm">
                <Mail className="text-primary-500" size={16} />
                <a href="mailto:support@coderoom.ir" className="hover:text-primary-400 transition-colors">support@coderoom.ir</a>
              </li>
            </ul>
          </div>

          {/* Social Media */}
          <div>
            <h3 className="text-xl font-bold mb-4 text-dark-text">شبکه‌های اجتماعی</h3>
            <div className="flex space-x-4 space-x-reverse">
              {socialLinks.map((social) => {
                const Icon = social.icon
                return (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    whileHover={{ scale: 1.2, y: -5 }}
                    whileTap={{ scale: 0.9 }}
                    className={`text-primary-500 ${social.hoverColor} text-2xl transition-colors`}
                    aria-label={social.label}
                  >
                    <Icon />
                  </motion.a>
                )
              })}
            </div>
          </div>
        </div>

        <div className="border-t border-primary-500/20 mt-8 pt-8 text-center text-dark-text/60 text-sm">
          <p>© {currentYear} زینب نادرینژاد. تمامی حقوق محفوظ است.</p>
        </div>
      </div>
    </footer>
  )
}
