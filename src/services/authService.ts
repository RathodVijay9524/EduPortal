import api from './api';
import type { AuthResponse, LoginCredentials, SchoolOwnerRegistration, User, UserType } from '../types';

/**
 * Backend Response Structure from LoginJWTResponse
 */
interface BackendAuthResponse {
  responseStatus: string;
  status: string;
  message: string;
  data: {
    jwtToken: string;
    user: any;
    refreshTokenDto?: {
      refreshToken: string;
      expiryDate: string;
    };
  };
}

/**
 * JWT Token Payload Structure (decoded)
 */
interface JWTPayload {
  sub: string; // username
  roles?: string[];
  iat: number;
  exp: number;
}

/**
 * Decode JWT token without external library
 */
const decodeJWT = (token: string): JWTPayload | null => {
  try {
    const base64Url = token.split('.')[1];
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    const jsonPayload = decodeURIComponent(
      atob(base64)
        .split('')
        .map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
        .join('')
    );
    return JSON.parse(jsonPayload);
  } catch (error) {
    console.error('Error decoding JWT:', error);
    return null;
  }
};

/**
 * Get redirect path based on user roles
 */
const getRedirectPath = (roles: string[]): string => {
  console.log('🔀 getRedirectPath called with roles:', roles);
  
  if (roles.includes('ROLE_SUPER_ADMIN')) {
    console.log('🔀 Matched ROLE_SUPER_ADMIN → /super-admin/dashboard');
    return '/super-admin/dashboard';
  }
  if (roles.includes('ROLE_ADMIN') || roles.includes('ROLE_SUPER_USER')) {
    console.log('🔀 Matched ROLE_ADMIN/SUPER_USER → /school-owner/dashboard');
    return '/school-owner/dashboard';
  }
  if (roles.includes('ROLE_TEACHER')) {
    console.log('🔀 Matched ROLE_TEACHER → /teacher/dashboard');
    return '/teacher/dashboard';
  }
  if (roles.includes('ROLE_STUDENT')) {
    console.log('🔀 Matched ROLE_STUDENT → /student/dashboard');
    return '/student/dashboard';
  }
  if (roles.includes('ROLE_PARENT')) {
    console.log('🔀 Matched ROLE_PARENT → /parent/dashboard');
    return '/parent/dashboard';
  }
  
  console.log('🔀 No role matched, returning / (root)');
  return '/';
};

/**
 * Determine user type based on roles
 */
const getUserType = (roles: string[]): UserType => {
  console.log('🔍 Determining user type from roles:', roles);
  
  if (roles.some(role => 
    role === 'ROLE_SUPER_ADMIN' || 
    role === 'ROLE_ADMIN' || 
    role === 'ROLE_SUPER_USER'
  )) {
    console.log('✅ User type: MAIN_USER');
    return 'MAIN_USER';
  }
  
  console.log('✅ User type: WORKER');
  return 'WORKER';
};

