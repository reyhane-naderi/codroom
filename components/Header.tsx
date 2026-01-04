'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Home, 
  Newspaper, 
  Store, 
  GraduationCap, 
  ShoppingCart, 
  Mail, 
  BookOpen, 
  User,
  Menu,
  X,
  LogIn,
  LogOut,
  ChevronDown
} from 'lucide-react'
import Cart from './Cart'
import AuthModal from './AuthModal'
import Logo from './Logo'
import { useAuthStore } from '@/store/authStore'

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [authModalOpen, setAuthModalOpen] = useState(false)
  const [dropdownOpen, setDropdownOpen] = useState<string | null>(null)
  const pathname = usePathname()
  const { isAuthenticated, user, logout } = useAuthStore()

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navItems = [
    { href: '/', label: 'خانه', icon: Home },
    { href: '/news', label: 'اخبار', icon: Newspaper },
    { 
      href: '/domains', 
      label: 'بازار دامنه', 
      icon: Store,
      dropdown: [
        { href: '/domains', label: 'همه دامنه‌ها' },
        { href: '/domains/buy', label: 'خرید دامنه' },
        { href: '/domains/add', label: 'فروش دامنه' },
        { href: '/domains/rules', label: 'قوانین و کارمزد' },
      ]
    },
    { href: '/tutorials', label: 'آموزش', icon: GraduationCap },
    { 
      href: '/store', 
      label: 'فروشگاه', 
      icon: ShoppingCart,
      dropdown: [
        { href: '/store', label: 'همه محصولات' },
        { href: '/store?category=template', label: 'قالب‌ها و تمپلیت‌ها' },
        { href: '/store?category=plugin', label: 'پلاگین‌ها' },
        { href: '/store?category=website', label: 'وب‌سایت‌های آماده' },
      ]
    },
    { href: '/hosting', label: 'هاستینگ', icon: Store },
    { href: '/blog', label: 'وبلاگ', icon: BookOpen },
    { href: '/about', label: 'درباره', icon: User },
    { href: '/contact', label: 'تماس', icon: Mail },
  ]


  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled 
          ? 'bg-dark-bg/95 backdrop-blur-lg shadow-2xl border-b border-primary-500/20'
          : 'bg-transparent'
      }`}
    >
      <nav className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Logo variant="full" size="md" dark={true} />

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-4 space-x-reverse">
            {navItems.map((item) => {
              const Icon = item.icon
              const isActive = pathname === item.href
              const hasDropdown = !!item.dropdown
              
              return (
                <div key={item.href} className="relative group">
                  <Link
                    href={item.href}
                    onMouseEnter={() => hasDropdown && setDropdownOpen(item.href)}
                    onMouseLeave={() => hasDropdown && setDropdownOpen(null)}
                    className={`flex items-center space-x-1 space-x-reverse px-3 py-2 rounded-lg transition-all duration-300 relative ${
                      isActive
                        ? 'bg-primary-500 text-white'
                        : scrolled
                        ? 'text-dark-text hover:text-primary-500'
                        : 'text-dark-text/80 hover:text-primary-500'
                    }`}
                  >
                    <Icon size={18} />
                    <span>{item.label}</span>
                    {hasDropdown && <ChevronDown size={14} className="mr-1" />}
                    {!isActive && (
                      <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300" />
                    )}
                  </Link>

                  {/* Dropdown Menu */}
                  {hasDropdown && (
                    <AnimatePresence>
                      {dropdownOpen === item.href && (
                        <motion.div
                          initial={{ opacity: 0, y: -10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -10 }}
                          onMouseEnter={() => setDropdownOpen(item.href)}
                          onMouseLeave={() => setDropdownOpen(null)}
                          className="absolute top-full mt-2 right-0 w-48 rounded-lg shadow-xl bg-dark-surface border border-primary-500/30 overflow-hidden"
                        >
                          {item.dropdown?.map((dropdownItem) => (
                            <Link
                              key={dropdownItem.href}
                              href={dropdownItem.href}
                              className="block px-4 py-3 transition-colors text-dark-text hover:bg-primary-500/20 hover:text-primary-500"
                            >
                              {dropdownItem.label}
                            </Link>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  )}
                </div>
              )
            })}
            
            <Cart />
            
            {isAuthenticated ? (
              <div className="flex items-center space-x-2 space-x-reverse">
                <span className="text-sm text-dark-text">
                  {user?.name}
                </span>
                <button
                  onClick={logout}
                  className="flex items-center space-x-1 space-x-reverse px-3 py-2 rounded-lg transition-colors text-dark-text hover:bg-red-500/20 hover:text-red-400"
                >
                  <LogOut size={18} />
                  <span>خروج</span>
                </button>
              </div>
            ) : (
              <button
                onClick={() => setAuthModalOpen(true)}
                className="px-6 py-2 bg-accent-orange text-white rounded-lg font-semibold hover:bg-accent-orange/90 transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105"
              >
                <span className="flex items-center space-x-2 space-x-reverse">
                  <LogIn size={18} />
                  <span>ثبت‌نام / ورود</span>
                </span>
              </button>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden focus:outline-none text-dark-text"
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden mt-4 space-y-2 bg-dark-surface rounded-lg p-4 border border-primary-500/20"
            >
              {navItems.map((item) => {
                const Icon = item.icon
                const isActive = pathname === item.href
                return (
                  <div key={item.href}>
                    <Link
                      href={item.href}
                      onClick={() => setIsOpen(false)}
                      className={`flex items-center space-x-2 space-x-reverse px-4 py-3 rounded-lg transition-colors ${
                        isActive
                          ? 'bg-primary-500 text-white'
                          : 'text-dark-text hover:bg-primary-500/20'
                      }`}
                    >
                      <Icon size={20} />
                      <span>{item.label}</span>
                    </Link>
                    {item.dropdown && (
                      <div className="mr-4 mt-2 space-y-1">
                        {item.dropdown.map((dropdownItem) => (
                          <Link
                            key={dropdownItem.href}
                            href={dropdownItem.href}
                            onClick={() => setIsOpen(false)}
                            className="block px-4 py-2 rounded text-sm text-dark-text/80 hover:bg-primary-500/20"
                          >
                            {dropdownItem.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                )
              })}
              <div className="pt-4 border-t border-gray-200 space-y-2">
                {isAuthenticated ? (
                  <>
               
                    <button
                      onClick={() => {
                        logout()
                        setIsOpen(false)
                      }}
                      className="flex items-center space-x-2 space-x-reverse px-4 py-3 rounded-lg w-full text-right text-dark-text hover:bg-red-500/20"
                    >
                      <LogOut size={20} />
                      <span>خروج</span>
                    </button>
                  </>
                ) : (
                  <button
                    onClick={() => {
                      setAuthModalOpen(true)
                      setIsOpen(false)
                    }}
                    className="w-full px-4 py-3 bg-accent-orange text-white rounded-lg font-semibold text-center hover:bg-accent-orange/90"
                  >
                    ثبت‌نام / ورود
                  </button>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
      <AuthModal isOpen={authModalOpen} onClose={() => setAuthModalOpen(false)} />
    </motion.header>
  )
}
