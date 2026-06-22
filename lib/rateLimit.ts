// lib/rateLimit.ts

const rateLimitMap = new Map<string, { count: number; resetAt: number }>()

/**
 * Basic in-memory rate limiter.
 * @param ip Client IP address.
 * @param action Unique identifier for the action/endpoint.
 * @param limit Maximum allowed requests within the window.
 * @param windowMs Time window in milliseconds.
 */
export function rateLimit(
  ip: string,
  action: string,
  limit: number,
  windowMs: number
): { allowed: boolean; resetAt?: number } {
  const key = `${ip}:${action}`
  const now = Date.now()
  
  if (!rateLimitMap.has(key)) {
    rateLimitMap.set(key, { count: 1, resetAt: now + windowMs })
    return { allowed: true }
  }
  
  const data = rateLimitMap.get(key)!
  
  if (now > data.resetAt) {
    rateLimitMap.set(key, { count: 1, resetAt: now + windowMs })
    return { allowed: true }
  }
  
  if (data.count >= limit) {
    return { allowed: false, resetAt: data.resetAt }
  }
  
  data.count++
  return { allowed: true }
}
