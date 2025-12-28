// API Configuration
export const API_CONFIG = {
  BASE_URL: 'https://localhost:7243',
  ENDPOINTS: {
    AUTH: {
      LOGIN: '/api/Auth/login',
      REGISTER: '/api/Auth/register',
      REFRESH: '/api/Auth/refresh',
      REVOKE: '/api/Auth/revoke',
    },
    ADMIN: {
      ROLES: '/api/Admin/roles',
      USERS: '/api/Admin/users',
    },
  },
  TIMEOUT: 30000, // 30 seconds
}
