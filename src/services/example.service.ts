import apiClient from './api.interceptor'

// Example usage
export const fetchUserData = async () => {
  const response = await apiClient.get('/api/users/profile')
  return response.data
}
