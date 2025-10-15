import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../store';
import { loadUserFromToken, selectIsAuthenticated, selectUser } from '../store/slices/authSlice';
import { UserRole } from '../types';
import { getPortalRoute } from '../utils/helpers';

// Layouts
import MainLayout from '../layouts/MainLayout';
import StudentLayout from '../layouts/StudentLayout';
import TeacherLayout from '../layouts/TeacherLayout';
import ParentLayout from '../layouts/ParentLayout';
import SchoolOwnerLayout from '../layouts/SchoolOwnerLayout';

// Public Pages
import LandingPage from '../pages/landing/LandingPage';
import LoginPage from '../pages/auth/LoginPage';
import RegisterPage from '../pages/auth/RegisterPage';
import RoleSelection from '../pages/auth/RoleSelection';
import UnauthorizedPage from '../pages/auth/UnauthorizedPage';

// Super Admin Pages
import SuperAdminDashboard from '../pages/super-admin/SuperAdminDashboard';
import SchoolManagement from '../pages/super-admin/SchoolManagement';
import WorkerManagement from '../pages/super-admin/WorkerManagement';
import RoleManagement from '../pages/super-admin/RoleManagement';

// School Owner Pages
import SchoolOwnerDashboard from '../pages/school-owner/SchoolOwnerDashboard';
import StudentsManagement from '../pages/school-owner/StudentsManagement';
import TeachersManagement from '../pages/school-owner/TeachersManagement';
import ParentsManagement from '../pages/school-owner/ParentsManagement';
import ClassManagement from '../pages/school-owner/ClassManagement';
import SubjectsManagement from '../pages/school-owner/SubjectsManagement';
import CustomFieldManagement from '../pages/school-owner/CustomFieldManagement';
import AttendanceManagement from '../pages/school-owner/AttendanceManagement';
import AssignmentsManagement from '../pages/school-owner/AssignmentsManagement';
import GradesManagement from '../pages/school-owner/GradesManagement';
import ExamsManagement from '../pages/school-owner/ExamsManagement';
import FeesManagement from '../pages/school-owner/FeesManagement';
import ReportsManagement from '../pages/school-owner/ReportsManagement';

// Teacher Pages
import TeacherDashboard from '../pages/teacher/TeacherDashboard';
import TeacherStudents from '../pages/teacher/TeacherStudents';
import TeacherAssignments from '../pages/teacher/TeacherAssignments';
import TeacherClasses from '../pages/teacher/TeacherClasses';
import TeacherGrades from '../pages/teacher/TeacherGrades';
import TeacherTimetable from '../pages/teacher/TeacherTimetable';
import ScheduleExam from '../pages/teacher/ScheduleExam';
import TeacherMessages from '../pages/teacher/TeacherMessages';

// Student Pages
import StudentDashboard from '../pages/student/StudentDashboard';
import StudentTimetable from '../pages/student/StudentTimetable';
import StudentAssignments from '../pages/student/StudentAssignments';
import StudentExams from '../pages/student/StudentExams';
import StudentGrades from '../pages/student/StudentGrades';
import StudentAttendance from '../pages/student/StudentAttendance';
import StudentSubjects from '../pages/student/StudentSubjects';
import StudentFees from '../pages/student/StudentFees';

// Parent Pages
import ParentDashboard from '../pages/parent/ParentDashboard';
import ChildProgress from '../pages/parent/ChildProgress';
import ParentAssignments from '../pages/parent/ParentAssignments';
import ParentExams from '../pages/parent/ParentExams';
import ParentAttendance from '../pages/parent/ParentAttendance';
import ParentFees from '../pages/parent/ParentFees';
import ParentMessages from '../pages/parent/ParentMessages';

// Protected Route
import ProtectedRoute from './ProtectedRoute';

