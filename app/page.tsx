'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { useAuth } from '@/lib/auth-context'
import { Loader } from 'lucide-react'

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.3,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: 'easeOut' },
  },
}

export default function Home() {
  const { user, isLoading } = useAuth()

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loader className="w-8 h-8 animate-spin text-primary" />
      </div>
    )
  }

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="min-h-screen bg-gradient-to-br from-background via-background to-secondary/30 dark:from-background dark:to-primary/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <motion.div variants={itemVariants} className="text-center">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-primary mb-6">
            Uzbek Full-Stack App
          </h1>
          <p className="text-lg sm:text-xl text-muted-foreground mb-12 max-w-2xl mx-auto">
            Professional va xavfsiz web-sayt. Ro'yxatdan o'ting, kirish qiling va o'zingizning dashboard'ni boshqarib o'tgazing.
          </p>
        </motion.div>

        <motion.div
          variants={itemVariants}
          className="grid md:grid-cols-3 gap-8 mt-16 mb-16"
        >
          {[
            {
              title: 'Modern Dizayn',
              description: 'Zamonaviy va chiroyli interface barcha qurilmalarda.',
              icon: '🎨',
            },
            {
              title: 'Xavfsiz',
              description: 'Parol hashing, JWT tokens va CSRF himoyasi.',
              icon: '🔒',
            },
            {
              title: 'Tezkor',
              description: 'Optimizlangan va high-performance aplikatsiya.',
              icon: '⚡',
            },
          ].map((feature, index) => (
            <motion.div
              key={index}
              whileHover={{ y: -5 }}
              className="p-6 rounded-lg bg-card border border-border shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="text-4xl mb-4">{feature.icon}</div>
              <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
              <p className="text-muted-foreground">{feature.description}</p>
            </motion.div>
          ))}
        </motion.div>

        <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4 justify-center">
          {user ? (
            <Link
              href="/dashboard"
              className="px-8 py-3 bg-primary text-primary-foreground rounded-lg hover:opacity-90 transition text-center font-semibold"
            >
              Dashboard'ga o'tish
            </Link>
          ) : (
            <>
              <Link
                href="/register"
                className="px-8 py-3 bg-primary text-primary-foreground rounded-lg hover:opacity-90 transition text-center font-semibold"
              >
                Ro'yxatdan o'tish
              </Link>
              <Link
                href="/login"
                className="px-8 py-3 border border-primary text-primary rounded-lg hover:bg-primary hover:text-primary-foreground transition text-center font-semibold"
              >
                Kirish
              </Link>
            </>
          )}
        </motion.div>

        <motion.div
          variants={itemVariants}
          className="mt-20 pt-20 border-t border-border"
        >
          <div className="grid md:grid-cols-4 gap-8 text-center">
            {[
              { label: 'Texnologiya', value: 'Next.js 15' },
              { label: 'Database', value: 'Prisma + SQLite' },
              { label: 'Auth', value: 'JWT Secure' },
              { label: 'UI', value: 'Tailwind CSS' },
            ].map((stat, index) => (
              <div key={index}>
                <p className="text-2xl font-bold text-primary mb-2">{stat.value}</p>
                <p className="text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </motion.div>
  )
}
