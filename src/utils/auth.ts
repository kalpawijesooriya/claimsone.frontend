// Authentication utility functions

export const getAuthToken = (): string | null => {
  return localStorage.getItem('authToken')
}

export const setAuthToken = (token: string): void => {
  localStorage.setItem('authToken', token)
}

export const removeAuthToken = (): void => {
  localStorage.removeItem('authToken')
  localStorage.removeItem('user')
}

export const isAuthenticated = (): boolean => {
  const token = getAuthToken()
  if (!token) return false

  // Optionally check if token is expired
  try {
    const payload = parseJwt(token)
    if (payload.exp) {
      return Date.now() < payload.exp * 1000
    }
    return true
  } catch {
    return false
  }
}

// Parse JWT token (decode payload)
export const parseJwt = (token: string): any => {
  try {
    const base64Url = token.split('.')[1]
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/')
    const jsonPayload = decodeURIComponent(
      atob(base64)
        .split('')
        .map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
        .join('')
    )
    return JSON.parse(jsonPayload)
  } catch (e) {
    return null
  }
}

export const getUser = (): any => {
  const userStr = localStorage.getItem('user')
  return userStr ? JSON.parse(userStr) : null
}

// Add authorization header to fetch requests
export const authFetch = async (url: string, options: RequestInit = {}): Promise<Response> => {
  const token = getAuthToken()
  
  const headers = {
    ...options.headers,
    ...(token && { Authorization: `Bearer ${token}` }),
  }

  return fetch(url, { ...options, headers })
}
