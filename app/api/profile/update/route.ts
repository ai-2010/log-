import { NextRequest, NextResponse } from 'next/server'
import { updateProfileSchema } from '@/lib/validations'
import { getAuthToken, verifyToken } from '@/lib/auth'
import { sanitizeInput } from '@/lib/server-utils'
import { prisma } from '@/lib/prisma'

export async function POST(request: NextRequest) {
  try {
    const token = await getAuthToken()

    if (!token) {
      return NextResponse.json(
        { message: 'Avtentifikatsiya talab etiladi' },
        { status: 401 }
      )
    }

    const decoded = verifyToken(token)

    if (!decoded) {
      return NextResponse.json(
        { message: 'Noto\'g\'ri token' },
        { status: 401 }
      )
    }

    const body = await request.json()

    // Validate input
    const validatedData = updateProfileSchema.parse(body)

    // Sanitize inputs
    const sanitizedFullName = sanitizeInput(validatedData.fullName)

    // Update user
    const user = await prisma.user.update({
      where: { id: decoded.userId },
      data: {
        fullName: sanitizedFullName,
        age: validatedData.age,
      },
      select: {
        id: true,
        email: true,
        username: true,
        fullName: true,
        age: true,
      },
    })

    return NextResponse.json(
      {
        message: 'Profil muvaffaqiyatli yangilandi',
        user,
      },
      { status: 200 }
    )
  } catch (error: any) {
    console.error('Update profile error:', error)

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
