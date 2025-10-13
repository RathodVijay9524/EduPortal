import { UserRole } from '../types';

/**
 * Format date to readable string
 */
export const formatDate = (dateString: string): string => {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
};

/**
 * Format date and time
 */
export const formatDateTime = (dateString: string): string => {
  const date = new Date(dateString);
  return date.toLocaleString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
};

/**
 * Format time only
 */
export const formatTime = (dateString: string): string => {
  const date = new Date(dateString);
  return date.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
  });
};

/**
 * Calculate percentage
 */
export const calculatePercentage = (obtained: number, total: number): number => {
  if (total === 0) return 0;
  return Math.round((obtained / total) * 100);
};

/**
 * Get grade from percentage
 */
export const getGradeFromPercentage = (percentage: number): string => {
  if (percentage >= 90) return 'A+';
  if (percentage >= 80) return 'A';
  if (percentage >= 70) return 'B+';
  if (percentage >= 60) return 'B';
  if (percentage >= 50) return 'C';
  if (percentage >= 40) return 'D';
  return 'F';
};

/**
 * Get role display name
 */
export const getRoleDisplayName = (role: UserRole | string): string => {
  const roleMap: Record<string, string> = {
    [UserRole.SUPER_ADMIN]: 'Super Admin',
    [UserRole.SCHOOL_OWNER]: 'School Owner',
    [UserRole.SUPER_USER]: 'School Owner',
    [UserRole.TEACHER]: 'Teacher',
    [UserRole.STUDENT]: 'Student',
    [UserRole.PARENT]: 'Parent',
    [UserRole.ADMIN_STAFF]: 'Admin Staff',
    [UserRole.MANAGER]: 'Manager',
  };
  
  // Handle string roles that might not be in the enum
  if (typeof role === 'string') {
    if (role.includes('ROLE_MANAGER')) return 'Manager';
    if (role.includes('ROLE_ADMIN')) return 'Super Admin';
    if (role.includes('ROLE_SUPER_USER')) return 'School Owner';
  }
  
  return roleMap[role] || role.replace('ROLE_', '').replace('_', ' ');
};

/**
 * Check if user has multiple portal access roles
 */
export const hasMultipleRoles = (roleOrRoles: UserRole | string | string[]): boolean => {
  // Handle undefined/null values
  if (!roleOrRoles) return false;
  
  const roles = Array.isArray(roleOrRoles) ? roleOrRoles : [roleOrRoles];
  
  // Filter out roles that don't have separate portals
  const portalRoles = roles.filter(role => {
    if (!role) return false; // Skip undefined/null roles
    
    const roleStr = typeof role === 'string' ? role : role.toString();
    return roleStr.includes('ROLE_TEACHER') || 
           roleStr.includes('ROLE_STUDENT') || 
           roleStr.includes('ROLE_PARENT') ||
           roleStr.includes('ROLE_MANAGER') ||
           roleStr.includes('ROLE_ADMIN') ||
           roleStr.includes('ROLE_SUPER_USER') ||
           roleStr.includes('ROLE_ADMIN_STAFF');
  });
  
  return portalRoles.length > 1;
};

/**
 * Get portal route based on role (or roles array)
 * Returns '/role-selection' if user has multiple roles
 */
export const getPortalRoute = (roleOrRoles: UserRole | string | string[]): string => {
  // Handle undefined/null values
  if (!roleOrRoles) {
    console.warn('getPortalRoute: roleOrRoles is undefined/null, redirecting to login');
    return '/login';
  }
  
  const roles = Array.isArray(roleOrRoles) ? roleOrRoles : [roleOrRoles];
  
  // If user has multiple roles, show role selection
  if (hasMultipleRoles(roles)) {
    return '/role-selection';
  }
  
  // Single role - direct to portal
  if (roles.includes(UserRole.SUPER_ADMIN) || roles.includes('ROLE_ADMIN')) {
    return '/super-admin/dashboard';
  }
  if (roles.includes(UserRole.SCHOOL_OWNER) || roles.includes(UserRole.SUPER_USER) || 
      roles.includes('ROLE_SUPER_USER')) {
    return '/school-owner/dashboard';
  }
  if (roles.includes(UserRole.TEACHER) || roles.includes('ROLE_TEACHER')) {
    return '/teacher/dashboard';
  }
  if (roles.includes(UserRole.STUDENT) || roles.includes('ROLE_STUDENT')) {
    return '/student/dashboard';
  }
  if (roles.includes(UserRole.PARENT) || roles.includes('ROLE_PARENT')) {
    return '/parent/dashboard';
  }
  if (roles.includes(UserRole.ADMIN_STAFF) || roles.includes('ROLE_ADMIN_STAFF')) {
    return '/school-owner/dashboard';
  }
  if (roles.includes(UserRole.MANAGER) || roles.includes('ROLE_MANAGER')) {
    return '/school-owner/dashboard';
  }
  return '/';
};

/**
 * Truncate text
 */
export const truncateText = (text: string, maxLength: number): string => {
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength) + '...';
};

/**
 * Format currency
 */
export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(amount);
};

/**
 * Check if date is overdue
 */
export const isOverdue = (dateString: string): boolean => {
  const date = new Date(dateString);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return date < today;
};

/**
 * Get days until date
 */
export const getDaysUntil = (dateString: string): number => {
  const date = new Date(dateString);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const diffTime = date.getTime() - today.getTime();
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  return diffDays;
};

/**
 * Get initials from name
 */
export const getInitials = (name: string): string => {
  const names = name.split(' ');
  if (names.length === 1) return names[0].substring(0, 2).toUpperCase();
  return (names[0][0] + names[names.length - 1][0]).toUpperCase();
};

/**
 * Validate email format
 */
export const isValidEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

/**
 * Validate phone number format
 */
export const isValidPhone = (phone: string): boolean => {
  const phoneRegex = /^[+]?[(]?[0-9]{3}[)]?[-\s.]?[0-9]{3}[-\s.]?[0-9]{4,6}$/;
  return phoneRegex.test(phone);
};

/**
 * Generate random color
 */
export const generateColor = (seed: string): string => {
  let hash = 0;
  for (let i = 0; i < seed.length; i++) {
    hash = seed.charCodeAt(i) + ((hash << 5) - hash);
  }
  const color = `hsl(${hash % 360}, 70%, 60%)`;
  return color;
};

/**
 * Debounce function
 */
export const debounce = <T extends (...args: any[]) => any>(
  func: T,
  delay: number
): ((...args: Parameters<T>) => void) => {
  let timeoutId: NodeJS.Timeout;
  return (...args: Parameters<T>) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => func(...args), delay);
  };
};

/**
 * Download file
 */
export const downloadFile = (url: string, filename: string): void => {
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

/**
 * Copy to clipboard
 */
export const copyToClipboard = async (text: string): Promise<boolean> => {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch (error) {
    return false;
  }
};




