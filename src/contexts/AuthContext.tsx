import { createContext, useContext, useState, useEffect, ReactNode } from 'react'
import { authService } from '../services/auth.service'
import { getUserFromToken, type JwtPayload } from '../utils/jwt'

interface User {
  id: string
  username: string
  email: string
  role?: string | string[]
  claims?: JwtPayload
}

interface AuthContextType {
  user: User | null
  isAuthenticated: boolean
  isLoading: boolean
  login: (username: string, password: string) => Promise<void>
  logout: () => Promise<void>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Check if user is already authenticated on mount
    const token = authService.getToken()
    const storedUser = localStorage.getItem('user')
    
    if (token && storedUser) {
      try {
        setUser(JSON.parse(storedUser))
      } catch (error) {
        console.error('Failed to parse user data:', error)
        authService.logout()
      }
    }
    
    setIsLoading(false)
  }, [])

  const login = async (username: string, password: string) => {
    const response = await authService.login({ Username: username, Password: password })
    const token = response.accessToken

    const userFromToken = getUserFromToken(token)
    
    if (userFromToken) {
      setUser(userFromToken)
      localStorage.setItem('user', JSON.stringify(userFromToken))
    }
  }

  const logout = async () => {
    try {
      await authService.revokeToken()
    } catch (error) {
      console.error('Failed to revoke token:', error)
    } finally {
      authService.logout()
      setUser(null)
      localStorage.removeItem('user')
    }
  }

  const value = {
    user,
    isAuthenticated: !!user,
    isLoading,
    login,
    logout,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
