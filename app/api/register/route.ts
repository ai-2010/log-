import { NextRequest, NextResponse } from 'next/server'
import { registerSchema } from '@/lib/validations'
import { hashPassword, setAuthCookie, generateToken } from '@/lib/auth'
import { checkRateLimit, getClientIp, sanitizeInput } from '@/lib/server-utils'
import { prisma } from '@/lib/prisma'

export async function POST(request: NextRequest) {
  try {
    const clientIp = await getClientIp()

    // Rate limiting
    if (!(await checkRateLimit(`register:${clientIp}`, 5, 900000))) {
      return NextResponse.json(
        { message: 'Juda ko\'p urinishlar. Bir oz kutib ko\'ring.' },
        { status: 429 }
      )
    }

    const body = await request.json()

    // Validate request body
    const validatedData = registerSchema.parse(body)

    // Sanitize inputs
    const sanitizedEmail = sanitizeInput(validatedData.email.toLowerCase())
    const sanitizedUsername = sanitizeInput(validatedData.username.toLowerCase())
    const sanitizedFullName = sanitizeInput(validatedData.fullName)

    // Check if email already exists
    const existingEmail = await prisma.user.findUnique({
      where: { email: sanitizedEmail },
    })

    if (existingEmail) {
      return NextResponse.json(
        { message: 'Bu email allaqachon ro\'yxatdan o\'tgan' },
        { status: 400 }
      )
    }

    // Check if username already exists
    const existingUsername = await prisma.user.findUnique({
      where: { username: sanitizedUsername },
    })

    if (existingUsername) {
      return NextResponse.json(
        { message: 'Bu foydalanuvchi nomi allaqachon olgan' },
        { status: 400 }
      )
    }

    // Hash password
    const hashedPassword = await hashPassword(validatedData.password)

    // Create user
    const user = await prisma.user.create({
      data: {
        email: sanitizedEmail,
        username: sanitizedUsername,
        fullName: sanitizedFullName,
        age: validatedData.age,
        password: hashedPassword,
      },
    })

    // Generate token and set cookie
    const token = generateToken(user.id, user.email)
    await setAuthCookie(token)

    return NextResponse.json(
      {
        message: 'Ro\'yxatdan muvaffaqiyatli o\'ttingiz',
        user: {
          id: user.id,
          email: user.email,
          username: user.username,
          fullName: user.fullName,
          age: user.age,
        },
      },
      { status: 201 }
    )
  } catch (error: any) {
    console.error('Registration error:', error)

    if (error.name === 'ZodError') {
      return NextResponse.json(
        { message: 'Validatsiya xatosi', errors: error.errors },
        { status: 400 }
      )
    }

    return NextResponse.json(
      { message: 'Server xatosi yuz berdi' },
      { status: 500 }
    )
  }
}
