import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  Users,
  BookOpen,
  GraduationCap,
  ClipboardList,
  Calendar,
  DollarSign,
  Settings,
  School,
  FileText,
  BarChart3,
  UserCircle,
  Mail,
  Clock,
  List,
  CheckCircle,
  MessageSquare,
} from 'lucide-react';
import { useAppSelector } from '../store/hooks';
import { selectUser } from '../store/slices/authSlice';
import { UserRole } from '../types';
import SuperAdminSidebar from '../components/super-admin/SuperAdminSidebar';

interface MenuItem {
  label: string;
  path: string;
  icon: React.ReactNode;
  roles: UserRole[];
}

// Menu items based on Thymeleaf screenshots - EXACT match
const menuItems: MenuItem[] = [
  // Super Admin Menu
  {
    label: 'Dashboard',
    path: '/super-admin/dashboard',
    icon: <LayoutDashboard className="w-5 h-5" />,
    roles: [UserRole.SUPER_ADMIN],
  },
  {
    label: 'Schools',
    path: '/super-admin/schools',
    icon: <School className="w-5 h-5" />,
    roles: [UserRole.SUPER_ADMIN],
  },

  // School Owner Menu (EXACT match from Admin Dashboard screenshot)
  {
    label: 'Dashboard',
    path: '/school-owner/dashboard',
    icon: <LayoutDashboard className="w-5 h-5" />,
    roles: [UserRole.SCHOOL_OWNER, UserRole.SUPER_USER, UserRole.ADMIN_STAFF],
  },
  {
    label: 'Students',
    path: '/school-owner/students',
    icon: <Users className="w-5 h-5" />,
    roles: [UserRole.SCHOOL_OWNER, UserRole.SUPER_USER, UserRole.ADMIN_STAFF],
  },
  {
    label: 'Teachers',
    path: '/school-owner/teachers',
    icon: <GraduationCap className="w-5 h-5" />,
    roles: [UserRole.SCHOOL_OWNER, UserRole.SUPER_USER, UserRole.ADMIN_STAFF],
  },
  {
    label: 'Parents',
    path: '/school-owner/parents',
    icon: <UserCircle className="w-5 h-5" />,
    roles: [UserRole.SCHOOL_OWNER, UserRole.SUPER_USER, UserRole.ADMIN_STAFF],
  },
  {
    label: 'Classes',
    path: '/school-owner/classes',
    icon: <BookOpen className="w-5 h-5" />,
    roles: [UserRole.SCHOOL_OWNER, UserRole.SUPER_USER, UserRole.ADMIN_STAFF],
  },
  {
    label: 'Subjects',
    path: '/school-owner/subjects',
    icon: <FileText className="w-5 h-5" />,
    roles: [UserRole.SCHOOL_OWNER, UserRole.SUPER_USER, UserRole.ADMIN_STAFF],
  },
  {
    label: 'Attendance',
    path: '/school-owner/attendance',
    icon: <Calendar className="w-5 h-5" />,
    roles: [UserRole.SCHOOL_OWNER, UserRole.SUPER_USER, UserRole.ADMIN_STAFF],
  },
  {
    label: 'Assignments',
    path: '/school-owner/assignments',
    icon: <ClipboardList className="w-5 h-5" />,
    roles: [UserRole.SCHOOL_OWNER, UserRole.SUPER_USER, UserRole.ADMIN_STAFF],
  },
  {
    label: 'Grades',
    path: '/school-owner/grades',
    icon: <BarChart3 className="w-5 h-5" />,
    roles: [UserRole.SCHOOL_OWNER, UserRole.SUPER_USER, UserRole.ADMIN_STAFF],
  },
  {
    label: 'Exams',
    path: '/school-owner/exams',
    icon: <FileText className="w-5 h-5" />,
    roles: [UserRole.SCHOOL_OWNER, UserRole.SUPER_USER, UserRole.ADMIN_STAFF],
  },
  {
    label: 'Fees',
    path: '/school-owner/fees',
    icon: <DollarSign className="w-5 h-5" />,
    roles: [UserRole.SCHOOL_OWNER, UserRole.SUPER_USER, UserRole.ADMIN_STAFF],
  },
  {
    label: 'Reports',
    path: '/school-owner/reports',
    icon: <BarChart3 className="w-5 h-5" />,
    roles: [UserRole.SCHOOL_OWNER, UserRole.SUPER_USER, UserRole.ADMIN_STAFF],
  },

  // Teacher Menu (EXACT match from Teacher Dashboard screenshot)
  {
    label: 'Dashboard',
    path: '/teacher/dashboard',
    icon: <LayoutDashboard className="w-5 h-5" />,
    roles: [UserRole.TEACHER],
  },
  {
    label: 'My Classes',
    path: '/teacher/classes',
    icon: <List className="w-5 h-5" />,
    roles: [UserRole.TEACHER],
  },
  {
    label: 'Students',
    path: '/teacher/students',
    icon: <Users className="w-5 h-5" />,
    roles: [UserRole.TEACHER],
  },
  {
    label: 'Assignments',
    path: '/teacher/assignments',
    icon: <ClipboardList className="w-5 h-5" />,
    roles: [UserRole.TEACHER],
  },
  {
    label: 'Schedule Exam',
    path: '/teacher/schedule-exam',
    icon: <Calendar className="w-5 h-5" />,
    roles: [UserRole.TEACHER],
  },
  {
    label: 'Grades',
    path: '/teacher/grades',
    icon: <BarChart3 className="w-5 h-5" />,
    roles: [UserRole.TEACHER],
  },
  {
    label: 'Timetable',
    path: '/teacher/timetable',
    icon: <Clock className="w-5 h-5" />,
    roles: [UserRole.TEACHER],
  },
  {
    label: 'Messages',
    path: '/teacher/messages',
    icon: <MessageSquare className="w-5 h-5" />,
    roles: [UserRole.TEACHER],
  },

  // Student Menu (EXACT match from Student Dashboard screenshot)
  {
    label: 'Dashboard',
    path: '/student/dashboard',
    icon: <LayoutDashboard className="w-5 h-5" />,
    roles: [UserRole.STUDENT],
  },
  {
    label: 'Timetable',
    path: '/student/timetable',
    icon: <Clock className="w-5 h-5" />,
    roles: [UserRole.STUDENT],
  },
  {
    label: 'Assignments',
    path: '/student/assignments',
    icon: <ClipboardList className="w-5 h-5" />,
    roles: [UserRole.STUDENT],
  },
  {
    label: 'Exams',
    path: '/student/exams',
    icon: <Calendar className="w-5 h-5" />,
    roles: [UserRole.STUDENT],
  },
  {
    label: 'Grades',
    path: '/student/grades',
    icon: <BarChart3 className="w-5 h-5" />,
    roles: [UserRole.STUDENT],
  },
  {
    label: 'Attendance',
    path: '/student/attendance',
    icon: <CheckCircle className="w-5 h-5" />,
    roles: [UserRole.STUDENT],
  },
  {
    label: 'Subjects',
    path: '/student/subjects',
    icon: <List className="w-5 h-5" />,
    roles: [UserRole.STUDENT],
  },
  {
    label: 'Fees',
    path: '/student/fees',
    icon: <DollarSign className="w-5 h-5" />,
    roles: [UserRole.STUDENT],
  },

  // Parent Menu (EXACT match from Parent Dashboard screenshot)
  {
    label: 'Dashboard',
    path: '/parent/dashboard',
    icon: <LayoutDashboard className="w-5 h-5" />,
    roles: [UserRole.PARENT],
  },
  {
    label: 'My Children',
    path: '/parent/children',
    icon: <Users className="w-5 h-5" />,
    roles: [UserRole.PARENT],
  },
  {
    label: 'Progress',
    path: '/parent/progress',
    icon: <BarChart3 className="w-5 h-5" />,
    roles: [UserRole.PARENT],
  },
  {
    label: 'Attendance',
    path: '/parent/attendance',
    icon: <CheckCircle className="w-5 h-5" />,
    roles: [UserRole.PARENT],
  },
  {
    label: 'Assignments',
    path: '/parent/assignments',
    icon: <ClipboardList className="w-5 h-5" />,
    roles: [UserRole.PARENT],
  },
  {
    label: 'Exams',
    path: '/parent/exams',
    icon: <Calendar className="w-5 h-5" />,
    roles: [UserRole.PARENT],
  },
  {
    label: 'Fees',
    path: '/parent/fees',
    icon: <DollarSign className="w-5 h-5" />,
    roles: [UserRole.PARENT],
  },
  {
    label: 'Messages',
    path: '/parent/messages',
    icon: <MessageSquare className="w-5 h-5" />,
    roles: [UserRole.PARENT],
  },
];

