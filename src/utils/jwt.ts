export interface JwtPayload {
  sub?: string // Subject (user ID)
  email?: string
  name?: string
  username?: string
  role?: string | string[]
  exp?: number // Expiration time
  iat?: number // Issued at
  [key: string]: any // Allow for custom claims
}

/**
 * Decode JWT token and extract claims
 */
export function decodeJwt(token: string): JwtPayload | null {
  try {
    const parts = token.split('.')
    if (parts.length !== 3) {
      throw new Error('Invalid JWT format')
    }

    const payload = parts[1]
    const decoded = atob(payload.replace(/-/g, '+').replace(/_/g, '/'))
    return JSON.parse(decoded)
  } catch (error) {
    console.error('Failed to decode JWT:', error)
    return null
  }
}

/**
 * Check if JWT token is expired
 */
export function isTokenExpired(token: string): boolean {
  const payload = decodeJwt(token)
  if (!payload || !payload.exp) {
    return true
  }

  return Date.now() >= payload.exp * 1000
}

/**
 * Get user info from JWT token
 */
export function getUserFromToken(token: string) {
  const payload = decodeJwt(token)
  if (!payload) {
    return null
  }

  return {
    id: payload.sub || payload.id || '',
    username: payload.username || payload.name || payload.unique_name || '',
    email: payload.email || '',
    role: payload.role || [],
    claims: payload, // Store all claims
  }
}
