'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { toast } from 'sonner'
import { Loader, AlertTriangle } from 'lucide-react'
import { updateProfileSchema, type UpdateProfileInput } from '@/lib/validations'
import { useAuth } from '@/lib/auth-context'

interface User {
  id: string
  email: string
  username: string
  fullName: string
  age: number
}

interface DashboardContentProps {
  user: User
}

export function DashboardContent({ user }: DashboardContentProps) {
  const { logout, refreshUser } = useAuth()
  const [isEditingProfile, setIsEditingProfile] = useState(false)
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isDeletingAccount, setIsDeletingAccount] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<UpdateProfileInput>({
    resolver: zodResolver(updateProfileSchema),
    defaultValues: {
      fullName: user.fullName,
      age: user.age,
    },
  })

  const onUpdateProfile = async (data: UpdateProfileInput) => {
    setIsSubmitting(true)
    try {
      const response = await fetch('/api/profile/update', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
        credentials: 'include',
      })

      if (!response.ok) {
        const error = await response.json()
        toast.error(error.message || 'Yangilash muvaffaqiyatsiz bo\'ldi')
        return
      }

      toast.success('Profil muvaffaqiyatli yangilandi!')
      await refreshUser()
      setIsEditingProfile(false)
    } catch (error) {
      toast.error('Xatolik yuz berdi')
      console.error('Update error:', error)
    } finally {
      setIsSubmitting(false)
    }
  }

  const onDeleteAccount = async () => {
    setIsDeletingAccount(true)
    try {
      const response = await fetch('/api/profile/delete', {
        method: 'DELETE',
        credentials: 'include',
      })

      if (!response.ok) {
        const error = await response.json()
        toast.error(error.message || 'Hisobni o\'chirib bo\'lmadi')
        return
      }

      toast.success('Hisob muvaffaqiyatli o\'chirildi')
      await logout()
    } catch (error) {
      toast.error('Xatolik yuz berdi')
      console.error('Delete error:', error)
    } finally {
      setIsDeletingAccount(false)
      setShowDeleteConfirm(false)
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
      className="max-w-2xl mx-auto"
    >
      <div className="bg-card border border-border rounded-lg p-8 shadow-lg mb-6">
        <h1 className="text-3xl font-bold text-primary mb-8">Dashboard</h1>

        {/* User Info */}
        <div className="space-y-6 mb-8">
          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 bg-secondary rounded-lg">
              <p className="text-muted-foreground text-sm">To'liq Ism</p>
              <p className="text-lg font-semibold mt-1">{user.fullName}</p>
            </div>
            <div className="p-4 bg-secondary rounded-lg">
              <p className="text-muted-foreground text-sm">Yosh</p>
              <p className="text-lg font-semibold mt-1">{user.age} yil</p>
            </div>
            <div className="p-4 bg-secondary rounded-lg col-span-2">
              <p className="text-muted-foreground text-sm">Email</p>
              <p className="text-lg font-semibold mt-1">{user.email}</p>
            </div>
            <div className="p-4 bg-secondary rounded-lg col-span-2">
              <p className="text-muted-foreground text-sm">Foydalanuvchi Nomi</p>
              <p className="text-lg font-semibold mt-1">@{user.username}</p>
            </div>
          </div>
        </div>

        {/* Edit Profile Section */}
        {isEditingProfile ? (
          <div className="border-t border-border pt-8">
            <h2 className="text-xl font-bold mb-6">Profilni Tahrirlash</h2>
            <form onSubmit={handleSubmit(onUpdateProfile)} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">To'liq Ism</label>
                <input
                  {...register('fullName')}
                  type="text"
                  className="w-full px-4 py-2 rounded-lg border border-input bg-background focus:outline-none focus:ring-2 focus:ring-primary transition"
                />
                {errors.fullName && (
                  <p className="text-destructive text-sm mt-1">{errors.fullName.message}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Yosh</label>
                <input
                  {...register('age', { valueAsNumber: true })}
                  type="number"
                  className="w-full px-4 py-2 rounded-lg border border-input bg-background focus:outline-none focus:ring-2 focus:ring-primary transition"
                />
                {errors.age && (
                  <p className="text-destructive text-sm mt-1">{errors.age.message}</p>
                )}
              </div>

              <div className="flex gap-4">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="flex-1 bg-primary text-primary-foreground py-2 rounded-lg hover:opacity-90 transition disabled:opacity-50 flex items-center justify-center gap-2"
                >
                  {isSubmitting && <Loader size={18} className="animate-spin" />}
                  Saqlash
                </button>
                <button
                  type="button"
                  onClick={() => setIsEditingProfile(false)}
                  className="flex-1 border border-input rounded-lg hover:bg-secondary transition"
                >
                  Bekor qilish
                </button>
              </div>
            </form>
          </div>
        ) : (
          <div className="border-t border-border pt-8">
            <button
              onClick={() => setIsEditingProfile(true)}
              className="px-6 py-2 bg-primary text-primary-foreground rounded-lg hover:opacity-90 transition"
            >
              Profilni Tahrirlash
            </button>
          </div>
        )}
      </div>

      {/* Delete Account Section */}
      <div className="bg-card border border-border rounded-lg p-8 shadow-lg">
        <div className="flex items-start gap-4">
          <AlertTriangle className="w-6 h-6 text-destructive mt-1 flex-shrink-0" />
          <div className="flex-1">
            <h2 className="text-xl font-bold mb-2">Hisobni O'chirish</h2>
            <p className="text-muted-foreground mb-6">
              Hisobingizni o'chirsangiz, barcha ma'lumotlar o'chiriladi va buni qaytarish mumkin bo'lmaydi.
            </p>

            {showDeleteConfirm ? (
              <div className="bg-destructive/10 border border-destructive rounded-lg p-4 mb-4">
                <p className="font-semibold mb-4">Rostdan ham hisobni o'chirmoqchisiz?</p>
                <div className="flex gap-4">
                  <button
                    onClick={onDeleteAccount}
                    disabled={isDeletingAccount}
                    className="flex-1 bg-destructive text-destructive-foreground py-2 rounded-lg hover:opacity-90 transition disabled:opacity-50 flex items-center justify-center gap-2"
                  >
                    {isDeletingAccount && <Loader size={18} className="animate-spin" />}
                    Ha, o'chirib tashlang
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowDeleteConfirm(false)}
                    className="flex-1 border border-input rounded-lg hover:bg-secondary transition"
                  >
                    Bekor qilish
                  </button>
                </div>
              </div>
            ) : (
              <button
                onClick={() => setShowDeleteConfirm(true)}
                className="px-6 py-2 bg-destructive text-destructive-foreground rounded-lg hover:opacity-90 transition"
              >
                Hisobni O'chirish
              </button>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  )
}
