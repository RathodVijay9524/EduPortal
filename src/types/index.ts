// User Roles (matching backend)
export enum UserRole {
  SUPER_ADMIN = 'ROLE_ADMIN', // Backend uses ROLE_ADMIN for super admin (application owner)
  SCHOOL_OWNER = 'ROLE_SUPER_USER', // Backend uses ROLE_SUPER_USER for school owners
  SUPER_USER = 'ROLE_SUPER_USER', // Alternative school owner role
  TEACHER = 'ROLE_TEACHER',
  STUDENT = 'ROLE_STUDENT',
  PARENT = 'ROLE_PARENT',
  ADMIN_STAFF = 'ROLE_ADMIN_STAFF',
  MANAGER = 'ROLE_MANAGER'
}

// User Types
export type UserType = 'MAIN_USER' | 'WORKER';

// Main User (School Owner, Super Admin) - Matches backend User entity
export interface MainUser {
  id: number;
  username: string;
  email: string;
  name?: string; // Backend uses 'name' not 'fullName'
  fullName?: string;
  phoneNumber?: string;
  address?: string;
  roles: string[]; // Array of role names
  ownerId?: number;
  businessId?: string;
  schoolName?: string;
  isActive?: boolean;
  createdOn?: string;
  updatedOn?: string;
  createdAt?: string;
  updatedAt?: string;
}

// Worker User (Student, Teacher, Parent, Staff) - Matches backend Worker entity
export interface Worker {
  id: number;
  username: string;
  email: string;
  name?: string; // Backend uses 'name'
  fullName?: string;
  firstName?: string;
  lastName?: string;
  roles: string[]; // Array of role names
  ownerId: number;
  currentClassId?: number;
  admissionNumber?: string;
  rollNumber?: string;
  employeeId?: string;
  phoneNumber?: string;
  phoNo?: string; // Backend has both phoneNumber and phoNo
  address?: string;
  dateOfBirth?: string;
  fatherName?: string;
  fatherPhone?: string;
  motherName?: string;
  motherPhone?: string;
  parentEmail?: string;
  parentPhone?: string;
  department?: string;
  designation?: string;
  bloodGroup?: string;
  profileImageUrl?: string;
  status?: string;
  isDeleted?: boolean;
  createdOn?: string;
  updatedOn?: string;
  createdAt?: string;
  updatedAt?: string;
}

// Combined User Type
export type User = MainUser | Worker;

// Authentication Response
export interface AuthResponse {
  token: string;
  refreshToken?: string;
  userType: UserType;
  user: User;
  redirectTo?: string;
}

// Login Credentials
export interface LoginCredentials {
  username: string;
  password: string;
}

// School Owner Registration Data
export interface SchoolOwnerRegistration {
  username: string;
  email: string;
  password: string;
  confirmPassword: string;
  fullName: string;
  schoolName: string;
  phoneNumber: string;
  address: string;
}

// Worker Registration Data
export interface WorkerRegistration {
  username: string;
  email: string;
  password: string;
  fullName: string;
  role: UserRole;
  phoneNumber?: string;
  address?: string;
  dateOfBirth?: string;
}

// School
export interface School {
  id: number;
  name: string;
  ownerId: number;
  ownerName: string;
  address: string;
  phoneNumber: string;
  email: string;
  totalStudents: number;
  totalTeachers: number;
  subscriptionStatus: 'ACTIVE' | 'INACTIVE' | 'TRIAL' | 'EXPIRED';
  createdAt: string;
}

// Dashboard Stats
export interface DashboardStats {
  totalStudents?: number;
  totalTeachers?: number;
  totalParents?: number;
  totalClasses?: number;
  totalSchools?: number;
  activeAssignments?: number;
  pendingFees?: number;
  attendanceRate?: number;
}

// Assignment
export interface Assignment {
  id: number;
  title: string;
  description: string;
  subjectId: number;
  subjectName: string;
  classId: number;
  className: string;
  teacherId: number;
  teacherName: string;
  dueDate: string;
  totalMarks: number;
  status: 'ACTIVE' | 'CLOSED' | 'GRADED';
  createdAt: string;
}

// Submission
export interface Submission {
  id: number;
  assignmentId: number;
  studentId: number;
  studentName: string;
  content: string;
  fileUrl?: string;
  submittedAt: string;
  grade?: number;
  feedback?: string;
  status: 'PENDING' | 'GRADED';
}

// Class
export interface SchoolClass {
  id: number;
  name: string;
  section: string;
  grade: number;
  totalStudents: number;
  classTeacherId?: number;
  classTeacherName?: string;
  academicYear: string;
  ownerId: number;
}

// Subject
export interface Subject {
  id: number;
  name: string;
  code: string;
  classId: number;
  className: string;
  teacherId?: number;
  teacherName?: string;
  totalMarks: number;
}

// Attendance
export interface Attendance {
  id: number;
  studentId: number;
  studentName: string;
  classId: number;
  className: string;
  date: string;
  status: 'PRESENT' | 'ABSENT' | 'LATE' | 'EXCUSED';
  remarks?: string;
}

// Grade
export interface Grade {
  id: number;
  studentId: number;
  studentName: string;
  subjectId: number;
  subjectName: string;
  examId: number;
  examName: string;
  marksObtained: number;
  totalMarks: number;
  percentage: number;
  grade: string;
  remarks?: string;
}

// Exam
export interface Exam {
  id: number;
  name: string;
  description: string;
  subjectId: number;
  subjectName: string;
  classId: number;
  className: string;
  examDate: string;
  totalMarks: number;
  duration: number;
  status: 'SCHEDULED' | 'ONGOING' | 'COMPLETED';
}

// Fee
export interface Fee {
  id: number;
  studentId: number;
  studentName: string;
  feeType: string;
  amount: number;
  dueDate: string;
  paidAmount: number;
  paidDate?: string;
  status: 'PENDING' | 'PARTIAL' | 'PAID' | 'OVERDUE';
  remarks?: string;
}

// Notification
export interface Notification {
  id: number;
  title: string;
  message: string;
  type: 'INFO' | 'SUCCESS' | 'WARNING' | 'ERROR';
  isRead: boolean;
  createdAt: string;
}

// API Error Response
export interface ApiError {
  message: string;
  status: number;
  errors?: Record<string, string[]>;
}

// Pagination
export interface PaginatedResponse<T> {
  content: T[];
  totalElements: number;
  totalPages: number;
  currentPage: number;
  pageSize: number;
}

// Chart Data
export interface ChartData {
  labels: string[];
  datasets: {
    label: string;
    data: number[];
    backgroundColor?: string | string[];
    borderColor?: string | string[];
  }[];
}




