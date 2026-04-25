import { NextRequest, NextResponse } from 'next/server'
import { loginSchema } from '@/lib/validations'
import { comparePasswords, setAuthCookie, generateToken } from '@/lib/auth'
import { checkRateLimit, getClientIp, sanitizeInput } from '@/lib/server-utils'
import { prisma } from '@/lib/prisma'

export async function POST(request: NextRequest) {
  try {
    const clientIp = await getClientIp()

    // Rate limiting
    if (!(await checkRateLimit(`login:${clientIp}`, 10, 900000))) {
      return NextResponse.json(
        { message: 'Juda ko\'p noto\'g\'ri urinishlar. Bir oz kutib ko\'ring.' },
        { status: 429 }
      )
    }

    const body = await request.json()

    // Validate request body
    const validatedData = loginSchema.parse(body)

    const sanitizedInput = sanitizeInput(validatedData.emailOrUsername.toLowerCase())

    // Find user by email or username
    const user = await prisma.user.findFirst({
      where: {
        OR: [
          { email: sanitizedInput },
          { username: sanitizedInput },
        ],
      },
    })

    if (!user) {
      return NextResponse.json(
        { message: 'Email yoki parol noto\'g\'ri' },
        { status: 401 }
      )
    }

    // Compare passwords
    const passwordMatch = await comparePasswords(validatedData.password, user.password)

    if (!passwordMatch) {
      return NextResponse.json(
        { message: 'Email yoki parol noto\'g\'ri' },
        { status: 401 }
      )
    }

    // Generate token and set cookie
    const token = generateToken(user.id, user.email)
    await setAuthCookie(token)

    return NextResponse.json(
      {
        message: 'Muvaffaqiyatli kirdingiz',
        user: {
          id: user.id,
          email: user.email,
          username: user.username,
          fullName: user.fullName,
          age: user.age,
        },
      },
      { status: 200 }
    )
  } catch (error: any) {
    console.error('Login error:', error)

    if (error.name === 'ZodError') {
      return NextResponse.json(
        { message: 'Validatsiya xatosi' },
        { status: 400 }
      )
    }

    return NextResponse.json(
      { message: 'Server xatosi yuz berdi' },
      { status: 500 }
    )
  }
}