export const authService = {
  /**
   * Login - Unified endpoint for all user types
   * Backend checks 'users' table first, then 'workers' table
   */
  login: async (credentials: LoginCredentials): Promise<AuthResponse & { redirectTo: string }> => {
    console.log('🔐 Attempting login for:', credentials.username);
    
    const requestBody = {
      usernameOrEmail: credentials.username,
      password: credentials.password,
    };
    
    console.log('🔐 Login request body:', { ...requestBody, password: '***' });
    
    const response = await api.post<BackendAuthResponse>('/api/auth/login', requestBody);

    console.log('✅ Login response:', response.data);

    // Extract data from backend response
    const { jwtToken, user, refreshTokenDto } = response.data.data;

    // Store tokens in localStorage
    localStorage.setItem('jwtToken', jwtToken); // Backend uses 'jwtToken' key
    localStorage.setItem('token', jwtToken); // Also store as 'token' for consistency
    
    if (refreshTokenDto?.refreshToken) {
      localStorage.setItem('refreshToken', refreshTokenDto.refreshToken);
    }

    // Determine user type based on roles
    const userType = getUserType(user.roles || []);
    localStorage.setItem('userType', userType);
    localStorage.setItem('user', JSON.stringify(user));

    console.log('✅ User authenticated:', {
      username: user.username,
      roles: user.roles,
      userType,
    });

    // Get redirect path
    const redirectTo = getRedirectPath(user.roles || []);

    return {
      token: jwtToken,
      refreshToken: refreshTokenDto?.refreshToken,
      userType,
      user,
      redirectTo,
    };
  },

  /**
   * Register School Owner (Self-Service)
   */
  registerSchoolOwner: async (data: SchoolOwnerRegistration): Promise<AuthResponse> => {
    console.log('📝 Registering school owner:', data.email);
    
    const response = await api.post<BackendAuthResponse>('/api/auth/register/admin', {
      username: data.username,
      email: data.email,
      password: data.password,
      fullName: data.fullName,
      phoneNumber: data.phoneNumber,
      address: data.address,
      // Additional school owner specific fields
    });

    console.log('✅ Registration response:', response.data);

    const { jwtToken, user, refreshTokenDto } = response.data.data;

    // Store tokens
    localStorage.setItem('jwtToken', jwtToken);
    localStorage.setItem('token', jwtToken);
    
    if (refreshTokenDto?.refreshToken) {
      localStorage.setItem('refreshToken', refreshTokenDto.refreshToken);
    }

    const userType = getUserType(user.roles || []);
    localStorage.setItem('userType', userType);
    localStorage.setItem('user', JSON.stringify(user));

    return {
      token: jwtToken,
      refreshToken: refreshTokenDto?.refreshToken,
      userType,
      user,
    };
  },

  /**
   * Refresh Token
   */
  refreshToken: async (): Promise<{ token: string; refreshToken?: string }> => {
    const refreshToken = localStorage.getItem('refreshToken');
    
    if (!refreshToken) {
      throw new Error('No refresh token found');
    }

    console.log('🔄 Refreshing token...');
    
    const response = await api.post<BackendAuthResponse>('/api/auth/refresh-token', {
      refreshToken,
    });

    const { jwtToken, refreshTokenDto } = response.data.data;

    // Update tokens
    localStorage.setItem('jwtToken', jwtToken);
    localStorage.setItem('token', jwtToken);
    
    if (refreshTokenDto?.refreshToken) {
      localStorage.setItem('refreshToken', refreshTokenDto.refreshToken);
    }

    console.log('✅ Token refreshed successfully');

    return {
      token: jwtToken,
      refreshToken: refreshTokenDto?.refreshToken,
    };
  },

  /**
   * Get Current User
   */
  getCurrentUser: async (): Promise<{ user: User; userType: UserType }> => {
    const token = localStorage.getItem('jwtToken') || localStorage.getItem('token');
    
    if (!token) {
      throw new Error('No token found');
    }

    // Decode token to get user info
    const decoded = decodeJWT(token);
    
    if (!decoded) {
      throw new Error('Invalid token');
    }

    const userType = getUserType(decoded.roles || []);

    // Fetch user data from appropriate endpoint
    const endpoint = userType === 'MAIN_USER' ? '/api/v1/users/me' : '/api/v1/workers/me';
    
    try {
      const response = await api.get(endpoint);
      const user = response.data.data || response.data;

      return {
        user,
        userType,
      };
    } catch (error) {
      console.error('Error fetching current user:', error);
      throw error;
    }
  },

  /**
   * Logout - Clear all session data
   */
  logout: () => {
    console.log('👋 Logging out...');
    
    // Clear all authentication-related localStorage items
    localStorage.removeItem('jwtToken');
    localStorage.removeItem('token');
    localStorage.removeItem('refreshToken');
    localStorage.removeItem('userType');
    localStorage.removeItem('user');
    
    // Clear any additional session data that might exist
    localStorage.removeItem('selectedRole');
    localStorage.removeItem('lastLoginTime');
    localStorage.removeItem('rememberMe');
    
    // Clear sessionStorage as well (if any auth data is stored there)
    sessionStorage.removeItem('jwtToken');
    sessionStorage.removeItem('token');
    sessionStorage.removeItem('refreshToken');
    sessionStorage.removeItem('userType');
    sessionStorage.removeItem('user');
    
    console.log('✅ All session data cleared');
  },

  /**
   * Complete logout - Clear all browser storage
   */
  completeLogout: () => {
    console.log('🧹 Complete logout - clearing all browser storage...');
    
    // Clear localStorage completely
    localStorage.clear();
    
    // Clear sessionStorage completely
    sessionStorage.clear();
    
    // Clear any cookies (if any auth cookies exist)
    document.cookie.split(";").forEach((c) => {
      document.cookie = c.replace(/^ +/, "").replace(/=.*/, "=;expires=" + new Date().toUTCString() + ";path=/");
    });
    
    console.log('✅ All browser storage cleared');
  },

  /**
   * Check if user is authenticated
   */
  isAuthenticated: (): boolean => {
    const token = localStorage.getItem('jwtToken') || localStorage.getItem('token');
    if (!token) return false;

    try {
      const decoded = decodeJWT(token);
      if (!decoded) return false;

      const currentTime = Date.now() / 1000;
      return decoded.exp > currentTime;
    } catch (error) {
      return false;
    }
  },

  /**
   * Get user roles from token
   */
  getUserRoles: (): string[] => {
    const token = localStorage.getItem('jwtToken') || localStorage.getItem('token');
    if (!token) return [];

    try {
      const decoded = decodeJWT(token);
      return decoded?.roles || [];
    } catch (error) {
      return [];
    }
  },

  /**
   * Get user type from token
   */
  getUserType: (): UserType | null => {
    const roles = authService.getUserRoles();
    if (roles.length === 0) return null;
    return getUserType(roles);
  },

  /**
   * Check if user has specific role
   */
  hasRole: (role: string): boolean => {
    const roles = authService.getUserRoles();
    return roles.includes(role);
  },

  /**
   * Get stored user from localStorage
   */
  getStoredUser: (): User | null => {
    const userStr = localStorage.getItem('user');
    if (!userStr) return null;
    
    try {
      return JSON.parse(userStr);
    } catch (error) {
      console.error('Error parsing stored user:', error);
      return null;
    }
  },
};

export default authService;
