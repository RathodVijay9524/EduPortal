import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  Users,
  BarChart3,
  Calendar,
  ClipboardList,
  FileText,
  DollarSign,
  MessageSquare,
  Settings,
  ChevronDown,
  Bell,
  LogOut,
  HelpCircle,
  School,
  Home,
  GraduationCap,
} from 'lucide-react';
import { useAppSelector } from '../../store/hooks';
import { selectUser } from '../../store/slices/authSlice';

const ParentSidebar: React.FC = () => {
  const location = useLocation();
  const user = useAppSelector(selectUser);
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  const menuItems = [
    {
      label: 'Dashboard',
      path: '/parent/dashboard',
      icon: Home,
      badge: null,
    },
    {
      label: 'My Children',
      path: '/parent/children',
      icon: Users,
      badge: null,
    },
    {
      label: 'Academic Progress',
      path: '/parent/progress',
      icon: BarChart3,
      badge: null,
    },
    {
      label: 'Attendance',
      path: '/parent/attendance',
      icon: Calendar,
      badge: 'Today',
    },
    {
      label: 'Assignments',
      path: '/parent/assignments',
      icon: ClipboardList,
      badge: '3',
    },
    {
      label: 'Examinations',
      path: '/parent/exams',
      icon: FileText,
      badge: null,
    },
    {
      label: 'Fee Management',
      path: '/parent/fees',
      icon: DollarSign,
      badge: '1',
    },
    {
      label: 'Messages',
      path: '/parent/messages',
      icon: MessageSquare,
      badge: '5',
    },
  ];

  const bottomMenuItems = [
    {
      label: 'Help & Support',
      path: '/parent/help',
      icon: HelpCircle,
    },
    {
      label: 'Settings',
      path: '/parent/settings',
      icon: Settings,
    },
  ];

  const getUserInitials = () => {
    const name = user?.name || user?.fullName || user?.username || 'Parent';
    return name
      .split(' ')
      .map(word => word[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <aside className="fixed left-0 top-0 h-screen w-64 bg-white border-r border-gray-200 flex flex-col shadow-sm">
      {/* Header Logo */}
      <div className="h-16 flex items-center px-6 border-b border-gray-200">
        <div className="flex items-center space-x-3">
          <div className="w-9 h-9 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center shadow-md">
            <GraduationCap className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-gray-900 font-bold text-sm tracking-tight">EduPortal</h1>
            <p className="text-gray-500 text-xs font-medium">Parent Dashboard</p>
          </div>
        </div>
      </div>

      {/* User Profile Section */}
      <div className="px-4 py-4 border-b border-gray-200 bg-gray-50">
        <button
          onClick={() => setIsProfileOpen(!isProfileOpen)}
          className="w-full flex items-center justify-between p-3 rounded-xl hover:bg-white transition-all duration-200 group"
        >
          <div className="flex items-center space-x-3">
            <div className="relative">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center text-white font-semibold text-sm shadow-md">
                {getUserInitials()}
              </div>
              <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></div>
            </div>
            <div className="text-left">
              <p className="text-gray-900 text-sm font-semibold truncate max-w-[120px]">
                {user?.name || user?.fullName || user?.username || 'Parent User'}
              </p>
              <p className="text-gray-500 text-xs font-medium">
                Parent Account
              </p>
            </div>
          </div>
          <ChevronDown className={`w-4 h-4 text-gray-400 group-hover:text-gray-600 transition-all duration-200 ${isProfileOpen ? 'rotate-180' : ''}`} />
        </button>
        
        {isProfileOpen && (
          <div className="mt-2 p-1 bg-white rounded-xl border border-gray-200 shadow-lg">
            <Link to="/parent/profile" className="flex items-center px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 rounded-lg transition-colors">
              <Users className="w-4 h-4 mr-3 text-gray-400" />
              View Profile
            </Link>
            <Link to="/parent/notifications" className="flex items-center px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 rounded-lg transition-colors">
              <Bell className="w-4 h-4 mr-3 text-gray-400" />
              Notifications
              <span className="ml-auto bg-red-500 text-white text-xs px-1.5 py-0.5 rounded-full">3</span>
            </Link>
            <hr className="my-1 border-gray-200" />
            <button className="w-full flex items-center px-3 py-2 text-sm text-red-600 hover:bg-red-50 rounded-lg transition-colors">
              <LogOut className="w-4 h-4 mr-3" />
              Sign Out
            </button>
          </div>
        )}
      </div>

      {/* Main Navigation */}
      <nav className="flex-1 px-3 py-4 overflow-y-auto">
        <div className="space-y-1">
          {menuItems.map((item) => {
            const isActive = location.pathname === item.path;
            const Icon = item.icon;
            
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`
                  relative flex items-center justify-between px-3 py-2.5 rounded-xl transition-all duration-200 group
                  ${isActive 
                    ? 'bg-gradient-to-r from-blue-50 to-indigo-50 text-blue-700 font-semibold shadow-sm border border-blue-100' 
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                  }
                `}
              >
                {isActive && (
                  <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-6 bg-blue-600 rounded-r-full"></div>
                )}
                <div className="flex items-center">
                  <div className={`
                    p-2 rounded-lg transition-all duration-200
                    ${isActive 
                      ? 'bg-white shadow-sm' 
                      : 'group-hover:bg-white group-hover:shadow-sm'
                    }
                  `}>
                    <Icon className={`w-4 h-4 ${isActive ? 'text-blue-600' : 'text-gray-400 group-hover:text-gray-600'}`} />
                  </div>
                  <span className="ml-3 text-sm font-medium">{item.label}</span>
                </div>
                {item.badge && (
                  <span className={`
                    px-2 py-0.5 text-xs rounded-full font-semibold
                    ${isActive 
                      ? 'bg-blue-600 text-white' 
                      : item.badge === 'Today' 
                        ? 'bg-green-100 text-green-700'
                        : 'bg-red-100 text-red-700'
                    }
                  `}>
                    {item.badge}
                  </span>
                )}
              </Link>
            );
          })}
        </div>
      </nav>

      {/* Bottom Menu */}
      <div className="px-3 py-3 border-t border-gray-200 bg-gray-50">
        <div className="space-y-1">
          {bottomMenuItems.map((item) => {
            const isActive = location.pathname === item.path;
            const Icon = item.icon;
            
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`
                  flex items-center px-3 py-2.5 rounded-xl transition-all duration-200 group
                  ${isActive 
                    ? 'bg-gray-200 text-gray-900 font-semibold' 
                    : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                  }
                `}
              >
                <div className="p-2 rounded-lg group-hover:bg-white group-hover:shadow-sm transition-all duration-200">
                  <Icon className="w-4 h-4 text-gray-400 group-hover:text-gray-600" />
                </div>
                <span className="ml-3 text-sm font-medium">{item.label}</span>
              </Link>
            );
          })}
        </div>
      </div>

      {/* Footer */}
      <div className="px-6 py-3 bg-gray-50 border-t border-gray-200">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs text-gray-500 font-medium">© 2024 EduPortal</p>
            <p className="text-xs text-gray-400">Version 2.0.1</p>
          </div>
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
        </div>
      </div>
    </aside>
  );
};

export default ParentSidebar;