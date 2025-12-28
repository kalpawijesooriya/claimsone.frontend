import apiClient from './api.interceptor'
import { API_CONFIG } from '../config/api.config'

export interface Role {
  value: string
  label: string
  description: string
  isDisabled: boolean
}

export class AdminService {
  /**
   * Get all roles
   */
  async getRoles(): Promise<Role[]> {
    const response = await apiClient.get<Role[]>(
      API_CONFIG.ENDPOINTS.ADMIN.ROLES
    )

    return response.data
  }

  /**
   * Get a specific role by ID
   */
  async getRoleById(roleId: string): Promise<Role> {
    const response = await apiClient.get<Role>(
      `${API_CONFIG.ENDPOINTS.ADMIN.ROLES}/${roleId}`
    )

    return response.data
  }
}

export const adminService = new AdminService()
