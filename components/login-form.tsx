'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useRouter } from 'next/navigation'
import { toast } from 'sonner'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { Loader, Eye, EyeOff } from 'lucide-react'
import { loginSchema, type LoginInput } from '@/lib/validations'
import { useAuth } from '@/lib/auth-context'

export function LoginForm() {
  const router = useRouter()
  const { refreshUser } = useAuth()
  const [isLoading, setIsLoading] = useState(false)
  const [showPassword, setShowPassword] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginInput>({
    resolver: zodResolver(loginSchema),
    mode: 'onChange',
  })

  const onSubmit = async (data: LoginInput) => {
    setIsLoading(true)
    try {
      const response = await fetch('/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
        credentials: 'include',
      })

      if (!response.ok) {
        const error = await response.json()
        toast.error(error.message || 'Kirish muvaffaqiyatsiz bo\'ldi')
        return
      }

      toast.success('Muvaffaqiyatli kirdingiz!')
      await refreshUser()
      router.push('/dashboard')
    } catch (error) {
      toast.error('Xatolik yuz berdi. Qayta urinib ko\'ring.')
      console.error('Login error:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  }

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="w-full max-w-md mx-auto"
    >
      <div className="bg-card border border-border rounded-lg p-8 shadow-lg">
        <h1 className="text-3xl font-bold text-primary mb-2">Kirish</h1>
        <p className="text-muted-foreground mb-8">Hisobingizga kiring</p>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          {/* Email or Username */}
          <div>
            <label className="block text-sm font-medium mb-2">Email yoki Foydalanuvchi Nomi</label>
            <input
              {...register('emailOrUsername')}
              type="text"
              placeholder="email@example.com yoki username"
              className="w-full px-4 py-2 rounded-lg border border-input bg-background focus:outline-none focus:ring-2 focus:ring-primary transition"
            />
            {errors.emailOrUsername && (
              <p className="text-destructive text-sm mt-1">{errors.emailOrUsername.message}</p>
            )}
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm font-medium mb-2">Parol</label>
            <div className="relative">
              <input
                {...register('password')}
                type={showPassword ? 'text' : 'password'}
                placeholder="Parol kiriting"
                className="w-full px-4 py-2 rounded-lg border border-input bg-background focus:outline-none focus:ring-2 focus:ring-primary transition pr-10"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
            {errors.password && (
              <p className="text-destructive text-sm mt-1">{errors.password.message}</p>
            )}
          </div>

          {/* Remember Me */}
          <div className="flex items-center">
            <input
              {...register('rememberMe')}
              type="checkbox"
              id="rememberMe"
              className="w-4 h-4 rounded border-input cursor-pointer"
            />
            <label htmlFor="rememberMe" className="ml-2 text-sm cursor-pointer">
              Eslab qolish
            </label>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-primary text-primary-foreground py-2 rounded-lg hover:opacity-90 transition disabled:opacity-50 flex items-center justify-center gap-2 font-semibold"
          >
            {isLoading && <Loader size={18} className="animate-spin" />}
            {isLoading ? 'Kirilmoqda...' : 'Kirish'}
          </button>
        </form>

        <div className="text-center text-muted-foreground text-sm mt-6">
          <Link href="/forgot-password" className="text-primary hover:underline">
            Parolni unutdingizmi?
          </Link>
        </div>

        <p className="text-center text-muted-foreground mt-6">
          Hisobingiz yo'qmi?{' '}
          <Link href="/register" className="text-primary hover:underline font-semibold">
            Ro'yxatdan o'tish
          </Link>
        </p>
      </div>
    </motion.div>
  )
}
