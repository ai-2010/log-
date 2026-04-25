import { NextRequest, NextResponse } from 'next/server'
import { getAuthToken, verifyToken, clearAuthCookie } from '@/lib/auth'
import { prisma } from '@/lib/prisma'

export async function DELETE(request: NextRequest) {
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

    // Delete user
    await prisma.user.delete({
      where: { id: decoded.userId },
    })

    // Clear auth cookie
    await clearAuthCookie()

    return NextResponse.json(
      { message: 'Hisob muvaffaqiyatli o\'chirildi' },
      { status: 200 }
    )
  } catch (error) {
    console.error('Delete profile error:', error)
    return NextResponse.json(
      { message: 'Server xatosi yuz berdi' },
      { status: 500 }
    )
  }
}