const AppRoutes: React.FC = () => {
  const dispatch = useAppDispatch();
  const isAuthenticated = useAppSelector(selectIsAuthenticated);
  const user = useAppSelector(selectUser);

  // Load user from token on app initialization
  useEffect(() => {
    if (isAuthenticated && !user) {
      dispatch(loadUserFromToken());
    }
  }, [dispatch, isAuthenticated, user]);

  // Redirect authenticated users from home to their portal
  const HomeRedirect = () => {
    if (isAuthenticated && user && user.role) {
      return <Navigate to={getPortalRoute(user.role)} replace />;
    }
    return <LandingPage />;
  };

  return (
    <BrowserRouter>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<HomeRedirect />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/role-selection" element={<RoleSelection />} />
        <Route path="/unauthorized" element={<UnauthorizedPage />} />

        {/* Super Admin Routes */}
        <Route
          path="/super-admin/*"
          element={
            <ProtectedRoute allowedRoles={[UserRole.SUPER_ADMIN]}>
              <MainLayout>
                <Routes>
                  <Route path="dashboard" element={<SuperAdminDashboard />} />
                  <Route path="schools" element={<SchoolManagement />} />
                  <Route path="worker-management" element={<WorkerManagement />} />
                  <Route path="roles" element={<RoleManagement />} />
                  <Route path="*" element={<Navigate to="/super-admin/dashboard" replace />} />
                </Routes>
              </MainLayout>
            </ProtectedRoute>
          }
        />

        {/* School Owner Routes */}
        <Route
          path="/school-owner/*"
          element={
            <ProtectedRoute allowedRoles={[UserRole.SCHOOL_OWNER, UserRole.ADMIN_STAFF, UserRole.MANAGER]}>
              <SchoolOwnerLayout>
                <Routes>
                  <Route path="dashboard" element={<SchoolOwnerDashboard />} />
                  <Route path="students" element={<StudentsManagement />} />
                  <Route path="teachers" element={<TeachersManagement />} />
                  <Route path="parents" element={<ParentsManagement />} />
                  <Route path="classes" element={<ClassManagement />} />
                  <Route path="subjects" element={<SubjectsManagement />} />
                  <Route path="custom-fields" element={<CustomFieldManagement />} />
                  <Route path="attendance" element={<AttendanceManagement />} />
                  <Route path="assignments" element={<AssignmentsManagement />} />
                  <Route path="grades" element={<GradesManagement />} />
                  <Route path="exams" element={<ExamsManagement />} />
                  <Route path="fees" element={<FeesManagement />} />
                  <Route path="reports" element={<ReportsManagement />} />
                  <Route path="settings" element={<div>Settings Page</div>} />
                  <Route path="*" element={<Navigate to="/school-owner/dashboard" replace />} />
                </Routes>
              </SchoolOwnerLayout>
            </ProtectedRoute>
          }
        />

        {/* Teacher Routes */}
        <Route
          path="/teacher/*"
          element={
            <ProtectedRoute allowedRoles={[UserRole.TEACHER]}>
              <TeacherLayout>
                <Routes>
                  <Route path="dashboard" element={<TeacherDashboard />} />
                  <Route path="students" element={<TeacherStudents />} />
                  <Route path="assignments" element={<TeacherAssignments />} />
                  <Route path="classes" element={<TeacherClasses />} />
                  <Route path="grades" element={<TeacherGrades />} />
                  <Route path="timetable" element={<TeacherTimetable />} />
                  <Route path="schedule-exam" element={<ScheduleExam />} />
                  <Route path="messages" element={<TeacherMessages />} />
                  <Route path="*" element={<Navigate to="/teacher/dashboard" replace />} />
                </Routes>
              </TeacherLayout>
            </ProtectedRoute>
          }
        />

        {/* Student Routes */}
        <Route
          path="/student/*"
          element={
            <ProtectedRoute allowedRoles={[UserRole.STUDENT]}>
              <StudentLayout>
                <Routes>
                  <Route path="dashboard" element={<StudentDashboard />} />
                  <Route path="timetable" element={<StudentTimetable />} />
                  <Route path="assignments" element={<StudentAssignments />} />
                  <Route path="exams" element={<StudentExams />} />
                  <Route path="grades" element={<StudentGrades />} />
                  <Route path="attendance" element={<StudentAttendance />} />
                  <Route path="subjects" element={<StudentSubjects />} />
                  <Route path="fees" element={<StudentFees />} />
                  <Route path="*" element={<Navigate to="/student/dashboard" replace />} />
                </Routes>
              </StudentLayout>
            </ProtectedRoute>
          }
        />

        {/* Parent Routes */}
        <Route
          path="/parent/*"
          element={
            <ProtectedRoute allowedRoles={[UserRole.PARENT]}>
              <ParentLayout>
                <Routes>
                  <Route path="dashboard" element={<ParentDashboard />} />
                  <Route path="children" element={<ChildProgress />} />
                  <Route path="progress" element={<ChildProgress />} />
                  <Route path="assignments" element={<ParentAssignments />} />
                  <Route path="exams" element={<ParentExams />} />
                  <Route path="attendance" element={<ParentAttendance />} />
                  <Route path="fees" element={<ParentFees />} />
                  <Route path="messages" element={<ParentMessages />} />
                  <Route path="*" element={<Navigate to="/parent/dashboard" replace />} />
                </Routes>
              </ParentLayout>
            </ProtectedRoute>
          }
        />

        {/* Catch all */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
};

export default AppRoutes;

