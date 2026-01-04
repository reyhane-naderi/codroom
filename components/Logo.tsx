'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { Code2 } from 'lucide-react'

interface LogoProps {
  variant?: 'text' | 'icon' | 'full'
  size?: 'sm' | 'md' | 'lg'
  dark?: boolean
}

export default function Logo({ variant = 'full', size = 'md', dark = false }: LogoProps) {
  const sizeClasses = {
    sm: 'text-lg',
    md: 'text-2xl',
    lg: 'text-4xl',
  }

  const iconSizes = {
    sm: 20,
    md: 28,
    lg: 40,
  }

  return (
    <Link href="/" className="flex items-center space-x-2 space-x-reverse">
      <motion.div
        whileHover={{ scale: 1.1, rotate: 5 }}
        whileTap={{ scale: 0.9 }}
        className="flex items-center space-x-2 space-x-reverse"
      >
        {(variant === 'icon' || variant === 'full') && (
          <div className={`relative ${dark ? 'text-primary-500' : 'text-primary-500'}`}>
            <Code2 size={iconSizes[size]} className="relative z-10" />
            <div className={`absolute inset-0 bg-primary-500 opacity-20 blur-md`}></div>
          </div>
        )}
        {(variant === 'text' || variant === 'full') && (
          <span className={`font-bold ${sizeClasses[size]} ${dark ? 'text-primary-500' : 'text-primary-500'}`}>
            Coderoom
          </span>
        )}
      </motion.div>
    </Link>
  )
}


