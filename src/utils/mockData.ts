import { User, UserRole } from '../types';

export const mockUsers: User[] = [
  {
    id: '1',
    email: 'admin@school.com',
    username: 'admin',
    firstName: 'School',
    lastName: 'Administrator',
    role: UserRole.SCHOOL_OWNER,
    schoolId: 'school-1',
    isActive: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: '2',
    email: 'teacher@school.com',
    username: 'teacher',
    firstName: 'John',
    lastName: 'Teacher',
    role: UserRole.TEACHER,
    schoolId: 'school-1',
    isActive: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: '3',
    email: 'student@school.com',
    username: 'student',
    firstName: 'Jane',
    lastName: 'Student',
    role: UserRole.STUDENT,
    schoolId: 'school-1',
    isActive: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: '4',
    email: 'parent@school.com',
    username: 'parent',
    firstName: 'Parent',
    lastName: 'User',
    role: UserRole.PARENT,
    schoolId: 'school-1',
    isActive: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

export const getMockUser = (role: UserRole): User | undefined => {
  return mockUsers.find(user => user.role === role);
};



