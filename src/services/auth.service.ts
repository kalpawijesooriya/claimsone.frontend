import { apiService } from './api.service'
import { API_CONFIG } from '../config/api.config'
import { setAuthToken, removeAuthToken } from '../utils/auth'

const API_URL = '/api/Auth'

export interface LoginRequest {
  Username: string
  Password: string
}

export interface LoginResponse {
  accessToken: string
  refreshToken: string
}

export interface RefreshTokenResponse {
  accessToken: string
  refreshToken: string
}

export interface AuthError {
  message: string
  status: number
}

export class AuthService {
  /**
   * Login user with email and password
   */
  async login(credentials: LoginRequest): Promise<LoginResponse> {
    const response = await apiService.post<LoginResponse>(
      API_CONFIG.ENDPOINTS.AUTH.LOGIN,
      credentials
    )

    if (response.error || !response.data) {
      throw {
        message: response.error || 'Login failed',
        status: response.status,
      } as AuthError
    }

    // Store both tokens
    localStorage.setItem('authToken', response.data.accessToken)
    localStorage.setItem('refreshToken', response.data.refreshToken)

    return response.data
  }

  /**
   * Logout user and clear tokens
   */
  logout(): void {
    removeAuthToken()
    localStorage.removeItem('refreshToken')
    localStorage.removeItem('authToken')
    localStorage.removeItem('user')
  }

  /**
   * Refresh access token using refresh token
   */
  async refreshToken(): Promise<string> {
    const refreshToken = localStorage.getItem('refreshToken')
    const token = localStorage.getItem('authToken')

    console.log('Attempting to refresh token...')

    if (!refreshToken || !token) {
      console.error('No refresh token or auth token available')
      throw new Error('No refresh token available')
    }

    try {
      const response = await fetch(
        `${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.AUTH.REFRESH}`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ refreshToken }),
        }
      )

      if (!response.ok) {
        const errorText = await response.text()
        console.error('Token refresh failed:', response.status, errorText)
        
        // If refresh fails, logout user
        this.logout()
        throw new Error('Session expired. Please login again.')
      }

      const data: RefreshTokenResponse = await response.json()
      console.log('Token refreshed successfully')

      // Update tokens
      localStorage.setItem('authToken', data.accessToken)
      localStorage.setItem('refreshToken', data.refreshToken)

      return data.accessToken
    } catch (error) {
      console.error('Error during token refresh:', error)
      this.logout()
      throw error
    }
  }

  async revokeToken(): Promise<void> {
    const token = this.getToken()
    const refreshToken = this.getRefreshToken()

    if (!token || !refreshToken) {
      return
    }

    await fetch(`${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.AUTH.REVOKE}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ refreshToken }),
    })
  }

  getToken(): string | null {
    return localStorage.getItem('authToken')
  }

  getRefreshToken(): string | null {
    return localStorage.getItem('refreshToken')
  }

  isAuthenticated(): boolean {
    return !!this.getToken()
  }
}

export const authService = new AuthService()
