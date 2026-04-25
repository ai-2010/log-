import { NextRequest, NextResponse } from 'next/server'
import { clearAuthCookie } from '@/lib/auth'

export async function POST(request: NextRequest) {
  try {
    await clearAuthCookie()

    return NextResponse.json(
      { message: 'Muvaffaqiyatli chiqdingiz' },
      { status: 200 }
    )
  } catch (error) {
    console.error('Logout error:', error)
    return NextResponse.json(
      { message: 'Server xatosi yuz berdi' },
      { status: 500 }
    )
  }
}
