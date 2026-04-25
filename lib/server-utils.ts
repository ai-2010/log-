import { headers } from 'next/headers'

const ipAttempts = new Map<string, { count: number; timestamp: number }>()

export async function checkRateLimit(
  identifier: string,
  limit: number = 5,
  windowMs: number = 900000 // 15 minutes
): Promise<boolean> {
  const now = Date.now()
  const record = ipAttempts.get(identifier)

  if (!record) {
    ipAttempts.set(identifier, { count: 1, timestamp: now })
    return true
  }

  if (now - record.timestamp > windowMs) {
    ipAttempts.set(identifier, { count: 1, timestamp: now })
    return true
  }

  if (record.count >= limit) {
    return false
  }

  record.count += 1
  return true
}

export async function getClientIp(): Promise<string> {
  const headersList = await headers()
  return (
    headersList.get('x-forwarded-for')?.split(',')[0] ||
    headersList.get('x-real-ip') ||
    'unknown'
  )
}

export function sanitizeInput(input: string): string {
  return input
    .trim()
    .replace(/[<>]/g, '')
    .slice(0, 1000)
}
