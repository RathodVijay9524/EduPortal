import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  BookOpen,
  Users,
  ClipboardList,
  FileText,
  BarChart3,
  Clock,
  MessageSquare,
  Settings,
  ChevronRight,
  GraduationCap,
  Bell,
} from 'lucide-react';
import { useAppSelector } from '../../store/hooks';
import { selectUser } from '../../store/slices/authSlice';

const TeacherSidebar: React.FC = () => {
  const location = useLocation();
  const user = useAppSelector(selectUser);

  const menuItems = [
    { label: 'Dashboard', path: '/teacher/dashboard', icon: LayoutDashboard, badge: null },
    { label: 'My Classes', path: '/teacher/classes', icon: BookOpen, badge: '6' },
    { label: 'Students', path: '/teacher/students', icon: Users, badge: '124' },
    { label: 'Assignments', path: '/teacher/assignments', icon: ClipboardList, badge: '3 new' },
    { label: 'Schedule Exam', path: '/teacher/schedule-exam', icon: FileText, badge: null },
    { label: 'Grades', path: '/teacher/grades', icon: BarChart3, badge: null },
    { label: 'Timetable', path: '/teacher/timetable', icon: Clock, badge: null },
    { label: 'Messages', path: '/teacher/messages', icon: MessageSquare, badge: '5' },
  ];

  const isActiveRoute = (path: string) => location.pathname === path;

  return (
    <aside className="fixed left-0 top-0 h-screen w-64 bg-white border-r border-gray-200 flex flex-col">
      {/* Logo Header - Fixed */}
      <div className="h-16 flex items-center px-6 border-b border-gray-200">
        <div className="flex items-center space-x-3">
          <div className="w-9 h-9 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center shadow-md">
            <GraduationCap className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-gray-900 font-bold text-sm tracking-tight">EduPortal</h1>
            <p className="text-gray-500 text-xs font-medium">Educator Dashboard</p>
          </div>
        </div>
      </div>
    

      {/* User Profile - Fixed */}
      <div className="px-5 py-3 border-b border-gray-100 flex-shrink-0">
        <div className="flex items-center space-x-3">
          <div className="relative">
            <div className="w-9 h-9 bg-gray-100 rounded-lg flex items-center justify-center font-medium text-gray-700 text-sm">
              {(user?.name || user?.fullName || user?.username || 'T').charAt(0).toUpperCase()}
            </div>
            <div className="absolute bottom-0 right-0 w-2 h-2 bg-green-500 rounded-full"></div>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-gray-900 truncate leading-tight">
              {user?.name || user?.fullName || user?.username || 'Teacher'}
            </p>
            <p className="text-xs text-gray-500 leading-tight">Faculty ID: TCH2024</p>
          </div>
        </div>
      </div>

      {/* Navigation - Scrollable */}
      <nav className="px-3 py-3 flex-1 overflow-y-auto">
        <ul className="space-y-0.5">
          {menuItems.map(({ path, label, icon: Icon, badge }) => {
            const isActive = isActiveRoute(path);
            return (
              <li key={path}>
                <Link
                  to={path}
                  className={`
                    relative flex items-center px-3 py-2 rounded-lg transition-all duration-200 group
                    ${isActive
                      ? 'bg-gray-100/60 text-gray-900 font-medium'
                      : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                    }
                  `}
                >
                  {/* Active indicator */}
                  {isActive && (
                    <div className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-4 bg-gray-400 rounded-r-full"></div>
                  )}
                  
                  {/* Icon */}
                  <Icon className={`w-4 h-4 ${isActive ? 'text-gray-700' : 'text-gray-400'}`} />
                  
                  {/* Label */}
                  <span className="ml-3 text-sm flex-1">{label}</span>

                  {/* Badge */}
                  {badge && (
                    <span className={`
                      px-1.5 py-0.5 text-[10px] font-semibold rounded
                      ${badge.includes('new') 
                        ? 'bg-orange-100 text-orange-600' 
                        : 'bg-gray-100 text-gray-600'
                      }
                    `}>
                      {badge}
                    </span>
                  )}
                  
                  {/* Chevron */}
                  <ChevronRight className={`
                    w-3.5 h-3.5 ml-1 transition-all duration-200
                    ${isActive 
                      ? 'text-gray-400 opacity-100' 
                      : 'text-gray-300 opacity-0 group-hover:opacity-100'
                    }
                  `} />
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Today's Schedule Card */}
        <div className="mt-4 p-3 bg-gray-50/50 rounded-lg border border-gray-100">
          <div className="flex items-center justify-between mb-2">
            <p className="text-xs font-medium text-gray-700 leading-tight">Today's Schedule</p>
            <span className="text-[10px] text-gray-500">View All</span>
          </div>
          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="text-xs text-gray-500">Classes</span>
              <span className="text-xs font-semibold text-gray-700">4 sessions</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-xs text-gray-500">Pending Reviews</span>
              <span className="text-xs font-semibold text-orange-600">12</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-xs text-gray-500">Office Hours</span>
              <span className="text-xs font-semibold text-blue-600">2-4 PM</span>
            </div>
          </div>
        </div>

        {/* Progress Indicator */}
        <div className="mt-3 p-2.5 bg-gray-50/50 rounded-lg">
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-xs text-gray-600">Class Progress</span>
            <span className="text-xs font-semibold text-gray-700">76%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-1">
            <div className="bg-gray-400 h-1 rounded-full" style={{width: '76%'}}></div>
          </div>
        </div>
      </nav>

      {/* Bottom Section - Fixed at bottom */}
      <div className="p-3 border-t border-gray-100 flex-shrink-0 bg-white">
        {/* Teaching Status */}
        <div className="mb-2 p-2.5 bg-green-50/50 rounded-lg border border-green-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-medium text-green-700 leading-tight">Teaching Status</p>
              <p className="text-[10px] text-green-600 leading-tight">Active • 6 Classes</p>
            </div>
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
          </div>
        </div>
        
        {/* Settings */}
        <Link
          to="/teacher/settings"
          className={`
            flex items-center px-3 py-2 rounded-lg transition-all duration-200 group
            ${isActiveRoute('/teacher/settings')
              ? 'bg-gray-100/60 text-gray-900 font-medium'
              : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
            }
          `}
        >
          <Settings className="w-4 h-4 text-gray-400" />
          <span className="ml-3 text-sm">Settings</span>
          <ChevronRight className={`
            w-3.5 h-3.5 ml-auto transition-all duration-200
            ${isActiveRoute('/teacher/settings')
              ? 'text-gray-400 opacity-100' 
              : 'text-gray-300 opacity-0 group-hover:opacity-100'
            }
          `} />
        </Link>
      </div>
    </aside>
  );
};

export default TeacherSidebar;
