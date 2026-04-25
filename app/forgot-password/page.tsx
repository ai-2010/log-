'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'

export default function ForgotPasswordPage() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12 bg-gradient-to-br from-background via-background to-secondary/30 dark:from-background dark:to-primary/10">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md mx-auto"
      >
        <div className="bg-card border border-border rounded-lg p-8 shadow-lg text-center">
          <h1 className="text-3xl font-bold text-primary mb-2">Parolni tiklash</h1>
          <p className="text-muted-foreground mb-6">
            Parolni tiklash funksiyasi hozircha mavjud emas. Iltimos, administrator bilan bog'laning.
          </p>
          <Link
            href="/login"
            className="inline-block px-6 py-2 bg-primary text-primary-foreground rounded-lg hover:opacity-90 transition font-semibold"
          >
            Kirish sahifasiga qaytish
          </Link>
        </div>
      </motion.div>
    </div>
  )
}
