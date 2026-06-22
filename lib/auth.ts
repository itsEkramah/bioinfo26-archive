import { SignJWT, jwtVerify } from 'jose'
import { cookies } from 'next/headers'

const JWT_SECRET = new TextEncoder().encode(
  process.env.ADMIN_JWT_SECRET || 'default-fallback-secret-key-that-is-at-least-32-characters-long'
)

export async function createAdminSession(adminId: string): Promise<string> {
  const token = await new SignJWT({ adminId, role: 'admin' })
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime('7d')
    .sign(JWT_SECRET)
  
  cookies().set('admin_token', token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    maxAge: 60 * 60 * 24 * 7 // 7 days
  })
  
  return token
}

export async function verifyAdminSession(): Promise<any> {
  const token = cookies().get('admin_token')?.value
  if (!token) return null
  
  try {
    const { payload } = await jwtVerify(token, JWT_SECRET)
    return payload
  } catch {
    return null
  }
}

export async function requireAdmin(): Promise<any> {
  const session = await verifyAdminSession()
  if (!session) {
    throw new Error('UNAUTHORIZED')
  }
  return session
}