const Sidebar: React.FC = () => {
  const location = useLocation();
  const user = useAppSelector(selectUser);

  // Check if this is Super Admin route
  const isSuperAdmin = location.pathname.startsWith('/super-admin');

  // Filter menu items based on user roles
  const filteredMenuItems = menuItems.filter((item) => {
    if (!user || !user.roles) return false;
    // Check if user has any of the required roles for this menu item
    return item.roles.some(role => user.roles.includes(role));
  });

  // For Super Admin, use the SuperAdminSidebar component
  if (isSuperAdmin) {
    return <SuperAdminSidebar />;
  }

  return (
    <aside className="fixed left-0 top-0 h-screen w-64 bg-gradient-to-b from-blue-600 to-blue-700 shadow-2xl overflow-y-auto">
      {/* Logo Header */}
      <div className="flex items-center justify-center h-16 border-b border-blue-500/20">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center">
            <School className="w-5 h-5 text-blue-600" />
          </div>
          <span className="text-xl font-bold text-white">SchoolManager</span>
        </div>
      </div>

      {/* User Profile Section */}
      <div className="p-4 border-b border-blue-500/20">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center text-white font-semibold text-lg backdrop-blur-sm">
            {(user?.name || user?.fullName || user?.username || 'U').charAt(0).toUpperCase()}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-white truncate">
              {user?.name || user?.fullName || user?.username}
            </p>
            <p className="text-xs text-blue-100 truncate">
              {user?.roles?.[0]?.replace('ROLE_', '').replace('_', ' ') || 'User'}
            </p>
          </div>
        </div>
      </div>

      {/* Navigation Menu */}
      <nav className="p-4">
        <ul className="space-y-2">
          {filteredMenuItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <li key={item.path}>
                <Link
                  to={item.path}
                  className={`
                    group flex items-center px-4 py-3 rounded-xl transition-all duration-200
                    ${
                      isActive
                        ? 'bg-white text-blue-600 shadow-lg transform scale-105'
                        : 'text-blue-100 hover:bg-white/10 hover:text-white hover:transform hover:scale-105'
                    }
                  `}
                >
                  <div className={`
                    ${isActive ? 'text-blue-600' : 'text-blue-200 group-hover:text-white'}
                    transition-colors duration-200
                  `}>
                    {item.icon}
                  </div>
                  <span className="ml-3 font-medium">{item.label}</span>
                  {isActive && (
                    <div className="ml-auto w-2 h-2 bg-blue-600 rounded-full"></div>
                  )}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Settings Section at Bottom */}
      <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-blue-500/20">
        <button
          onClick={() => {
            // Navigate to settings based on primary role
            const primaryRole = user?.roles?.[0] || '';
            let settingsPath = '/settings';
            
            if (primaryRole.includes('SUPER_ADMIN')) {
              settingsPath = '/super-admin/settings';
            } else if (primaryRole.includes('ADMIN') || primaryRole.includes('SUPER_USER')) {
              settingsPath = '/school-owner/settings';
            } else if (primaryRole.includes('TEACHER')) {
              settingsPath = '/teacher/settings';
            } else if (primaryRole.includes('STUDENT')) {
              settingsPath = '/student/settings';
            } else if (primaryRole.includes('PARENT')) {
              settingsPath = '/parent/settings';
            }
            
            window.location.href = settingsPath;
          }}
          className="w-full flex items-center px-4 py-3 rounded-xl text-blue-100 hover:bg-white/10 hover:text-white transition-all duration-200 group"
        >
          <Settings className="w-5 h-5 text-blue-200 group-hover:text-white transition-colors duration-200" />
          <span className="ml-3 font-medium">Settings</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;