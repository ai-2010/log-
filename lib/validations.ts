import { z } from 'zod'

export const registerSchema = z.object({
  fullName: z
    .string()
    .min(2, { message: "Ismning uzunligi kamida 2 ta harf bo'lishi kerak" })
    .regex(/^[a-zA-Zа-яА-ЯёЁūŪo'g'O'G'\s]+$/, { 
      message: "Faqat harflar va bo'sh joy ruxsat etiladi" 
    }),
  age: z
    .number()
    .int()
    .min(13, { message: "Yosh kamida 13 yosh bo'lishi kerak" })
    .max(100, { message: "Yosh 100 dan ko'p bo'lmasligi kerak" }),
  email: z
    .string()
    .email({ message: "To'g'ri email addressini kiriting" })
    .toLowerCase(),
  username: z
    .string()
    .min(3, { message: "Foydalanuvchi nomi kamida 3 ta belgidan iborat bo'lishi kerak" })
    .max(20, { message: "Foydalanuvchi nomi 20 ta belgidan ko'p bo'lmasligi kerak" })
    .regex(/^[a-zA-Z0-9_-]+$/, { 
      message: "Foydalanuvchi nomi faqat harflar, raqamlar, _ va - dan iborat bo'lishi kerak" 
    }),
  password: z
    .string()
    .min(8, { message: "Parol kamida 8 ta belgidan iborat bo'lishi kerak" })
    .regex(/[A-Z]/, { message: "Parol katta harfni o'z ichiga olishi kerak" })
    .regex(/[a-z]/, { message: "Parol kichik harfni o'z ichiga olishi kerak" })
    .regex(/[0-9]/, { message: "Parol raqamni o'z ichiga olishi kerak" })
    .regex(/[^a-zA-Z0-9]/, { message: "Parol maxsus belgini o'z ichiga olishi kerak" }),
  confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Parollar mos kelmaydi",
  path: ['confirmPassword'],
})

export const loginSchema = z.object({
  emailOrUsername: z.string().min(1, { message: "Email yoki foydalanuvchi nomini kiriting" }),
  password: z.string().min(1, { message: "Parolni kiriting" }),
  rememberMe: z.boolean().optional(),
})

export const updateProfileSchema = z.object({
  fullName: z
    .string()
    .min(2, { message: "Ismning uzunligi kamida 2 ta harf bo'lishi kerak" })
    .regex(/^[a-zA-Zа-яА-ЯёЁūŪo'g'O'G'\s]+$/, { 
      message: "Faqat harflar va bo'sh joy ruxsat etiladi" 
    }),
  age: z
    .number()
    .int()
    .min(13, { message: "Yosh kamida 13 yosh bo'lishi kerak" })
    .max(100, { message: "Yosh 100 dan ko'p bo'lmasligi kerak" }),
})

export type RegisterInput = z.infer<typeof registerSchema>
export type LoginInput = z.infer<typeof loginSchema>
export type UpdateProfileInput = z.infer<typeof updateProfileSchema>
